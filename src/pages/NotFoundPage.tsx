import React from 'react';
import { SeoManager } from '../components/layout/SeoManager';
import { PageContainer } from '../components/layout/PageContainer';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <>
      <SeoManager
        title="Page Not Found"
        description="The page you requested could not be found on the Mowil Industries Nig. Ltd. website."
      />
      <section className="py-24 sm:py-32 bg-[#F3F6F9]">
        <PageContainer className="max-w-xl text-center space-y-5">
          <p className="font-mono text-sm font-semibold text-[#C6A15B] tabular-nums">404</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#142A45]">
            Page Not Found
          </h1>
          <p className="text-base text-[#5B6875] leading-relaxed">
            The requested address does not exist or may have been moved. Use the navigation links
            above or return to the Mowil Industries Nig. Ltd. homepage.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <Button to="/" variant="navy" size="md">
              Back to Home
            </Button>
            <Button to="/contact#rfq" variant="gold" size="md">
              Request a Quote
            </Button>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
