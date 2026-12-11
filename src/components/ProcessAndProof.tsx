import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ProcessStage {
  step: string;
  title: string;
  headline: string;
  description: string;
  specLabel: string;
  specValue: string;
  duration: string;
}

const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Camera Inspection',
    headline: 'Diagnostic fiber-optic line survey before a tool touches your registers.',
    description:
      'We inspect key supply trunks, return drops, and blower assemblies to document dust depth, construction debris, and airflow restrictions so you see the exact condition of your system.',
    specLabel: 'Inspection Output',
    specValue: 'Live Before & After Video Log',
    duration: '15–20 min',
  },
  {
    step: '02',
    title: 'Negative-Air Seal',
    headline: 'Commercial HEPA collector pressurizes your entire trunk network.',
    description:
      'All registers are zoned and sealed while a high-CFM HEPA vacuum manifold connects directly to the main plenum—creating continuous inward suction so contaminants are trapped outside your rooms.',
    specLabel: 'Filtration Rating',
    specValue: '99.97% @ 0.3 Microns',
    duration: '20 min setup',
  },
  {
    step: '03',
    title: 'Rotary Whip Agitation',
    headline: 'Reverse-air nozzles and soft rotary brushes scour every corner.',
    description:
      'Non-marring pneumatic whips and rotary bristles travel the full run of sheet-metal and flex ducts, dislodging compacted lint and fine dust directly into the negative-air stream.',
    specLabel: 'Airflow Velocity',
    specValue: '5,000+ CFM Draw',
    duration: '60–120 min',
  },
  {
    step: '04',
    title: 'Post-Clean Verification',
    headline: 'Register detailing, balance check, and clean-duct sign-off.',
    description:
      'Every grille is washed and reinstalled, furnace compartments are wiped spotless, and static pressure / register airflow is confirmed across every room before we pack out.',
    specLabel: 'Completion Check',
    specValue: 'Multi-Zone Static Balance',
    duration: '20 min closeout',
  },
];

const CASE_RESULTS = [
  {
    property: 'Custom Residence · 4,200 sq ft',
    metric: '+38%',
    metricLabel: 'Measured Supply Register Airflow',
    outcome:
      'Post-renovation drywall dust and fiberglass lint cleared across 22 supply runs and two main return drops without leaving a trace on hardwood floors.',
    client: 'Daniel & Maya K.',
    role: 'Homeowners · Full HVAC & Dryer Vent Restoration',
  },
  {
    property: 'Multi-Suite Medical & Wellness Office',
    metric: '14.2 lbs',
    metricLabel: 'Particulate Debris Extracted',
    outcome:
      'Completed overnight across three rooftop air handlers and 34 linear ceiling diffusers, eliminating stale return odors before Monday clinic hours.',
    client: 'Dr. Hannah Morales',
    role: 'Practice Director · Commercial Plenum Service',
  },
  {
    property: 'Three-Story Townhome · Roof Exhaust',
    metric: '-42 min',
    metricLabel: 'Dryer Cycle Time Reduction',
    outcome:
      'Cleared a 28-foot vertical dryer shaft that had packed lint near the roof termination damper, restoring full exhaust velocity on the first run.',
    client: 'Trevor Lindqvist',
    role: 'Property Manager · Dryer Vent & Coil Detail',
  },
];

export const ProcessAndProof: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const current = PROCESS_STAGES[activeStageIndex];

  return (
    <>
      {/* 4-Stage Interactive Process */}
      <section id="process" className="border-b border-white/[0.08] bg-[#080D09] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#B5FF35]">How It Works</p>
            <h2
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F7F4]"
              style={{ textWrap: 'balance' }}
            >
              Four disciplined stages. Zero mess left behind.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Stage Selector */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {PROCESS_STAGES.map((stage, idx) => {
                const isSelected = idx === activeStageIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStageIndex(idx)}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B5FF35] ${
                      isSelected
                        ? 'border-[#B5FF35]/60 bg-[#131C15] text-[#F4F7F4]'
                        : 'border-white/[0.08] bg-[#0E1510] text-[#9BA89E] hover:border-white/20 hover:text-[#F4F7F4]'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`font-[family-name:var(--font-mono)] text-sm font-semibold tabular-nums ${
                          isSelected ? 'text-[#B5FF35]' : 'text-[#9BA89E]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-medium truncate">
                        {stage.title}
                      </span>
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[#9BA89E] shrink-0 tabular-nums">
                      {stage.duration}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Stage Detail Surface */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0E1510] p-6 sm:p-10">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#9BA89E]">
                  <span className="font-[family-name:var(--font-mono)] font-semibold text-[#B5FF35]">
                    Stage {current.step}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{current.title}</span>
                </div>

                <h3
                  className="mt-4 font-[family-name:var(--font-display)] text-xl sm:text-3xl font-semibold text-[#F4F7F4] leading-snug"
                  style={{ textWrap: 'balance' }}
                >
                  {current.headline}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9BA89E]">
                  {current.description}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/[0.08] pt-6">
                <div>
                  <div className="text-xs text-[#9BA89E]">{current.specLabel}</div>
                  <div className="mt-1 font-[family-name:var(--font-mono)] text-base sm:text-lg font-semibold text-[#B5FF35] tabular-nums">
                    {current.specValue}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#9BA89E]">Typical Stage Window</div>
                  <div className="mt-1 font-[family-name:var(--font-mono)] text-base sm:text-lg font-semibold text-[#F4F7F4] tabular-nums">
                    {current.duration}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Outcomes / Case Proof */}
      <section id="results" className="border-b border-white/[0.08] bg-[#080D09] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#B5FF35]">Verified Outcomes</p>
              <h2
                className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F7F4]"
                style={{ textWrap: 'balance' }}
              >
                Measurable airflow gains across residential and commercial systems.
              </h2>
            </div>

            <a
              href="https://www.instagram.com/noble_ductcleaning/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B5FF35] whitespace-nowrap shrink-0 hover:text-[#d6ff8a]"
            >
              <span>See recent work on Instagram</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CASE_RESULTS.map((item) => (
              <article
                key={item.client}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0E1510] p-6 sm:p-7"
              >
                <div>
                  <p className="text-xs text-[#9BA89E]">{item.property}</p>

                  <div className="mt-4 font-[family-name:var(--font-mono)] text-3xl sm:text-4xl font-semibold text-[#B5FF35] tabular-nums">
                    {item.metric}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#F4F7F4]">
                    {item.metricLabel}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#9BA89E]">{item.outcome}</p>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <div className="text-sm font-semibold text-[#F4F7F4]">{item.client}</div>
                  <div className="mt-0.5 text-xs text-[#9BA89E]">{item.role}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
