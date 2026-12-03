import React, { useState } from 'react';
import { Building2, Package, ShieldCheck, Truck } from 'lucide-react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  eager?: boolean;
  fallbackTitle?: string;
  fallbackIcon?: 'logistics' | 'procurement' | 'industrial' | 'corporate';
}

export function ImageWithFallback({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  eager = false,
  fallbackTitle = 'Illustrative Sector Visual',
  fallbackIcon = 'industrial',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  const Icon =
    fallbackIcon === 'logistics'
      ? Truck
      : fallbackIcon === 'procurement'
      ? Package
      : fallbackIcon === 'corporate'
      ? Building2
      : ShieldCheck;

  if (!src || hasError) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-[#142A45] via-[#1C385B] to-[#0E1F34] flex flex-col items-center justify-center p-6 text-center border border-[#142A45]/10 ${className}`}
        role="img"
        aria-label={alt || fallbackTitle}
      >
        <div className="w-12 h-12 rounded-sm border border-[#C6A15B]/40 bg-[#C6A15B]/10 flex items-center justify-center mb-3">
          <Icon className="w-6 h-6 text-[#C6A15B]" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-white">{fallbackTitle}</p>
        <p className="text-xs text-slate-300 mt-1">Mowil Industries Nig. Ltd.</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-[#142A45] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
