import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileSpreadsheet, ShieldAlert } from 'lucide-react';
import { SeoManager } from '../components/layout/SeoManager';
import { PageContainer } from '../components/layout/PageContainer';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ServiceCard } from '../components/ui/ServiceCard';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { BlueprintVisual } from '../components/ui/BlueprintVisual';
import { Button } from '../components/ui/Button';
import { getServiceBySlug, SERVICE_CATEGORIES } from '../data/services';

export function ServicesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const selectedService = slug ? getServiceBySlug(slug) : undefined;

  if (slug && !selectedService) {
    return (
      <>
        <SeoManager
          title="Service Category Not Found"
          description="The requested service category could not be found. Browse all seven Mowil Industries Nig. Ltd. procurement and supply services."
        />
        <PageContainer className="py-20 text-center max-w-xl">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#142A45]">
            Service Category Not Found
          </h1>
          <p className="mt-3 text-[#5B6875]">
            The service path you requested is unavailable. Please review our seven active service
            categories below.
          </p>
          <div className="mt-6">
            <Button to="/services" variant="navy" size="md">
              View All Seven Services
            </Button>
          </div>
        </PageContainer>
      </>
    );
  }

  if (selectedService) {
    return (
      <>
        <SeoManager
          title={selectedService.title}
          description={`${selectedService.title} by Mowil Industries Nig. Ltd. — ${selectedService.summary}`}
        />

        <section className="bg-[#142A45] text-white py-14 sm:py-16">
          <PageContainer>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-300 hover:text-[#C6A15B] transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Service Categories</span>
            </Link>
            <SectionHeading
              as="h1"
              light
              eyebrow={`Service ${selectedService.index} of 07`}
              title={selectedService.title}
              description={selectedService.summary}
            />
          </PageContainer>
        </section>

        <section className="py-16 sm:py-20 bg-white">
          <PageContainer>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#142A45]">
                    Service Overview
                  </h2>
                  <p className="mt-3 text-base text-[#202B36] leading-relaxed">
                    {selectedService.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-[#142A45]">
                    Core Scope of Work
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {selectedService.scopePoints.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#202B36]">
                        <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-[#142A45]">
                    Key Client Deliverables
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-[#5B6875]">
                    {selectedService.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-xs bg-[#142A45] mt-2.5 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedService.complianceNote && (
                  <div className="border border-slate-200 bg-[#F3F6F9] rounded-sm p-5 flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-[#142A45] shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm text-[#202B36] leading-relaxed">
                      <strong className="font-semibold text-[#142A45]">Scope &amp; Authorisation Note: </strong>
                      {selectedService.complianceNote}
                    </p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="border border-slate-200 rounded-sm overflow-hidden bg-white">
                  {selectedService.visualType === 'photo' && selectedService.image ? (
                    <>
                      <ImageWithFallback
                        src={selectedService.image.src}
                        alt={selectedService.image.alt}
                        aspectClass="aspect-[4/3]"
                        fallbackTitle={selectedService.title}
                      />
                      <p className="px-4 py-3 text-xs text-[#5B6875] bg-[#F3F6F9] border-t border-slate-200">
                        {selectedService.image.caption}
                      </p>
                    </>
                  ) : (
                    <BlueprintVisual
                      code={selectedService.blueprintCode || `MWL-${selectedService.index}`}
                      title={selectedService.title}
                      subtitle="Structured specification & sourcing execution"
                      aspectClass="aspect-[4/3]"
                    />
                  )}
                </div>

                <div className="bg-[#142A45] text-white rounded-sm p-6 space-y-4">
                  <h3 className="font-display text-lg font-bold text-white">
                    Enquire About {selectedService.shortTitle}
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Submit your Bill of Quantities (BOQ), specification sheet, or general supply
                    requirement directly to our procurement desk.
                  </p>
                  <Button
                    to={`/contact?service=${encodeURIComponent(selectedService.title)}#rfq`}
                    variant="gold"
                    size="md"
                    fullWidth
                  >
                    <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
                    <span>Request a Quote for This Service</span>
                  </Button>
                </div>

                <div className="border border-slate-200 rounded-sm p-5">
                  <h4 className="font-display text-sm font-bold text-[#142A45] mb-3">
                    Other Service Categories
                  </h4>
                  <ul className="space-y-2 text-sm">
                    {SERVICE_CATEGORIES.filter((s) => s.id !== selectedService.id).map((other) => (
                      <li key={other.id}>
                        <Link
                          to={`/services/${other.id}`}
                          className="text-[#5B6875] hover:text-[#142A45] transition-colors flex items-center justify-between"
                        >
                          <span>{other.title}</span>
                          <span className="font-mono text-xs tabular-nums">{other.index}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </PageContainer>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoManager
        title="Services"
        description="Explore all seven procurement, industrial supply, logistics, oil and gas sourcing, construction materials, and import/export coordination services from Mowil Industries Nig. Ltd."
      />

      <section className="bg-[#142A45] text-white py-16 sm:py-20">
        <PageContainer>
          <SectionHeading
            as="h1"
            light
            eyebrow="Service Portfolio"
            title="Procurement, Industrial Supply & Logistics Services"
            description="Mowil Industries Nig. Ltd. delivers seven structured service lines tailored to institutional, commercial, and project-based supply requirements."
          />
        </PageContainer>
      </section>

      <section className="py-16 sm:py-20 bg-[#F3F6F9]">
        <PageContainer>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CATEGORIES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="py-14 bg-white border-t border-slate-200">
        <PageContainer className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#142A45]">
              Have a Multi-Category Tender or Custom Requirement?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5B6875]">
              Upload your requirement specification or BOQ through our Request for Quotation form for
              commercial review.
            </p>
          </div>
          <Button to="/contact#rfq" variant="gold" size="lg">
            Request a Quote
          </Button>
        </PageContainer>
      </section>
    </>
  );
}
