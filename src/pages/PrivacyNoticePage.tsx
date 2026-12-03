import React from 'react';
import { SeoManager } from '../components/layout/SeoManager';
import { PageContainer } from '../components/layout/PageContainer';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { COMPANY_INFO } from '../data/company';

export function PrivacyNoticePage() {
  return (
    <>
      <SeoManager
        title="Privacy Notice"
        description="Privacy notice explaining how Mowil Industries Nig. Ltd. collects, processes, stores, and protects enquiry and Request for Quotation (RFQ) data."
      />

      <section className="bg-[#142A45] text-white py-14 sm:py-16">
        <PageContainer>
          <SectionHeading
            as="h1"
            light
            eyebrow="Data Protection & Confidentiality"
            title="Privacy Notice"
            description="How Mowil Industries Nig. Ltd. handles business contact details, RFQ specifications, and uploaded documents."
          />
        </PageContainer>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <PageContainer className="max-w-3xl space-y-8 text-sm sm:text-base text-[#202B36] leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#142A45]">
              1. Information We Collect
            </h2>
            <p className="text-[#5B6875]">
              When you submit a Request for Quotation (RFQ) or general contact enquiry,{' '}
              {COMPANY_INFO.legalName} collects only the information you provide voluntarily: your
              full name, organisation name, email address, telephone number, selected service
              category, requirement description, and any optional specification or BOQ document you
              attach.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#142A45]">
              2. Purpose &amp; Lawful Use
            </h2>
            <p className="text-[#5B6875]">
              Submitted details and attachments are used strictly to evaluate your procurement,
              supply, or logistics request, prepare commercial quotations, communicate about your
              enquiry reference, and maintain internal business records in accordance with
              applicable Nigerian data protection requirements.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#142A45]">
              3. Private Storage &amp; Access Controls
            </h2>
            <p className="text-[#5B6875]">
              Enquiry records and uploaded specifications (such as PDFs, spreadsheets, or technical
              drawings) are stored in access-controlled server storage outside public web
              directories. Public visitors cannot view, list, download, or modify submissions made
              by other organisations.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#142A45]">
              4. Retention &amp; Your Data Rights
            </h2>
            <p className="text-[#5B6875]">
              We retain enquiry data only for as long as necessary to respond to commercial requests
              and comply with statutory recordkeeping obligations. You may request access to,
              correction of, or deletion of your personal contact details by citing your enquiry
              reference code through our Privacy Contact:{' '}
              <span className="text-[#142A45] font-medium">
                {COMPANY_INFO.placeholders.privacyContact}
              </span>
              .
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4">
            <Button to="/contact#rfq" variant="navy" size="md">
              Return to RFQ &amp; Contact Forms
            </Button>
            <Button to="/" variant="outline" size="md">
              Back to Home
            </Button>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
