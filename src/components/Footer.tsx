import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NobleLogo } from './NobleLogo';
import type { PageView } from './Navbar';

const INSTAGRAM_URL = 'https://www.instagram.com/noble_ductcleaning/';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onNavigatePage: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onNavigatePage }) => {
  return (
    <footer className="bg-[#080D09] py-12 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 border-b border-white/[0.08] pb-10">
          {/* Transparent-background Noble Logo */}
          <div>
            <a
              href="/#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('home');
              }}
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF35] rounded-sm"
            >
              <NobleLogo size="lg" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9BA89E]">
              Precision HEPA negative-air duct cleaning, dryer vent clearing, chimney sweeping, and
              HVAC care for residential and commercial spaces.
            </p>
          </div>

          {/* Navigation & Direct Instagram DM Link */}
          <div className="flex flex-col items-start lg:items-end gap-5">
            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#9BA89E]"
            >
              <a
                href="/#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('home');
                }}
                className="hover:text-[#F4F7F4] transition-colors whitespace-nowrap"
              >
                Home
              </a>
              <a
                href="/#services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('services');
                }}
                className="hover:text-[#F4F7F4] transition-colors whitespace-nowrap"
              >
                Services
              </a>
              <a
                href="/#pricing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('pricing');
                }}
                className="hover:text-[#F4F7F4] transition-colors whitespace-nowrap"
              >
                Pricing
              </a>
              <a
                href="/#about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('about');
                }}
                className="hover:text-[#F4F7F4] transition-colors whitespace-nowrap"
              >
                About Us
              </a>
              <a
                href="/#book-now"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('book-now');
                }}
                className="hover:text-[#F4F7F4] transition-colors whitespace-nowrap"
              >
                Book Now
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('privacy');
                }}
                className="hover:text-[#F4F7F4] transition-colors whitespace-nowrap"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-and-conditions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('terms');
                }}
                className="hover:text-[#F4F7F4] transition-colors whitespace-nowrap"
              >
                Terms &amp; Conditions
              </a>
            </nav>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#B5FF35]/40 bg-[#0E1510] px-5 py-2.5 text-sm font-semibold text-[#B5FF35] whitespace-nowrap shrink-0 transition-colors hover:bg-[#B5FF35] hover:text-[#080D09] focus-visible:outline-2 focus-visible:outline-[#B5FF35]"
            >
              <span>Instagram DM · @noble_ductcleaning</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9BA89E]">
          <span>© {new Date().getFullYear()} Noble Air Duct Cleaning. All rights reserved.</span>
          <a
            href="/noble-logo-transparent.svg"
            download="noble-air-duct-cleaning-logo-transparent.svg"
            className="text-[#9BA89E] underline underline-offset-4 transition-colors hover:text-[#B5FF35]"
          >
            Download Transparent Brand Logo (SVG)
          </a>
        </div>
      </div>
    </footer>
  );
};
