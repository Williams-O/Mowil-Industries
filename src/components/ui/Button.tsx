import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'gold' | 'navy' | 'outline' | 'outlineLight' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

type ButtonAsLink = BaseProps & {
  to: string;
  href?: never;
  onClick?: () => void;
  ariaLabel?: string;
};

type ButtonAsAnchor = BaseProps & {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
  ariaLabel?: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  gold: 'bg-[#C6A15B] text-[#142A45] hover:bg-[#B38D46] border border-[#C6A15B] font-semibold',
  navy: 'bg-[#142A45] text-white hover:bg-[#0E1F34] border border-[#142A45] font-semibold',
  outline:
    'bg-white text-[#142A45] border border-[#142A45]/30 hover:border-[#142A45] hover:bg-[#F3F6F9] font-medium',
  outlineLight:
    'bg-transparent text-white border border-white/40 hover:border-white hover:bg-white/10 font-medium',
  ghost: 'bg-transparent text-[#142A45] hover:bg-[#F3F6F9] border border-transparent font-medium',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs min-h-[44px] sm:min-h-[38px]',
  md: 'px-5 py-2.5 text-sm min-h-[44px]',
  lg: 'px-6 py-3 text-sm sm:text-base min-h-[48px]',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'gold',
    size = 'md',
    fullWidth = false,
    className = '',
    children,
  } = props;

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`;

  if ('to' in props && props.to) {
    return (
      <Link
        to={props.to}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        className={baseClass}
      >
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        aria-label={props.ariaLabel}
        className={baseClass}
      >
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    fullWidth: _f,
    className: _c,
    children: _ch,
    type = 'button',
    ...rest
  } = props as ButtonAsButton;

  return (
    <button type={type} className={baseClass} {...rest}>
      {children}
    </button>
  );
}
