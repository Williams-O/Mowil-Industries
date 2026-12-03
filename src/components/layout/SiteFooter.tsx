import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../../data/company';
import { FOOTER_QUICK_LINKS } from '../../data/navigation';
import { SERVICE_CATEGORIES } from '../../data/services';
import { PageContainer } from './PageContainer';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#142A45] text-white border-t border-[#C6A15B]/30">
      <PageContainer className="py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <svg
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="28" height="28" rx="2" fill="#0E1F34" />
                <path
                  d="M6.5 20V8H9.2L14 15.2L18.8 8H21.5V20H18.9V12.5L14.7 18.8H13.3L9.1 12.5V20H6.5Z"
                  fill="#FFFFFF"
                />
                <rect x="6.5" y="21.5" width="15" height="1.8" fill="#C6A15B" />
              </svg>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {COMPANY_INFO.legalName}
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {COMPANY_INFO.proposedTagline}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Procurement · Industrial Supply · Logistics &amp; Trade Coordination
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-[#C6A15B] mb-4">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-[#C6A15B] mb-4">
              Service Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.id}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3 text-sm">
            <h2 className="font-display text-sm font-semibold text-[#C6A15B] mb-4">
              Contact &amp; Verification Status
            </h2>
            <div className="space-y-2.5 text-slate-300 text-xs sm:text-sm leading-relaxed">
              <p>{COMPANY_INFO.placeholders.officeAddress}</p>
              <p>{COMPANY_INFO.placeholders.telephone}</p>
              <p>{COMPANY_INFO.placeholders.contactEmail}</p>
            </div>
            <div className="pt-2">
              <Link
                to="/contact#rfq"
                className="inline-flex items-center text-sm font-semibold text-[#C6A15B] hover:text-white transition-colors"
              >
                Submit a Request for Quotation →
              </Link>
            </div>
            <p className="text-xs text-slate-400 pt-1">
              {COMPANY_INFO.placeholders.socialLinksNote}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-notice" className="hover:text-white transition-colors">
              Privacy Notice
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/corporate-profile" className="hover:text-white transition-colors">
              Compliance &amp; Corporate Profile
            </Link>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
