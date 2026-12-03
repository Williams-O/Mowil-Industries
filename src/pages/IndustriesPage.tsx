import React from 'react';
import { SeoManager } from '../components/layout/SeoManager';
import { PageContainer } from '../components/layout/PageContainer';
import { SectionHeading } from '../components/ui/SectionHeading';
import { IndustryCard } from '../components/ui/IndustryCard';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';
import { Button } from '../components/ui/Button';
import { TARGET_INDUSTRIES } from '../data/industries';

export function IndustriesPage() {
  return (
    <>
      <SeoManager
        title="Industries We Serve"
        description="Target sectors served by Mowil Industries Nig. Ltd., including oil and gas, construction, manufacturing, government institutions, corporate enterprises, and international NGOs."
      />

      <section className="bg-[#142A45] text-white py-16 sm:py-20">
        <PageContainer>
          <SectionHeading
            as="h1"
            light
            eyebrow="Target Market Sectors"
            title="Industries We Are Built to Support"
            description="Mowil Industries Nig. Ltd. aligns its procurement and logistics workflows to serve six strategic public, industrial, and international sectors."
          />
        </PageContainer>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <PageContainer className="space-y-10">
          <PlaceholderNotice
            title="Target Sector Disclosure"
            description="The sectors presented below represent target client industries that Mowil Industries Nig. Ltd. is structured to support. They do not constitute proof of prior contracts or existing client endorsements."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TARGET_INDUSTRIES.map((industry) => (
              <IndustryCard key={industry.id} industry={industry} showDetails />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="py-14 bg-[#F3F6F9] border-t border-slate-200">
        <PageContainer className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#142A45]">
              Engage Mowil Industries Nig. Ltd. for Your Sector
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5B6875]">
              Share your vendor onboarding criteria, sector compliance requirements, or upcoming RFQ
              schedule with our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/contact#rfq" variant="gold" size="md">
              Request a Quote
            </Button>
            <Button to="/corporate-profile" variant="outline" size="md">
              View Corporate Profile
            </Button>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
