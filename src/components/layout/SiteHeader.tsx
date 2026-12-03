import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '../../data/navigation';
import { COMPANY_INFO } from '../../data/company';
import { PageContainer } from './PageContainer';
import { Button } from '../ui/Button';

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <PageContainer>
        <div className="flex items-center justify-between gap-6 lg:gap-8 h-[72px]">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[#142A45] whitespace-nowrap shrink-0 group"
            aria-label={`${COMPANY_INFO.legalName} — Home`}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
              aria-hidden="true"
            >
              <rect width="28" height="28" rx="2" fill="#142A45" />
              <path
                d="M6.5 20V8H9.2L14 15.2L18.8 8H21.5V20H18.9V12.5L14.7 18.8H13.3L9.1 12.5V20H6.5Z"
                fill="#FFFFFF"
              />
              <rect x="6.5" y="21.5" width="15" height="1.8" fill="#C6A15B" />
            </svg>
            <span className="font-display text-base sm:text-[17px] font-bold tracking-tight text-[#142A45] whitespace-nowrap">
              {COMPANY_INFO.legalName}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#142A45] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#C6A15B]'
                      : 'text-[#5B6875] hover:text-[#142A45]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <Button to="/contact#rfq" variant="gold" size="sm">
                Request a Quote
              </Button>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-slate-200 text-[#142A45] hover:bg-[#F3F6F9] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </PageContainer>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-slate-200 bg-white shadow-lg"
        >
          <PageContainer className="py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-3 text-base font-medium rounded-sm transition-colors ${
                      isActive
                        ? 'bg-[#F3F6F9] text-[#142A45] font-semibold'
                        : 'text-[#202B36] hover:bg-[#F3F6F9]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-200">
                <Button
                  to="/contact#rfq"
                  variant="gold"
                  size="md"
                  fullWidth
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Request a Quote
                </Button>
              </div>
            </nav>
          </PageContainer>
        </div>
      )}
    </header>
  );
}
