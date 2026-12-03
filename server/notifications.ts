import crypto from 'node:crypto';
import nodemailer from 'nodemailer';

export interface RfqNotificationDetails {
  type: 'rfq.submitted';
  referenceCode: string;
  createdAt: string;
  fullName: string;
  organisation: string;
  email: string;
  phone: string;
  serviceCategory: string;
  description: string;
  attachmentOriginalName: string | null;
}

export interface ContactNotificationDetails {
  type: 'contact.submitted';
  referenceCode: string;
  createdAt: string;
  fullName: string;
  email: string;
  subjectCategory: string;
  message: string;
}

export type EnquiryNotificationEvent = RfqNotificationDetails | ContactNotificationDetails;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isDisallowedWebhookHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    host === 'localhost' ||
    host === '::1' ||
    host === '0.0.0.0' ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return true;
  }

  // Block IPv4 loopback, link-local, and RFC1918 private ranges
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number);
    if (
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      a === 0
    ) {
      return true;
    }
  }

  return false;
}

export function buildWebhookSignature(rawBody: string, timestamp: string, secret: string): string {
  const signedPayload = `${timestamp}.${rawBody}`;
  const digest = crypto.createHmac('sha256', secret).update(signedPayload, 'utf8').digest('hex');
  return `t=${timestamp},v1=${digest}`;
}

async function sendSignedWebhook(event: EnquiryNotificationEvent): Promise<void> {
  const webhookUrl = process.env.NOTIFICATION_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(webhookUrl);
  } catch {
    console.warn('Webhook notification skipped: invalid NOTIFICATION_WEBHOOK_URL format.');
    return;
  }

  if (parsedUrl.protocol !== 'https:' || isDisallowedWebhookHost(parsedUrl.hostname)) {
    console.warn('Webhook notification blocked: HTTPS public endpoint required.');
    return;
  }

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const payload = {
    event: event.type,
    referenceCode: event.referenceCode,
    createdAt: event.createdAt,
    category: event.type === 'rfq.submitted' ? event.serviceCategory : event.subjectCategory,
    organisation: event.type === 'rfq.submitted' ? event.organisation : undefined,
    hasAttachment: event.type === 'rfq.submitted' ? Boolean(event.attachmentOriginalName) : false,
  };

  const rawBody = JSON.stringify(payload);
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'User-Agent': 'Mowil-Industries-Notifier/1.0',
    'X-Mowil-Event': event.type,
    'X-Mowil-Timestamp': timestamp,
  };

  const signingSecret = process.env.NOTIFICATION_WEBHOOK_SECRET?.trim();
  if (signingSecret) {
    headers['X-Mowil-Signature'] = buildWebhookSignature(rawBody, timestamp, signingSecret);
  }

  try {
    const response = await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers,
      body: rawBody,
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.warn(`Webhook delivery returned status ${response.status} for ${event.referenceCode}`);
    }
  } catch {
    console.warn(`Webhook delivery failed for ${event.referenceCode}`);
  }
}

