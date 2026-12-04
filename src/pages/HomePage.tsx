import React from 'react';
import { ArrowRight, CheckCircle2, FileSpreadsheet } from 'lucide-react';
import { SeoManager } from '../components/layout/SeoManager';
import { PageContainer } from '../components/layout/PageContainer';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ServiceCard } from '../components/ui/ServiceCard';
import { IndustryCard } from '../components/ui/IndustryCard';
import {
  COMPANY_INFO,
  PROCESS_STAGES,
  WHY_WORK_WITH_MOWIL,
} from '../data/company';
import { SERVICE_CATEGORIES } from '../data/services';
import { TARGET_INDUSTRIES } from '../data/industries';

export function HomePage() {
  return (
    <>
      <SeoManager
        title="Procurement, Industrial Supply & Logistics Solutions"
        description="Mowil Industries Nig. Ltd. delivers structured procurement, industrial supply, logistics coordination, oil and gas sourcing, and construction materials supply."
      />

      {/* Section 2: Hero */}
      <section className="relative bg-[#142A45] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/src/assets/images/hero_industrial_logistics_1796288486487.webp"
            alt="International container port and industrial logistics terminal illustrating global supply coordination"
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0E1F34]/95 via-[#142A45]/85 to-[#142A45]/45"
            aria-hidden="true"
          />
        </div>

        <PageContainer className="relative py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl">
            <div className="h-[2px] w-14 bg-[#C6A15B] mb-5" aria-hidden="true" />
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#C6A15B] mb-3">
              {COMPANY_INFO.legalName} · Nigeria
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.12] tracking-tight">
              {COMPANY_INFO.heroHeadline}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {COMPANY_INFO.heroSupportingCopy}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/contact#rfq" variant="gold" size="lg">
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button to="/services" variant="outlineLight" size="lg">
                Explore Our Services
              </Button>
            </div>
            <p className="mt-6 text-xs text-slate-300">
              Illustrative port and logistics imagery — does not imply company-owned port or vessel assets.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* Section 3: Company Introduction */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeading
                eyebrow="Corporate Overview"
                title="Dependable Sourcing Built Around Specification & Accountability"
                description={COMPANY_INFO.introSummary}
              />
              <p className="text-sm sm:text-base text-[#5B6875] leading-relaxed">
                Whether coordinating recurring operational consumables, civil construction materials,
                or specialised technical equipment, our approach prioritises clear documentation,
                verified supplier channels, and realistic delivery scheduling.
              </p>
              <div className="pt-2">
                <Button to="/about" variant="outline" size="md">
                  About Mowil Industries Nig. Ltd.
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F3F6F9] border border-slate-200 rounded-sm p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-lg font-bold text-[#142A45]">
                  Core Operating Mandate
                </h2>
                <ul className="space-y-3.5 text-sm text-[#202B36]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Seven structured procurement, industrial supply, and logistics categories</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Direct BOQ and specification intake via secure Request for Quotation (RFQ)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Dedicated support for public institutions, private companies, and NGOs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Honest operational scope aligned strictly to applicable authorisations</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Section 4: Services Overview */}
      <section className="py-16 sm:py-20 bg-[#F3F6F9]">
        <PageContainer>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Seven Focused Procurement & Supply Categories"
              description="Each service line operates with structured sourcing review, commercial transparency, and dedicated coordination."
            />
            <Button to="/services" variant="navy" size="md">
              View All Services
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CATEGORIES.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-6 bg-white border border-slate-200 rounded-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#5B6875] tabular-nums mb-1">
                07 · Flexible Mandate
              </p>
              <h3 className="font-display text-xl font-bold text-[#142A45]">
                {SERVICE_CATEGORIES[6].title}
              </h3>
              <p className="mt-2 text-sm text-[#5B6875] leading-relaxed">
                {SERVICE_CATEGORIES[6].summary}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button to={`/services/${SERVICE_CATEGORIES[6].id}`} variant="outline" size="md">
                Explore Scope
              </Button>
              <Button to="/contact?service=Other%20Procurement%20Services#rfq" variant="gold" size="md">
                Discuss a Requirement
              </Button>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Section 5: Industries We Serve */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <PageContainer>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <SectionHeading
              eyebrow="Target Sectors"
              title="Industries We Are Structured to Support"
              description="The sectors below represent target client industries served by our procurement and logistics operations, rather than claims of past client contracts."
            />
            <Button to="/industries" variant="outline" size="md">
              Sector Details
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TARGET_INDUSTRIES.map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Section 6: Why Work With Mowil */}
      <section className="py-16 sm:py-20 bg-[#F3F6F9] border-t border-slate-200">
        <PageContainer>
          <SectionHeading
            eyebrow="Service Principles"
            title="Why Procurement Teams Work With Mowil Industries Nig. Ltd."
            description="Focused on disciplined execution, verifiable sourcing, and responsive communication at every step."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_WORK_WITH_MOWIL.map((pillar) => (
              <div
                key={pillar.code}
                className="bg-white border border-slate-200 rounded-sm p-6 flex flex-col"
              >
                <span className="font-mono text-xs font-semibold text-[#C6A15B] tabular-nums">
                  {pillar.code}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#142A45]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#5B6875] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Section 7: How It Works */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <PageContainer>
          <SectionHeading
            eyebrow="Operating Workflow"
            title="How Our Procurement Process Works"
            description="A transparent five-stage path from initial requirement intake through confirmed delivery handover."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="border border-slate-200 bg-[#F3F6F9]/60 rounded-sm p-5 flex flex-col"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-sm font-bold text-[#142A45] tabular-nums">
                    Step {stage.step}
                  </span>
                  <span className="h-[2px] w-8 bg-[#C6A15B]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-[#142A45] leading-snug">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#5B6875] leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Section 8: RFQ Callout */}
      <section className="py-16 sm:py-20 bg-[#142A45] text-white">
        <PageContainer>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="h-[2px] w-12 bg-[#C6A15B] mb-4" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Ready to Submit a Specification or Bill of Quantities?
              </h2>
              <p className="mt-3 text-base text-slate-200 leading-relaxed">
                Send your item schedule, technical specifications, or supply enquiry directly through
                our secure Request for Quotation portal and receive an immediate reference code.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Button to="/contact#rfq" variant="gold" size="lg">
                <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
                <span>Request a Quote</span>
              </Button>
              <Button to="/contact" variant="outlineLight" size="lg">
                Contact Our Team
              </Button>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
