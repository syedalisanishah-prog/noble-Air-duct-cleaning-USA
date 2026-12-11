import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/noble_ductcleaning/';

const ABOUT_PILLARS = [
  {
    number: '01.',
    title: 'HEPA-Contained Extraction',
    detail:
      'Every job runs under continuous negative air pressure so dislodged dust, lint, and soot flow directly into sealed collectors instead of settling on your furniture.',
  },
  {
    number: '02.',
    title: 'Respect for Your Interior',
    detail:
      'Technicians wear protective shoe covers, lay heavy-duty floor runners, and leave registers, utility closets, and fireplace hearths spotless upon completion.',
  },
  {
    number: '03.',
    title: 'Straightforward Pricing',
    detail:
      'Clear base rates for standard homes and transparent written adjustments before any extra-zone or complex commercial work starts.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="border-b border-white/[0.08] bg-[#080D09] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#B5FF35]">About Noble Air Duct Cleaning</p>
            <h2
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F7F4]"
              style={{ textWrap: 'balance' }}
            >
              Built around disciplined airflow care and clean workmanship.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9BA89E]">
              Noble Air Duct Cleaning serves homeowners, property managers, and commercial spaces
              with methodical duct, dryer vent, chimney, and HVAC interior cleaning. We combine
              high-CFM negative-air equipment with direct, transparent communication from initial
              booking request to final airflow check.
            </p>

            <div className="mt-7">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#B5FF35]/40 bg-[#0E1510] px-5 py-2.5 text-sm font-semibold text-[#B5FF35] whitespace-nowrap transition-colors hover:bg-[#B5FF35] hover:text-[#080D09] focus-visible:outline-2 focus-visible:outline-[#B5FF35]"
              >
                <span>Connect via Instagram DM</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-xl border border-white/[0.08] bg-[#0E1510] p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="font-[family-name:var(--font-mono)] text-sm font-semibold text-[#B5FF35]">
                    {pillar.number}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold text-[#F4F7F4]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9BA89E]">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
