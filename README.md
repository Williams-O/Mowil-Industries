# Mowil Industries Nig. Ltd. — Corporate Website & RFQ Platform

Corporate web application and Request for Quotation (RFQ) intake system for **Mowil Industries Nig. Ltd.**, built with React, TypeScript, Tailwind CSS, Express, and SQLite.

## Pages Included

1. **Home** (`/`) — Positioning, company introduction, seven service categories, target industries, service principles, five-stage workflow, and RFQ callout.
2. **About Us** (`/about`) — Company overview, mission, vision, core values, operating approach, and management placeholder notice.
3. **Services** (`/services` & `/services/:slug`) — Overview and dedicated detail views for all seven approved procurement and logistics categories.
4. **Industries We Serve** (`/industries`) — Six target market sectors explicitly presented as target industries rather than past client claims.
5. **Corporate Profile** (`/corporate-profile`) — Pending downloadable PDF profile status, registration/compliance placeholders, and pre-launch verification matrix.
6. **Projects & Experience** (`/projects-experience`) — Operational methodology and reserved slots for future verified projects and testimonials.
7. **Contact & Request a Quote** (`/contact`) — Validated RFQ form (with optional private BOQ/specification upload), general contact form, placeholder-guarded WhatsApp section, and corporate directory.
8. **Privacy Notice** (`/privacy-notice`) & **404 Page** (`*`).

## Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

The server listens on `http://localhost:3000`.

## Notifications & Secrets Setup (AI Studio / Production)

Add these credentials in AI Studio **Settings → Secrets** (or your server `.env` file, never in client code):

### 1. Email Notifications (Resend or SMTP)
- **Resend (Recommended)**: Sign up at [resend.com](https://resend.com), open **API Keys → Create API Key**, verify your domain, and set:
  - `RESEND_API_KEY`
  - `NOTIFICATION_FROM_EMAIL` (e.g., `notifications@mowilindustries.com`)
  - `NOTIFICATION_TO_EMAIL` (your company procurement inbox)
- **SMTP Alternative**: If using Google Workspace, Zoho Mail, or hosting cPanel mail instead of Resend, leave `RESEND_API_KEY` blank and set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `NOTIFICATION_FROM_EMAIL`, and `NOTIFICATION_TO_EMAIL`.

### 2. Optional Signed Webhook (`NOTIFICATION_WEBHOOK_URL` & `NOTIFICATION_WEBHOOK_SECRET`)
- **Webhook URL**: Provided by the automation tool or endpoint receiving alerts (e.g., Zapier Webhooks, Make, n8n, or your own HTTPS API).
- **Webhook Signing Secret**: Generate your own random secret locally (`openssl rand -hex 32`) and save the exact value as `NOTIFICATION_WEBHOOK_SECRET` in both AI Studio Secrets and your receiving service.
- Each webhook POST includes `X-Mowil-Timestamp` and `X-Mowil-Signature` (`t=<unix_ts>,v1=<hmac_sha256_hex>`), computed as `HMAC-SHA256(secret, "<timestamp>.<rawJsonBody>")`.

## Build & Verification

```bash
npm run lint
npm run build
npm start
```

## Security & Data Handling

- **Private Storage**: Uploaded RFQ attachments (`PDF`, `DOCX`, `XLSX`, `JPG`, `PNG`, max `10 MB`) are checked by extension, MIME type, and file magic bytes, renamed with UUIDs, and saved to `private_uploads/` outside public static directories.
- **SQLite Storage**: Submissions are stored in `data/mowil.db` using parameterized queries. No public read, list, edit, or delete endpoints are exposed.
- **Spam & Rate Controls**: Both `/api/rfq` and `/api/contact` enforce IP rate limiting (`15` requests / `15` minutes) and honeypot checks.

## Pre-Launch Configuration

Before connecting the production domain (`mowilindustries.com`), review `src/data/company.ts`, `docs/content-checklist.md`, and `docs/deployment-checklist.md` to supply confirmed registration numbers, office address, official email/telephone/WhatsApp details, and the approved Company Profile PDF.
