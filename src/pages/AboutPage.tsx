import React from 'react';
import { SeoManager } from '../components/layout/SeoManager';
import { PageContainer } from '../components/layout/PageContainer';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';
import { Button } from '../components/ui/Button';
import { COMPANY_INFO } from '../data/company';

const CORE_VALUES = [
  {
    code: '01',
    title: 'Integrity & Accuracy',
    detail:
      'We represent our scope honestly, quote against verified specifications, and avoid unsupported claims or commitments.',
  },
  {
    code: '02',
    title: 'Operational Dependability',
    detail:
      'Every requirement is tracked from initial technical intake through vendor sourcing, inspection, and handover.',
  },
  {
    code: '03',
    title: 'Regulatory Respect',
    detail:
      'Supply mandates—especially across regulated industrial and energy categories—adhere strictly to applicable laws and authorisations.',
  },
  {
    code: '04',
    title: 'Client Confidentiality',
    detail:
      'Client BOQs, commercial pricing schedules, and technical specifications are handled through private, access-controlled channels.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoManager
        title="About Us"
        description="Learn about Mowil Industries Nig. Ltd., our mission, vision, core values, and structured procurement and logistics operating model."
      />

      <section className="bg-[#142A45] text-white py-16 sm:py-20">
        <PageContainer>
          <SectionHeading
            as="h1"
            light
            eyebrow="About Mowil Industries Nig. Ltd."
            title="A Disciplined Partner for Procurement, Supply & Logistics"
            description="Built to serve institutional, commercial, and industrial buyers in Nigeria with transparent sourcing and coordinated delivery."
          />
        </PageContainer>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="Who We Are"
                title="Structured Around Real Procurement Execution"
              />
              <p className="text-base text-[#202B36] leading-relaxed">
                {COMPANY_INFO.legalName} is a Nigerian corporate procurement, industrial supply,
                logistics, and trade coordination company. We assist organisations in turning complex
                requisitions into vetted sourcing, commercial clarity, and organised delivery.
              </p>
              <p className="text-base text-[#5B6875] leading-relaxed">
                As a growing enterprise establishing its market footprint, we focus on getting the
                fundamentals right: careful specification review, vetted supplier networks, honest
                lead-time communication, and responsive coordination for government agencies, private
                enterprises, industrial operators, and international partners.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Button to="/services" variant="navy" size="md">
                  Review Our Seven Services
                </Button>
                <Button to="/contact#rfq" variant="gold" size="md">
                  Request a Quote
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <ImageWithFallback
                src="/src/assets/images/about_corporate_briefing_1796288486481.webp"
                alt="Corporate procurement professionals reviewing technical specifications and supply documents"
                aspectClass="aspect-[4/3]"
                fallbackTitle="Corporate Procurement Briefing"
                fallbackIcon="corporate"
              />
              <p className="text-xs text-[#5B6875]">
                Illustrative corporate collaboration photograph — does not depict specific Mowil
                personnel or facilities.
              </p>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="py-16 sm:py-20 bg-[#F3F6F9] border-y border-slate-200">
        <PageContainer>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-sm p-8">
              <div className="h-[2px] w-10 bg-[#C6A15B] mb-4" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#142A45]">Our Mission</h2>
              <p className="mt-3 text-base text-[#5B6875] leading-relaxed">
                To deliver reliable, specification-accurate procurement, industrial supply, and
                logistics coordination that enables institutional and corporate clients to operate
                without supply chain ambiguity.
              </p>
              <p className="mt-4 text-xs text-[#5B6875]">
                [Draft Mission Statement — Pending Final Company Approval]
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-sm p-8">
              <div className="h-[2px] w-10 bg-[#C6A15B] mb-4" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#142A45]">Our Vision</h2>
              <p className="mt-3 text-base text-[#5B6875] leading-relaxed">
                To be recognised across Nigeria and regional trade corridors as a dependable,
                compliant, and responsive procurement partner for public and private sector
                organisations.
              </p>
              <p className="mt-4 text-xs text-[#5B6875]">
                [Draft Vision Statement — Pending Final Company Approval]
              </p>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <PageContainer>
          <SectionHeading
            eyebrow="Core Values"
            title="Principles Guiding Every Engagement"
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => (
              <div key={val.code} className="border border-slate-200 rounded-sm p-6 bg-white">
                <span className="font-mono text-xs font-semibold text-[#C6A15B] tabular-nums">
                  {val.code}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#142A45]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#5B6875] leading-relaxed">{val.detail}</p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="py-16 sm:py-20 bg-[#F3F6F9] border-t border-slate-200">
        <PageContainer className="space-y-8">
          <SectionHeading
            eyebrow="Operating Model & Leadership"
            title="How We Operate & Governance Disclosures"
            description="Mowil Industries Nig. Ltd. operates as a procurement, supply, and logistics coordination company—partnering with qualified OEMs, distributors, and licensed carriers rather than misrepresenting third-party assets as owned infrastructure."
          />

          <PlaceholderNotice
            title="Leadership & Management Profiles — Pending Company Approval"
            description="Names, executive titles, credentials, and approved portraits of Mowil Industries Nig. Ltd. directors and key personnel will be published in this section once formally cleared by management."
          />
        </PageContainer>
      </section>
    </>
  );
}
