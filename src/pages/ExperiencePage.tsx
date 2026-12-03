import React from 'react';
import { ClipboardCheck, Layers, ShieldCheck, Truck } from 'lucide-react';
import { SeoManager } from '../components/layout/SeoManager';
import { PageContainer } from '../components/layout/PageContainer';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';
import { Button } from '../components/ui/Button';
import { PROCESS_STAGES } from '../data/company';

const CAPABILITY_FOCUS_AREAS = [
  {
    icon: ClipboardCheck,
    title: 'BOQ & Technical Specification Review',
    detail:
      'Every quotation request undergoes structured line-by-line matching against material grades, part numbers, standards, and packaging requirements before vendor pricing.',
  },
  {
    icon: Layers,
    title: 'Multi-Source Vendor Evaluation',
    detail:
      'We benchmark lead times, stock availability, and OEM conformity across vetted suppliers to minimise single-source delays.',
  },
  {
    icon: ShieldCheck,
    title: 'Pre-Dispatch Conformity Checks',
    detail:
      'Quantities, batch markings, technical manuals, and accompanying commercial paperwork are verified prior to site dispatch.',
  },
  {
    icon: Truck,
    title: 'Scheduled Handover Coordination',
    detail:
      'Delivery movements are planned with receiving teams to match site offloading schedules and formal proof-of-delivery sign-off.',
  },
];

export function ExperiencePage() {
  return (
    <>
      <SeoManager
        title="Projects & Experience"
        description="Explore the operational capabilities, delivery approach, and quality focus areas of Mowil Industries Nig. Ltd."
      />

      <section className="bg-[#142A45] text-white py-16 sm:py-20">
        <PageContainer>
          <SectionHeading
            as="h1"
            light
            eyebrow="Capabilities & Delivery Approach"
            title="Projects & Experience"
            description="At launch, this section outlines Mowil Industries Nig. Ltd.’s operational methodology and delivery focus areas. Verified case studies and client references will be added as mandates are completed and cleared for publication."
          />
        </PageContainer>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <PageContainer className="space-y-14">
          <div>
            <SectionHeading
              eyebrow="Execution Standards"
              title="How We Deliver Procurement & Supply Mandates"
              description="Our delivery framework prioritises repeatable execution controls over unverified marketing claims."
            />

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {CAPABILITY_FOCUS_AREAS.map((area) => {
                const Icon = area.icon;
                return (
                  <div
                    key={area.title}
                    className="border border-slate-200 rounded-sm p-6 sm:p-7 bg-white flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-sm bg-[#F3F6F9] border border-slate-200 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#142A45]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#142A45]">
                        {area.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#5B6875] leading-relaxed">{area.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-[#F3F6F9] border border-slate-200 rounded-sm p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#142A45]">
              Five-Stage Fulfilment Governance
            </h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {PROCESS_STAGES.map((stage) => (
                <div key={stage.step} className="bg-white border border-slate-200 rounded-sm p-4">
                  <span className="font-mono text-xs font-semibold text-[#C6A15B] tabular-nums">
                    Stage {stage.step}
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-[#142A45]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#5B6875] leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <SectionHeading
              eyebrow="Project Records & Testimonials"
              title="Verified Case Studies (Future Publication)"
            />

            <PlaceholderNotice
              title="No Fabricated Case Studies or Testimonials Published"
              description="Mowil Industries Nig. Ltd. is building its market presence responsibly. Verified project summaries, delivery metrics, and attributable client testimonials will be published in this section only after projects are delivered and explicit client publication permission is obtained."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-dashed border-slate-300 rounded-sm p-6 bg-[#F3F6F9]/50">
                <p className="font-mono text-xs text-[#5B6875]">CASE RECORD SLOT · 01</p>
                <h3 className="mt-2 font-display text-base font-bold text-[#142A45]">
                  [Reserved for Verified Procurement Case Study]
                </h3>
                <p className="mt-2 text-sm text-[#5B6875]">
                  Scope, sector, delivery timeline, and client-approved outcome will appear here upon
                  verified completion.
                </p>
              </div>
              <div className="border border-dashed border-slate-300 rounded-sm p-6 bg-[#F3F6F9]/50">
                <p className="font-mono text-xs text-[#5B6875]">TESTIMONIAL SLOT · 01</p>
                <h3 className="mt-2 font-display text-base font-bold text-[#142A45]">
                  [Reserved for Attributable Client Reference]
                </h3>
                <p className="mt-2 text-sm text-[#5B6875]">
                  Client name, role, organisation, and verified delivery feedback will be added here
                  with written consent.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200">
            <p className="text-sm text-[#5B6875]">
              Evaluating Mowil Industries Nig. Ltd. as a procurement or supply partner?
            </p>
            <Button to="/contact#rfq" variant="gold" size="md">
              Submit a Trial RFQ or Specification
            </Button>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
