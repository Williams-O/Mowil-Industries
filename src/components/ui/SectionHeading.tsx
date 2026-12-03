import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  as?: 'h1' | 'h2' | 'h3';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  as = 'h2',
}: SectionHeadingProps) {
  const Tag = as;
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const ruleAlignment = align === 'center' ? 'mx-auto' : '';

  return (
    <div className={`max-w-3xl ${alignment}`}>
      <div className={`h-[2px] w-12 bg-[#C6A15B] mb-4 ${ruleAlignment}`} aria-hidden="true" />
      {eyebrow && (
        <p
          className={`text-xs sm:text-sm font-medium tracking-wide mb-2 ${
            light ? 'text-[#C6A15B]' : 'text-[#5B6875]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        className={`font-bold tracking-tight ${
          as === 'h1'
            ? 'text-3xl sm:text-4xl lg:text-[44px] leading-[1.14]'
            : 'text-2xl sm:text-3xl leading-[1.2]'
        } ${light ? 'text-white' : 'text-[#142A45]'}`}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            light ? 'text-slate-200' : 'text-[#5B6875]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
