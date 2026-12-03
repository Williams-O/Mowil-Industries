import React from 'react';
import { Globe2, Layers } from 'lucide-react';

interface BlueprintVisualProps {
  code: string;
  title: string;
  subtitle: string;
  aspectClass?: string;
}

export function BlueprintVisual({
  code,
  title,
  subtitle,
  aspectClass = 'aspect-[4/3]',
}: BlueprintVisualProps) {
  const Icon = code.startsWith('TRD') ? Globe2 : Layers;

  return (
    <div
      className={`${aspectClass} relative w-full overflow-hidden bg-[#142A45] text-white p-6 flex flex-col justify-between border border-[#142A45]/15`}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${code}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#C6A15B" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${code})`} />
      </svg>

      <div className="relative flex items-center justify-between">
        <span className="font-mono text-xs tracking-wider text-[#C6A15B] tabular-nums">
          {code}
        </span>
        <div className="w-9 h-9 rounded-sm border border-[#C6A15B]/40 bg-[#0E1F34]/80 flex items-center justify-center">
          <Icon className="w-4 h-4 text-[#C6A15B]" />
        </div>
      </div>

      <div className="relative pt-6">
        <div className="h-[1px] w-10 bg-[#C6A15B] mb-3" />
        <p className="font-display text-lg font-semibold text-white leading-snug">{title}</p>
        <p className="mt-1 text-xs text-slate-300 leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}
