import React, { useState } from 'react';
import { ArrowUpRight, Wind } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/noble_ductcleaning/';

const PERFORMANCE_METRICS = [
  {
    value: '99.97%',
    label: 'HEPA Particulate Capture',
    detail: 'Medical-grade filtration down to 0.3 microns',
  },
  {
    value: '5,000+ CFM',
    label: 'Negative-Air Draw',
    detail: 'Sealed vacuum containment during rotary agitation',
  },
  {
    value: '4 Services',
    label: 'Transparent Base Rates',
    detail: 'Air Duct, Dryer Vent, Chimney & HVAC Care',
  },
  {
    value: 'Direct DM',
    label: 'Instagram Concierge',
    detail: 'Fast scope confirmation via @noble_ductcleaning',
  },
];

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="border-b border-white/[0.08] bg-[#080D09]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Two-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Primary CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#B5FF35] tracking-wide">
                Residential &amp; Commercial Air Care
              </p>

              <h1
                className="mt-4 font-[family-name:var(--font-display)] font-semibold tracking-tight text-[#F4F7F4] leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.1vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                Pure indoor airflow engineered for modern spaces.
              </h1>

              <p className="mt-5 max-w-[54ch] text-base sm:text-[17px] leading-[1.65] text-[#9BA89E]">
                Noble Air Duct Cleaning clears embedded dust, lint, soot, and allergens across your
                air ducts, dryer vents, chimneys, and HVAC systems with sealed negative-air
                extraction.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#book-now"
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#B5FF35] px-6 py-3 text-sm font-semibold text-[#080D09] whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#c6ff60] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF35]"
              >
                Book Now
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#0E1510] px-5 py-3 text-sm font-medium text-[#F4F7F4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#B5FF35]/50 hover:text-[#B5FF35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF35]"
              >
                <span>DM @noble_ductcleaning</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 Architectural Visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-xl border border-[#B5FF35]/20 bg-[#0E1510] min-h-[260px] sm:min-h-[340px] lg:min-h-[420px]">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_luxury_hvac_air_1797002150755.jpg"
                  alt="Modern dark architectural living room with linear ceiling HVAC air diffusers circulating crisp clean indoor air"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0E1510] via-[#131C15] to-[#080D09] p-8 text-center">
                  <Wind className="h-10 w-10 text-[#B5FF35]" aria-hidden="true" />
                  <p className="font-[family-name:var(--font-display)] text-lg font-medium text-[#F4F7F4]">
                    Noble Precision Airflow Architecture
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D09]/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 text-xs text-[#F4F7F4]/90">
                <span className="font-medium">HEPA Negative-Air Extraction</span>
                <span className="text-[#9BA89E]">Residential &amp; Commercial</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Performance Strip Below Hero Split */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/[0.08] pt-8">
          {PERFORMANCE_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/[0.07] bg-[#0E1510] px-5 py-4"
            >
              <div className="font-[family-name:var(--font-mono)] text-xl sm:text-2xl font-semibold text-[#B5FF35] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#F4F7F4]">{metric.label}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#9BA89E]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
