import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICE_PACKAGES } from '../data/services';

interface PricingSectionProps {
  onBookService: (serviceOptionLabel: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onBookService }) => {
  return (
    <section id="pricing" className="border-b border-white/[0.08] bg-[#080D09] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#B5FF35]">Transparent Service Pricing</p>
            <h2
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F7F4]"
              style={{ textWrap: 'balance' }}
            >
              Upfront starting rates with zero surprise add-ons.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#9BA89E]">
            Standard single-system pricing is shown below. Oversized properties, multi-zone setups,
            or custom commercial scopes are always confirmed prior to service.
          </p>
        </div>

        {/* Four Separate Service Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {SERVICE_PACKAGES.map((pkg, index) => (
            <article
              key={pkg.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#0E1510] p-6 sm:p-7 transition-colors duration-200 hover:border-[#B5FF35]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#9BA89E]">
                  <span className="font-[family-name:var(--font-mono)] text-[#B5FF35]">
                    0{index + 1}.
                  </span>
                  <span>Starting Rate</span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F4F7F4]">
                  {pkg.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-3xl sm:text-4xl font-semibold text-[#B5FF35] tabular-nums">
                    {pkg.priceFormatted}
                  </span>
                  <span className="text-xs text-[#9BA89E]">standard scope</span>
                </div>

                <p className="mt-2 text-xs font-medium text-[#F4F7F4]/80">{pkg.tagline}</p>

                <p className="mt-4 text-sm leading-relaxed text-[#9BA89E]">{pkg.description}</p>

                <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs sm:text-sm text-[#F4F7F4]/90">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B5FF35]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <button
                  type="button"
                  onClick={() => onBookService(pkg.optionLabel)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#B5FF35] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#080D09] whitespace-nowrap transition-transform duration-150 hover:bg-[#c6ff60] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF35]"
                >
                  <span>BOOK THIS SERVICE</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