function formatEmailContent(event: EnquiryNotificationEvent): {
  subject: string;
  text: string;
  html: string;
} {
  if (event.type === 'rfq.submitted') {
    const attachmentSummary = event.attachmentOriginalName
      ? `Stored privately on server (${event.attachmentOriginalName})`
      : 'None supplied';

    const subject = `[Mowil RFQ ${event.referenceCode}] ${event.serviceCategory} — ${event.organisation}`;
    const text = [
      'MOWIL INDUSTRIES NIG. LTD. — NEW REQUEST FOR QUOTATION',
      '',
      `Reference Code: ${event.referenceCode}`,
      `Submitted At: ${event.createdAt}`,
      `Service Category: ${event.serviceCategory}`,
      `Requester Name: ${event.fullName}`,
      `Organisation: ${event.organisation}`,
      `Email: ${event.email}`,
      `Telephone: ${event.phone}`,
      `Attachment: ${attachmentSummary}`,
      '',
      'Requirement Description:',
      event.description,
    ].join('\n');

    const html = `
      <div style="font-family: Arial, sans-serif; color: #202B36; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0;">
        <div style="background-color: #142A45; color: #FFFFFF; padding: 20px 24px; border-bottom: 3px solid #C6A15B;">
          <p style="margin: 0; font-size: 12px; color: #C6A15B; font-weight: bold;">MOWIL INDUSTRIES NIG. LTD.</p>
          <h1 style="margin: 6px 0 0; font-size: 18px;">New Request for Quotation (${escapeHtml(event.referenceCode)})</h1>
        </div>
        <div style="padding: 24px; background-color: #FFFFFF;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 6px 0; color: #5B6875; width: 160px;">Reference Code</td><td style="padding: 6px 0; font-weight: bold;">${escapeHtml(event.referenceCode)}</td></tr>
            <tr><td style="padding: 6px 0; color: #5B6875;">Service Category</td><td style="padding: 6px 0;">${escapeHtml(event.serviceCategory)}</td></tr>
            <tr><td style="padding: 6px 0; color: #5B6875;">Requester</td><td style="padding: 6px 0;">${escapeHtml(event.fullName)}</td></tr>
            <tr><td style="padding: 6px 0; color: #5B6875;">Organisation</td><td style="padding: 6px 0;">${escapeHtml(event.organisation)}</td></tr>
            <tr><td style="padding: 6px 0; color: #5B6875;">Email</td><td style="padding: 6px 0;">${escapeHtml(event.email)}</td></tr>
            <tr><td style="padding: 6px 0; color: #5B6875;">Telephone</td><td style="padding: 6px 0;">${escapeHtml(event.phone)}</td></tr>
            <tr><td style="padding: 6px 0; color: #5B6875;">Attachment</td><td style="padding: 6px 0;">${escapeHtml(attachmentSummary)}</td></tr>
          </table>
          <div style="margin-top: 18px; padding: 14px; background-color: #F3F6F9; border: 1px solid #E2E8F0;">
            <p style="margin: 0 0 6px; font-size: 12px; font-weight: bold; color: #142A45;">Requirement Description</p>
            <p style="margin: 0; font-size: 14px; white-space: pre-wrap;">${escapeHtml(event.description)}</p>
          </div>
        </div>
      </div>
    `;

    return { subject, text, html };
  }

  const subject = `[Mowil Enquiry ${event.referenceCode}] ${event.subjectCategory}`;
  const text = [
    'MOWIL INDUSTRIES NIG. LTD. — NEW CONTACT ENQUIRY',
    '',
    `Reference Code: ${event.referenceCode}`,
    `Submitted At: ${event.createdAt}`,
    `Subject: ${event.subjectCategory}`,
    `Sender Name: ${event.fullName}`,
    `Email: ${event.email}`,
    '',
    'Message:',
    event.message,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #202B36; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0;">
      <div style="background-color: #142A45; color: #FFFFFF; padding: 20px 24px; border-bottom: 3px solid #C6A15B;">
        <p style="margin: 0; font-size: 12px; color: #C6A15B; font-weight: bold;">MOWIL INDUSTRIES NIG. LTD.</p>
        <h1 style="margin: 6px 0 0; font-size: 18px;">New Contact Enquiry (${escapeHtml(event.referenceCode)})</h1>
      </div>
      <div style="padding: 24px; background-color: #FFFFFF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #5B6875; width: 160px;">Reference Code</td><td style="padding: 6px 0; font-weight: bold;">${escapeHtml(event.referenceCode)}</td></tr>
          <tr><td style="padding: 6px 0; color: #5B6875;">Subject</td><td style="padding: 6px 0;">${escapeHtml(event.subjectCategory)}</td></tr>
          <tr><td style="padding: 6px 0; color: #5B6875;">Sender</td><td style="padding: 6px 0;">${escapeHtml(event.fullName)}</td></tr>
          <tr><td style="padding: 6px 0; color: #5B6875;">Email</td><td style="padding: 6px 0;">${escapeHtml(event.email)}</td></tr>
        </table>
        <div style="margin-top: 18px; padding: 14px; background-color: #F3F6F9; border: 1px solid #E2E8F0;">
          <p style="margin: 0 0 6px; font-size: 12px; font-weight: bold; color: #142A45;">Message</p>
          <p style="margin: 0; font-size: 14px; white-space: pre-wrap;">${escapeHtml(event.message)}</p>
        </div>
      </div>
    </div>
  `;

  return { subject, text, html };
}

async function sendNotificationEmail(event: EnquiryNotificationEvent): Promise<void> {
  const fromEmail = process.env.NOTIFICATION_FROM_EMAIL?.trim();
  const toEmail = process.env.NOTIFICATION_TO_EMAIL?.trim();
  if (!fromEmail || !toEmail) return;

  const { subject, text, html } = formatEmailContent(event);
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: event.email,
          subject,
          text,
          html,
        }),
        signal: AbortSignal.timeout(8000),
      });
      const responseData = (await response.json().catch(() => null)) as
        | { id?: string; name?: string; message?: string }
        | null;

      if (!response.ok) {
        const errCode = responseData?.name ? ` ${responseData.name}` : '';
        const errMessage = responseData?.message ? `: ${responseData.message}` : '';
        console.warn(
          `Resend email delivery failed (${response.status}${errCode})${errMessage} for ${event.referenceCode}`
        );
      } else {
        console.log(
          `Resend email accepted (id: ${responseData?.id || 'unknown'}) for ${event.referenceCode}`
        );
      }
    } catch {
      console.warn(`Resend email request failed for ${event.referenceCode}`);
    }
    return;
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || 587);

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });
      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: event.email,
        subject,
        text,
        html,
      });
    } catch {
      console.warn(`SMTP email delivery failed for ${event.referenceCode}`);
    }
  }
}

export function dispatchEnquiryNotifications(event: EnquiryNotificationEvent): void {
  void Promise.allSettled([sendNotificationEmail(event), sendSignedWebhook(event)]);
}
