import React from 'react';
import { Info } from 'lucide-react';

interface PlaceholderNoticeProps {
  title: string;
  description: string;
  className?: string;
}

export function PlaceholderNotice({
  title,
  description,
  className = '',
}: PlaceholderNoticeProps) {
  return (
    <div
      className={`rounded-sm border border-[#C6A15B]/45 bg-[#F3F6F9] p-4 sm:p-5 flex items-start gap-3.5 ${className}`}
      role="note"
    >
      <Info className="w-5 h-5 text-[#142A45] shrink-0 mt-0.5" aria-hidden="true" />
      <div className="text-sm leading-relaxed">
        <p className="font-semibold text-[#142A45]">{title}</p>
        <p className="text-[#5B6875] mt-1">{description}</p>
      </div>
    </div>
  );
}
