import React from 'react';
import { MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { Button } from './Button';

export function WhatsAppContact() {
  const verifiedNumber = COMPANY_INFO.placeholders.whatsappNumber;

  if (!verifiedNumber) {
    return (
      <div className="border border-slate-200 bg-[#F3F6F9] rounded-sm p-5">
        <div className="flex items-start gap-3">
          <MessageSquare className="w-5 h-5 text-[#142A45] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-sm font-bold text-[#142A45]">
              WhatsApp Business Channel (Pending Number Confirmation)
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#5B6875] leading-relaxed">
              {COMPANY_INFO.placeholders.whatsappStatusNote}
            </p>
            <p className="mt-2 text-xs text-[#202B36] font-medium">
              Please use the verified RFQ or General Contact form on this page in the interim.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const sanitizedDigits = verifiedNumber.replace(/\D/g, '');
  const prefilledText = encodeURIComponent(
    'Hello Mowil Industries Nig. Ltd., I would like to discuss a procurement or supply requirement.'
  );
  const whatsappUrl = `https://wa.me/${sanitizedDigits}?text=${prefilledText}`;

  return (
    <div className="border border-slate-200 bg-white rounded-sm p-5">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h3 className="font-display text-sm font-bold text-[#142A45]">
            Official WhatsApp Desk
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#5B6875]">
            Connect directly with our corporate coordination team during business hours.
          </p>
        </div>
        <Button
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="navy"
          size="sm"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          <span>Chat on WhatsApp</span>
        </Button>
      </div>
    </div>
  );
}
