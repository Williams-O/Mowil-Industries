import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/services';
import { SubmissionApiResponse } from '../../types/site';
import { FormField } from './FormField';
import { FileUpload, validateAttachmentFile } from './FileUpload';
import { Button } from '../ui/Button';

interface RFQFormProps {
  initialService?: string;
}

interface FormErrors {
  fullName?: string;
  organisation?: string;
  email?: string;
  phone?: string;
  serviceCategory?: string;
  description?: string;
  attachment?: string;
  privacyAcknowledged?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s().-]{7,25}$/;

export function RFQForm({ initialService = '' }: RFQFormProps) {
  const matchedService = SERVICE_CATEGORIES.find(
    (s) => s.title.toLowerCase() === initialService.toLowerCase()
  );

  const [fullName, setFullName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceCategory, setServiceCategory] = useState(matchedService?.title || '');
  const [description, setDescription] = useState('');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SubmissionApiResponse | null>(null);

  useEffect(() => {
    if (matchedService) {
      setServiceCategory(matchedService.title);
    }
  }, [matchedService]);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedOrg = organisation.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedDesc = description.trim();

    if (trimmedName.length < 2 || trimmedName.length > 120) {
      nextErrors.fullName = 'Please enter your full name (2–120 characters).';
    }
    if (trimmedOrg.length < 2 || trimmedOrg.length > 160) {
      nextErrors.organisation =
        'Please enter your organisation name (or "Individual" for private enquiries).';
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid business or personal email address.';
    }
    if (!PHONE_REGEX.test(trimmedPhone)) {
      nextErrors.phone = 'Please enter a valid telephone number (international format accepted).';
    }
    const validCategory = SERVICE_CATEGORIES.some((s) => s.title === serviceCategory);
    if (!validCategory) {
      nextErrors.serviceCategory = 'Please select an approved service category.';
    }
    if (trimmedDesc.length < 20 || trimmedDesc.length > 4000) {
      nextErrors.description =
        'Please describe your requirement clearly (minimum 20 characters, maximum 4,000).';
    }
    if (attachment) {
      const fileErr = validateAttachmentFile(attachment);
      if (fileErr) {
        nextErrors.attachment = fileErr;
      }
    }
    if (!privacyAcknowledged) {
      nextErrors.privacyAcknowledged =
        'You must acknowledge the Privacy Notice before submitting an RFQ.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('fullName', fullName.trim());
      formData.append('organisation', organisation.trim());
      formData.append('email', email.trim());
      formData.append('phone', phone.trim());
      formData.append('serviceCategory', serviceCategory);
      formData.append('description', description.trim());
      formData.append('privacyAcknowledged', String(privacyAcknowledged));
      formData.append('companyWebsite', honeypot);
      if (attachment) {
        formData.append('attachment', attachment);
      }

      const response = await fetch('/api/rfq', {
        method: 'POST',
        body: formData,
      });

      const payload = (await response.json()) as Partial<SubmissionApiResponse> & {
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok || !payload.success || !payload.referenceCode) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload.error || 'We could not process your RFQ submission. Please check the form and try again.'
        );
        return;
      }

      setConfirmation(payload as SubmissionApiResponse);
      setFullName('');
      setOrganisation('');
      setEmail('');
      setPhone('');
      setServiceCategory('');
      setDescription('');
      setAttachment(null);
      setPrivacyAcknowledged(false);
      setErrors({});
    } catch {
      setSubmitError(
        'Network error while submitting your Request for Quotation. Please verify your connection and retry.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div
        className="bg-white border border-emerald-700/30 rounded-sm p-6 sm:p-8 space-y-5"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-bold text-[#142A45]">
              Request for Quotation Received
            </h3>
            <p className="mt-1 text-sm text-[#5B6875]">
              Your submission has been validated and logged securely for procurement review.
            </p>
          </div>
        </div>

        <div className="bg-[#F3F6F9] border border-slate-200 rounded-sm p-4 sm:p-5 space-y-2 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[#5B6875]">Enquiry Reference Code</span>
            <span className="font-mono font-bold text-[#142A45] tabular-nums">
              {confirmation.referenceCode}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[#5B6875]">Attachment Status</span>
            <span className="font-medium text-[#202B36]">
              {confirmation.attachmentStored
                ? 'Stored securely in private storage'
                : 'No attachment supplied'}
            </span>
          </div>
        </div>

        <p className="text-xs text-[#5B6875] leading-relaxed">
          Please retain your reference code for follow-up correspondence. Submission of an RFQ does
          not represent an automatic quotation or binding delivery schedule until reviewed and
          confirmed by Mowil Industries Nig. Ltd.
        </p>

        <Button type="button" variant="outline" size="md" onClick={() => setConfirmation(null)}>
          Submit Another RFQ
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 space-y-6"
    >
      <div>
        <h2 className="font-display text-2xl font-bold text-[#142A45]">
          Request for Quotation (RFQ)
        </h2>
        <p className="mt-1.5 text-sm text-[#5B6875]">
          Provide your requirement details and optional BOQ or specification document for commercial
          review.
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

      {/* Anti-spam honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="rfq-company-website">Leave this field empty</label>
        <input
          id="rfq-company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField id="rfq-full-name" label="Full Name" required error={errors.fullName}>
          <input
            id="rfq-full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Chinedu Okafor"
            aria-invalid={Boolean(errors.fullName)}
            className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#142A45]"
          />
        </FormField>

        <FormField
          id="rfq-organisation"
          label="Organisation / Company"
          required
          error={errors.organisation}
          hint='Enter "Individual" if requesting on behalf of yourself.'
        >
          <input
            id="rfq-organisation"
            type="text"
            required
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            placeholder="Company, Ministry, or NGO name"
            aria-invalid={Boolean(errors.organisation)}
            className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#142A45]"
          />
        </FormField>

        <FormField id="rfq-email" label="Email Address" required error={errors.email}>
          <input
            id="rfq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@organisation.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#142A45]"
          />
        </FormField>

        <FormField
          id="rfq-phone"
          label="Telephone Number"
          required
          error={errors.phone}
          hint="International format accepted, e.g. +234 800 000 0000"
        >
          <input
            id="rfq-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 ..."
            aria-invalid={Boolean(errors.phone)}
            className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#142A45]"
          />
        </FormField>
      </div>

      <FormField
        id="rfq-service"
        label="Service Category"
        required
        error={errors.serviceCategory}
      >
        <select
          id="rfq-service"
          required
          value={serviceCategory}
          onChange={(e) => setServiceCategory(e.target.value)}
          aria-invalid={Boolean(errors.serviceCategory)}
          className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202B36] focus:border-[#142A45]"
        >
          <option value="">Select an approved service category...</option>
          {SERVICE_CATEGORIES.map((service) => (
            <option key={service.id} value={service.title}>
              {service.index}. {service.title}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        id="rfq-description"
        label="Requirement Description & Delivery Details"
        required
        error={errors.description}
        hint={`${description.trim().length}/4000 characters · Include item quantities, technical standards, and target delivery location.`}
      >
        <textarea
          id="rfq-description"
          rows={5}
          required
          maxLength={4000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Specify items, technical standards, quantities, and preferred delivery location..."
          aria-invalid={Boolean(errors.description)}
          className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#202B36] placeholder:text-slate-400 focus:border-[#142A45]"
        />
      </FormField>

      <FormField id="rfq-attachment" label="Specification / BOQ Attachment" error={errors.attachment}>
        <FileUpload
          id="rfq-attachment"
          file={attachment}
          error={errors.attachment}
          onFileChange={(file, validationError) => {
            setAttachment(file);
            setErrors((prev) => ({ ...prev, attachment: validationError }));
          }}
        />
      </FormField>

      <div className="space-y-1.5">
        <div className="flex items-start gap-3">
          <input
            id="rfq-privacy"
            type="checkbox"
            checked={privacyAcknowledged}
            onChange={(e) => setPrivacyAcknowledged(e.target.checked)}
            aria-invalid={Boolean(errors.privacyAcknowledged)}
            className="mt-1 h-4 w-4 rounded-xs border-slate-300 text-[#142A45]"
          />
          <label htmlFor="rfq-privacy" className="text-xs sm:text-sm text-[#5B6875] leading-relaxed">
            I confirm that the details supplied are accurate and acknowledge the{' '}
            <Link to="/privacy-notice" className="font-semibold text-[#142A45] underline">
              Privacy Notice
            </Link>{' '}
            governing the confidential handling of this quotation request.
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
        <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Submitting RFQ...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Submit Request for Quotation</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
