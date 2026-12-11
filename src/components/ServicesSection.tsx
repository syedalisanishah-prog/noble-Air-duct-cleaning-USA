import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck, Wind } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/noble_ductcleaning/';

type ServiceFilter = 'all' | 'residential' | 'commercial';

interface ServiceItem {
  id: string;
  number: string;
  category: 'residential' | 'commercial';
  categoryLabel: string;
  title: string;
  summary: string;
  deliverables: string[];
  image?: string;
  imageAlt?: string;
  spanWide?: boolean;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'full-duct-extraction',
    number: '01.',
    category: 'residential',
    categoryLabel: 'Residential · Full HVAC Network',
    title: 'Supply & Return Trunk Extraction',
    summary:
      'Every supply register, cold-air return drop, and main trunk line is agitated with soft-bristle rotary whips while locked under high-CFM HEPA negative pressure so dislodged dust never enters your living rooms.',
    deliverables: [
      'Negative-air HEPA vacuum containment',
      'Supply & return branch line rotary brushing',
      'Blower wheel & main plenum detailing',
    ],
    image: '/src/assets/images/service_duct_precision_1797002152385.jpg',
    imageAlt: 'Inside view of spotless brushed steel HVAC ductwork with rotary brush and HEPA vacuum nozzle',
    spanWide: true,
  },
  {
    id: 'dryer-vent-clearing',
    number: '02.',
    category: 'residential',
    categoryLabel: 'Residential · Fire & Flow Safety',
    title: 'High-Velocity Dryer Vent Clearing',
    summary:
      'Compressed lint trapped inside concealed wall and roof exhaust runs restricts drying efficiency and elevates thermal fire risk. We clear the full termination path from dryer collar to exterior hood.',
    deliverables: [
      'Full-run rotary lint & debris extraction',
      'Exterior damper & bird-guard inspection',
      'Before-and-after exhaust airflow verification',
    ],
    image: '/src/assets/images/service_dryer_vent_1797002151777.jpg',
    imageAlt: 'Modern dark luxury laundry room with stainless steel dryer exhaust ducting',
  },
  {
    id: 'commercial-plenum',
    number: '03.',
    category: 'commercial',
    categoryLabel: 'Commercial · Multi-Zone Facilities',
    title: 'Commercial Linear Diffuser & Plenum Care',
    summary:
      'Scheduled off-hours service for executive suites, medical offices, retail spaces, and hospitality venues requiring dust-free indoor air and documented duct hygiene.',
    deliverables: [
      'Linear slot diffuser & VAV box cleaning',
      'Main rooftop unit trunk & return shafts',
      'After-hours scheduling with zero downtime',
    ],
    image: '/src/assets/images/commercial_clean_air_1797002152636.jpg',
    imageAlt: 'Modern commercial office suite with clean architectural ceiling HVAC linear diffusers',
  },
  {
    id: 'sanitization-coil',
    number: '04.',
    category: 'commercial',
    categoryLabel: 'Residential & Commercial · Air Hygiene',
    title: 'Coil Restoration & Botanical Mist',
    summary:
      'Targeted evaporator coil de-fouling paired with hospital-grade, EPA-registered botanical misting neutralizes stubborn musty odors, pet dander, and microbial buildup inside damp air-handling housings.',
    deliverables: [
      'Non-corrosive evaporator coil fin detailing',
      'Drain pan & condensate line flush',
      'Residue-free botanical odor neutralization',
    ],
    spanWide: true,
  },
];

const FILTERS: { key: ServiceFilter; label: string }[] = [
  { key: 'all', label: 'All Capabilities' },
  { key: 'residential', label: 'Residential' },
  { key: 'commercial', label: 'Commercial' },
];

export const ServicesSection: React.FC = () => {
  const [filter, setFilter] = useState<ServiceFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleServices = SERVICES.filter((item) => {
    if (filter === 'all') return true;
    if (item.id === 'sanitization-coil') return true;
    return item.category === filter;
  });

  return (
    <section id="services" className="border-b border-white/[0.08] bg-[#080D09] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#B5FF35]">Core Capabilities</p>
            <h2
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F7F4]"
              style={{ textWrap: 'balance' }}
            >
              Engineered cleaning protocols for every duct architecture.
            </h2>
          </div>

          {/* Interactive Segmented Filter */}
          <div
            role="tablist"
            aria-label="Filter services by property type"
            className="inline-flex items-center gap-1 self-start rounded-lg border border-white/10 bg-[#0E1510] p-1"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B5FF35] ${
                    active
                      ? 'bg-[#B5FF35] text-[#080D09] font-semibold'
                      : 'text-[#9BA89E] hover:text-[#F4F7F4]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => {
            const hasImage = Boolean(service.image) && !failedImages[service.id];
            const isWide = service.spanWide && filter === 'all';

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0E1510] transition-colors duration-200 hover:border-[#B5FF35]/35 ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                {service.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#131C15]">
                    {hasImage ? (
                      <img
                        src={service.image}
                        alt={service.imageAlt ?? service.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#131C15] to-[#080D09] p-6 text-center">
                        <Wind className="h-8 w-8 text-[#B5FF35]" aria-hidden="true" />
                        <span className="text-sm font-medium text-[#F4F7F4]">{service.title}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#9BA89E]">
                      <span className="font-[family-name:var(--font-mono)] font-medium text-[#B5FF35]">
                        {service.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.categoryLabel}</span>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-semibold text-[#F4F7F4]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#9BA89E]">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-sm text-[#F4F7F4]/90">
                      {service.deliverables.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <ShieldCheck
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#B5FF35]"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B5FF35] transition-colors hover:text-[#d6ff8a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5FF35] rounded-sm"
                    >
                      <span>Request scope on Instagram</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
