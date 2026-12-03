import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ServiceCategory } from '../../types/site';
import { ImageWithFallback } from './ImageWithFallback';
import { BlueprintVisual } from './BlueprintVisual';

interface ServiceCardProps {
  service: ServiceCategory;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-slate-200 rounded-sm overflow-hidden transition-colors hover:border-[#142A45]/40">
      {service.visualType === 'photo' && service.image ? (
        <ImageWithFallback
          src={service.image.src}
          alt={service.image.alt}
          aspectClass="aspect-[4/3]"
          fallbackTitle={service.title}
        />
      ) : (
        <BlueprintVisual
          code={service.blueprintCode || `MWL-${service.index}`}
          title={service.title}
          subtitle="Structured sourcing & coordination"
          aspectClass="aspect-[4/3]"
        />
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs font-medium text-[#5B6875] tabular-nums mb-2">
          <span>{service.index}</span>
          <span aria-hidden="true">·</span>
          <span>Service Category</span>
        </div>

        <h3 className="font-display text-lg font-bold text-[#142A45] leading-snug">
          <Link
            to={`/services/${service.id}`}
            className="hover:text-[#0E1F34] focus-visible:underline"
          >
            {service.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm text-[#5B6875] leading-relaxed flex-1">
          {service.summary}
        </p>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <Link
            to={`/services/${service.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142A45] hover:text-[#B38D46] transition-colors whitespace-nowrap"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <Link
            to={`/contact?service=${encodeURIComponent(service.title)}#rfq`}
            className="text-xs font-semibold text-[#5B6875] hover:text-[#142A45] transition-colors whitespace-nowrap"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </article>
  );
}
