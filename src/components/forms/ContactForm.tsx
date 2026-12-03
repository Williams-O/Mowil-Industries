import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { SubmissionApiResponse } from '../../types/site';
import { FormField } from './FormField';
import { Button } from '../ui/Button';

interface ContactErrors {
  fullName?: string;
  email?: string;
  subjectCategory?: string;
  message?: string;
  privacyAcknowledged?: string;
}

const CONTACT_SUBJECTS = [
  'General Business Enquiry',
  'Supplier / Vendor Partnership',
  'Corporate Information Request',
  'Compliance & Onboarding Query',
  'Other Enquiry',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subjectCategory, setSubjectCategory] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SubmissionApiResponse | null>(null);

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (fullName.trim().length < 2 || fullName.trim().length > 120) {
      next.fullName = 'Please enter your name (2–120 characters).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!CONTACT_SUBJECTS.includes(subjectCategory)) {
      next.subjectCategory = 'Please select an enquiry subject.';
    }
    if (message.trim().length < 15 || message.trim().length > 3000) {
      next.message = 'Please enter your message (15–3,000 characters).';
    }
    if (!privacyAcknowledged) {
      next.privacyAcknowledged = 'Please acknowledge the Privacy Notice before sending.';
    }
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          subjectCategory,
          message: message.trim(),
          privacyAcknowledged,
          companyWebsite: honeypot,
        }),
      });

      const payload = (await response.json()) as Partial<SubmissionApiResponse> & {
        error?: string;
        fieldErrors?: ContactErrors;
      };

      if (!response.ok || !payload.success || !payload.referenceCode) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload.error || 'Unable to send your enquiry at this time. Please check the fields and retry.'
        );
        return;
      }

      setConfirmation(payload as SubmissionApiResponse);
      setFullName('');
      setEmail('');
      setSubjectCategory('');
      setMessage('');
      setPrivacyAcknowledged(false);
      setErrors({});
    } catch {
      setSubmitError('Network error while sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div
        className="bg-white border border-emerald-700/30 rounded-sm p-6 sm:p-8 space-y-4"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-bold text-[#142A45]">
              Enquiry Sent Successfully
            </h3>
            <p className="mt-1 text-sm text-[#5B6875]">
              Thank you for contacting Mowil Industries Nig. Ltd. Your message reference code is{' '}
              <span className="font-mono font-semibold text-[#142A45] tabular-nums">
                {confirmation.referenceCode}
              </span>
              .
            </p>
          </div>
        </div>

        <Button type="button" variant="outline" size="sm" onClick={() => setConfirmation(null)}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-display text-2xl font-bold text-[#142A45]">General Contact Form</h2>
        <p className="mt-1.5 text-sm text-[#5B6875]">
          For supplier introductions, partnership proposals, or general corporate enquiries.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="border border-red-300 bg-red-50 text-red-900 rounded-sm p-4 flex items-start gap-3 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-company-website">Leave this field empty</label>
        <input
          id="contact-company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField id="contact-name" label="Full Name" required error={errors.fullName}>
          <input
            id="contact-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#142A45]"
          />
        </FormField>

        <FormField id="contact-email" label="Email Address" required error={errors.email}>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#142A45]"
          />
        </FormField>
      </div>

      <FormField
        id="contact-subject"
        label="Subject / Enquiry Category"
        required
        error={errors.subjectCategory}
      >
        <select
          id="contact-subject"
          required
          value={subjectCategory}
          onChange={(e) => setSubjectCategory(e.target.value)}
          aria-invalid={Boolean(errors.subjectCategory)}
          className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202B36] focus:border-[#142A45]"
        >
          <option value="">Select enquiry subject...</option>
          {CONTACT_SUBJECTS.map((subj) => (
            <option key={subj} value={subj}>
              {subj}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="contact-message" label="Message" required error={errors.message}>
        <textarea
          id="contact-message"
          rows={5}
          required
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can our team assist you?"
          aria-invalid={Boolean(errors.message)}
          className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#142A45]"
        />
      </FormField>

      <div className="space-y-1.5">
        <div className="flex items-start gap-3">
          <input
            id="contact-privacy"
            type="checkbox"
            checked={privacyAcknowledged}
            onChange={(e) => setPrivacyAcknowledged(e.target.checked)}
            aria-invalid={Boolean(errors.privacyAcknowledged)}
            className="mt-1 h-4 w-4 rounded-xs border-slate-300 text-[#142A45]"
          />
          <label htmlFor="contact-privacy" className="text-xs sm:text-sm text-[#5B6875] leading-relaxed">
            I acknowledge the{' '}
            <Link to="/privacy-notice" className="font-semibold text-[#142A45] underline">
              Privacy Notice
            </Link>{' '}
            for handling this enquiry.
            <span className="text-[#B38D46] ml-1" aria-hidden="true">
              *
            </span>
          </label>
        </div>
        {errors.privacyAcknowledged && (
          <p role="alert" className="flex items-start gap-1.5 text-xs font-medium text-red-700">
            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{errors.privacyAcknowledged}</span>
          </p>
        )}
      </div>

      <div className="pt-2">
        <Button type="submit" variant="navy" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send Enquiry</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
