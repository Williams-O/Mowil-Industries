import React from 'react';
import { Building2, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';

export function ContactDetails() {
  return (
    <div className="bg-white border border-slate-200 rounded-sm p-6 space-y-5">
      <div>
        <h2 className="font-display text-lg font-bold text-[#142A45]">
          Corporate Contact Directory
        </h2>
        <p className="mt-1 text-sm text-[#5B6875]">
          Official communication channels for Mowil Industries Nig. Ltd.
        </p>
      </div>

      <dl className="space-y-4 text-sm">
        <div className="flex items-start gap-3">
          <Building2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1" aria-hidden="true" />
          <div>
            <dt className="font-semibold text-[#142A45]">Registered Entity</dt>
            <dd className="text-[#202B36] mt-0.5">{COMPANY_INFO.legalName}</dd>
            <dd className="text-xs text-[#5B6875] mt-0.5">
              {COMPANY_INFO.placeholders.registrationNumber}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1" aria-hidden="true" />
          <div>
            <dt className="font-semibold text-[#142A45]">Office Address</dt>
            <dd className="text-[#5B6875] mt-0.5">{COMPANY_INFO.placeholders.officeAddress}</dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1" aria-hidden="true" />
          <div>
            <dt className="font-semibold text-[#142A45]">Corporate Email</dt>
            <dd className="text-[#5B6875] mt-0.5">{COMPANY_INFO.placeholders.contactEmail}</dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1" aria-hidden="true" />
          <div>
            <dt className="font-semibold text-[#142A45]">Telephone</dt>
            <dd className="text-[#5B6875] mt-0.5">{COMPANY_INFO.placeholders.telephone}</dd>
          </div>
        </div>
      </dl>

      <div className="pt-4 border-t border-slate-100 text-xs text-[#5B6875] leading-relaxed">
        Office location map is intentionally withheld until the verified physical office address is
        approved for public publication.
      </div>
    </div>
  );
}
