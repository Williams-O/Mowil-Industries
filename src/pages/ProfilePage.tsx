import React, { useState } from 'react';
import { CheckCircle2, Clock, FileText, ShieldCheck } from 'lucide-react';
import { SeoManager } from '../components/layout/SeoManager';
import { PageContainer } from '../components/layout/PageContainer';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PlaceholderNotice } from '../components/ui/PlaceholderNotice';
import { Button } from '../components/ui/Button';
import { COMPANY_INFO, PRE_LAUNCH_PLACEHOLDERS } from '../data/company';

export function ProfilePage() {
  const [showPendingInfo, setShowPendingInfo] = useState(false);
  const profileUrl = COMPANY_INFO.placeholders.profilePdfUrl;

  return (
    <>
      <SeoManager
        title="Corporate Profile & Compliance"
        description="Corporate profile, capability statement download status, and verified registration and compliance overview for Mowil Industries Nig. Ltd."
      />

      <section className="bg-[#142A45] text-white py-16 sm:py-20">
        <PageContainer>
          <SectionHeading
            as="h1"
            light
            eyebrow="Corporate Governance & Documentation"
            title="Corporate Profile & Compliance"
            description="Centralised corporate capability information, registration disclosures, and document verification status for Mowil Industries Nig. Ltd."
          />
        </PageContainer>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <PageContainer className="space-y-12">
          {/* Downloadable Company Profile Card */}
          <div className="border border-slate-200 bg-[#F3F6F9] rounded-sm p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-medium text-[#5B6875]">
                <FileText className="w-4 h-4 text-[#142A45]" aria-hidden="true" />
                <span>Capability Statement (PDF)</span>
                <span aria-hidden="true">·</span>
                <span>{profileUrl ? 'Approved & Available' : 'Pending Company Approval'}</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#142A45]">
                Mowil Industries Nig. Ltd. — Corporate Capability Profile
              </h2>
              <p className="text-sm sm:text-base text-[#5B6875] leading-relaxed">
                {profileUrl
                  ? 'Download our approved corporate profile containing verified registration disclosures, service scopes, and official enquiry channels.'
                  : COMPANY_INFO.placeholders.profileStatusNote}
              </p>
            </div>

            <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
              {profileUrl ? (
                <Button
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                  size="lg"
                >
                  Download Company Profile (PDF)
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="navy"
                  size="lg"
                  onClick={() => setShowPendingInfo((prev) => !prev)}
                >
                  <Clock className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>Company Profile PDF — Pending Approval</span>
                </Button>
              )}
            </div>
          </div>

          {showPendingInfo && !profileUrl && (
            <PlaceholderNotice
              title="No Placeholder Compliance Pack Generated"
              description="In accordance with Mowil Industries Nig. Ltd. publication standards, we do not distribute unverified or placeholder PDF capability packs. Once the final PDF profile is approved by management, it will be served directly from this location. You may request tailored corporate details via our Contact page."
            />
          )}

          {/* Registration & Compliance Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="Statutory & Compliance Overview"
                title="Corporate Registration & Policy Posture"
                description="Only confirmed and authorised registration details, licences, and statutory certificates are published on this page."
              />

              <div className="border border-slate-200 rounded-sm overflow-hidden bg-white">
                <dl className="divide-y divide-slate-200 text-sm">
                  <div className="p-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="font-semibold text-[#142A45]">Registered Name</dt>
                    <dd className="sm:col-span-2 text-[#202B36] font-medium">
                      {COMPANY_INFO.legalName}
                    </dd>
                  </div>
                  <div className="p-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="font-semibold text-[#142A45]">Jurisdiction</dt>
                    <dd className="sm:col-span-2 text-[#202B36]">
                      Federal Republic of Nigeria
                    </dd>
                  </div>
                  <div className="p-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="font-semibold text-[#142A45]">CAC Registration (RC)</dt>
                    <dd className="sm:col-span-2 text-[#5B6875]">
                      {COMPANY_INFO.placeholders.registrationNumber}
                    </dd>
                  </div>
                  <div className="p-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="font-semibold text-[#142A45]">Tax &amp; Compliance IDs</dt>
                    <dd className="sm:col-span-2 text-[#5B6875]">
                      {COMPANY_INFO.placeholders.taxReference}
                    </dd>
                  </div>
                  <div className="p-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="font-semibold text-[#142A45]">Official Address</dt>
                    <dd className="sm:col-span-2 text-[#5B6875]">
                      {COMPANY_INFO.placeholders.officeAddress}
                    </dd>
                  </div>
                  <div className="p-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="font-semibold text-[#142A45]">Licences &amp; Permits</dt>
                    <dd className="sm:col-span-2 text-[#5B6875]">
                      [Placeholder: Sector Licences &amp; Certificates — To Be Published Upon
                      Verification]
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F3F6F9] border border-slate-200 rounded-sm p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#142A45]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#142A45]">
                    Compliance Commitments
                  </h3>
                </div>
                <ul className="space-y-3 text-sm text-[#202B36]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Zero fabricated licences, ISO claims, or unverified certifications</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Strict alignment with Nigerian data protection and procurement privacy</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Private handling of client BOQs and commercial specifications</span>
                  </li>
                </ul>
                <div className="pt-2">
                  <Button to="/contact" variant="outline" size="sm">
                    Request Vendor Onboarding Information
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Pre-Launch Confirmation Matrix */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#142A45]">
              Pre-Launch Corporate Verification Checklist
            </h2>
            <p className="text-sm text-[#5B6875]">
              The items below are intentionally held as marked placeholders until formally supplied
              and approved by Mowil Industries Nig. Ltd. prior to public domain launch.
            </p>
            <div className="overflow-x-auto border border-slate-200 rounded-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#142A45] text-white">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Item</th>
                    <th className="py-3 px-4 font-semibold">Current Display State</th>
                    <th className="py-3 px-4 font-semibold">Action Required Before Launch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {PRE_LAUNCH_PLACEHOLDERS.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3.5 px-4 font-medium text-[#142A45] whitespace-nowrap">
                        {item.field}
                      </td>
                      <td className="py-3.5 px-4 text-[#5B6875]">{item.currentDisplay}</td>
                      <td className="py-3.5 px-4 text-[#202B36]">{item.ownerNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
