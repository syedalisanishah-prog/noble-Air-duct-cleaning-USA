import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NobleLogo } from './NobleLogo';

const INSTAGRAM_URL = 'https://www.instagram.com/noble_ductcleaning/';

export type PageView = 'home' | 'privacy' | 'terms';

interface NavbarProps {
  currentPage: PageView;
  onNavigateSection: (sectionId: string) => void;
  onNavigatePage: (page: PageView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigateSection,
  onNavigatePage,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: {
    label: string;
    href: string;
    active?: boolean;
    onClick: (e: React.MouseEvent) => void;
  }[] = [
    {
      label: 'Home',
      href: '/#home',
      active: currentPage === 'home',
      onClick: (e) => {
        e.preventDefault();
        setMobileOpen(false);
        onNavigateSection('home');
      },
    },
    {
      label: 'Services',
      href: '/#services',
      onClick: (e) => {
        e.preventDefault();
        setMobileOpen(false);
        onNavigateSection('services');
      },
    },
    {
      label: 'Pricing',
      href: '/#pricing',
      onClick: (e) => {
        e.preventDefault();
        setMobileOpen(false);
        onNavigateSection('pricing');
      },
    },
    {
      label: 'About Us',
      href: '/#about',
      onClick: (e) => {
        e.preventDefault();
        setMobileOpen(false);
        onNavigateSection('about');
      },
    },
    {
      label: 'Book Now',
      href: '/#book-now',
      onClick: (e) => {
        e.preventDefault();
        setMobileOpen(false);
        onNavigateSection('book-now');
      },
    },
    {
      label: 'Privacy Policy',
      href: '/privacy-policy',
      active: currentPage === 'privacy',
      onClick: (e) => {
        e.preventDefault();
        setMobileOpen(false);
        onNavigatePage('privacy');
      },
    },
    {
      label: 'Terms & Conditions',
      href: '/terms-and-conditions',
      active: currentPage === 'terms',
      onClick: (e) => {
        e.preventDefault();
        setMobileOpen(false);
        onNavigatePage('terms');
      },
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080D09]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 sm:h-[74px] max-w-[1360px] items-center justify-between gap-4 lg:gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="/#home"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigateSection('home');
          }}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF35] rounded-sm"
        >
          <NobleLogo size="sm" />
        </a>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-[#9BA89E]"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={item.onClick}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF35] rounded-sm ${
                item.active ? 'text-[#B5FF35]' : 'hover:text-[#F4F7F4]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Instagram DM Action + Mobile Drawer Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#B5FF35] px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#080D09] whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#c6ff60] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF35]"
          >
            <span>DM on Instagram</span>
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0E1510] text-[#F4F7F4] transition-colors hover:border-[#B5FF35]/40 focus-visible:outline-2 focus-visible:outline-[#B5FF35]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-white/[0.08] bg-[#080D09] px-4 py-4"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={item.onClick}
                className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors hover:bg-[#131C15] ${
                  item.active ? 'text-[#B5FF35]' : 'text-[#F4F7F4] hover:text-[#B5FF35]'
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#9BA89E]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
