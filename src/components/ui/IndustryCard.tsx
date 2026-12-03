import React from 'react';
import { Link } from 'react-router-dom';
import { IndustrySector } from '../../types/site';
import { ImageWithFallback } from './ImageWithFallback';

interface IndustryCardProps {
  industry: IndustrySector;
  showDetails?: boolean;
}

export function IndustryCard({ industry, showDetails = false }: IndustryCardProps) {
  return (
    <article className="bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col">
      {showDetails && industry.image && (
        <ImageWithFallback
          src={industry.image.src}
          alt={industry.image.alt}
          aspectClass="aspect-[4/3]"
          fallbackTitle={industry.title}
        />
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-mono text-xs font-medium text-[#5B6875] tabular-nums">
            {industry.index} · Target Sector
          </span>
          <span className="h-[1px] flex-1 bg-slate-200 max-w-[48px]" aria-hidden="true" />
        </div>

        <h3 className="font-display text-lg font-bold text-[#142A45] leading-snug">
          {industry.title}
        </h3>

        <p className="mt-2.5 text-sm text-[#5B6875] leading-relaxed flex-1">
          {industry.summary}
        </p>

        {showDetails && (
          <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-[#202B36]">
            {industry.supportScope.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-xs bg-[#C6A15B] mt-2 shrink-0" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 pt-3 border-t border-slate-100">
          <Link
            to="/contact#rfq"
            className="text-xs font-semibold text-[#142A45] hover:text-[#B38D46] transition-colors"
          >
            Discuss a Sector Requirement →
          </Link>
        </div>
      </div>
    </article>
  );
}
