import React, { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { SeoManager } from '../components/layout/SeoManager';
import { PageContainer } from '../components/layout/PageContainer';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ContactDetails } from '../components/ui/ContactDetails';
import { WhatsAppContact } from '../components/ui/WhatsAppContact';
import { RFQForm } from '../components/forms/RFQForm';
import { ContactForm } from '../components/forms/ContactForm';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const { hash } = useLocation();
  const initialService = searchParams.get('service') || '';

  const [activeTab, setActiveTab] = useState<'rfq' | 'contact'>(
    hash === '#enquiry' ? 'contact' : 'rfq'
  );

  useEffect(() => {
    if (hash === '#enquiry') {
      setActiveTab('contact');
    } else if (hash === '#rfq' || initialService) {
      setActiveTab('rfq');
    }
  }, [hash, initialService]);

  return (
    <>
      <SeoManager
        title="Contact & Request a Quote"
        description="Submit a Request for Quotation (RFQ) with optional BOQ attachments or send a general business enquiry to Mowil Industries Nig. Ltd."
      />

      <section className="bg-[#142A45] text-white py-16 sm:py-20">
        <PageContainer>
          <SectionHeading
            as="h1"
            light
            eyebrow="Business Enquiries & Quotations"
            title="Contact Us & Request a Quote"
            description="Choose the Request for Quotation (RFQ) tab to submit procurement specifications and BOQs, or use the General Contact form for supplier and partnership enquiries."
          />
        </PageContainer>
      </section>

      <section id="rfq" className="py-16 sm:py-20 bg-[#F3F6F9]">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div
                role="tablist"
                aria-label="Enquiry form type"
                className="inline-flex p-1 bg-white border border-slate-200 rounded-sm gap-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'rfq'}
                  onClick={() => setActiveTab('rfq')}
                  className={`px-4 py-2.5 text-sm font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'rfq'
                      ? 'bg-[#142A45] text-white'
                      : 'text-[#5B6875] hover:text-[#142A45]'
                  }`}
                >
                  Request for Quotation (RFQ)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'contact'}
                  onClick={() => setActiveTab('contact')}
                  className={`px-4 py-2.5 text-sm font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'contact'
                      ? 'bg-[#142A45] text-white'
                      : 'text-[#5B6875] hover:text-[#142A45]'
                  }`}
                >
                  General Contact Enquiry
                </button>
              </div>

              {activeTab === 'rfq' ? (
                <RFQForm initialService={initialService} />
              ) : (
                <ContactForm />
              )}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <ContactDetails />
              <WhatsAppContact />
            </aside>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
