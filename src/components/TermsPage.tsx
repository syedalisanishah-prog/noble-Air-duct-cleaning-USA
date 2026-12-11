import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/noble_ductcleaning/';

interface TermsPageProps {
  onNavigateHome: () => void;
  onNavigatePrivacy: () => void;
}

const TERMS_SECTIONS = [
  {
    number: '01.',
    title: 'Service Booking Requests',
    body: 'Submitting a booking form on this website initiates a service scheduling request and does not create a confirmed appointment. Appointments become confirmed only after Noble Air Duct Cleaning reviews your property details and confirms an available arrival window with you.',
  },
  {
    number: '02.',
    title: 'Pricing & Additional Charges',
    body: 'Published starting rates ($249 Air Duct Cleaning, $199 Dryer Vent Cleaning, $249 Chimney Cleaning, and $299 HVAC Cleaning) apply to standard single-system residential layouts. Multi-zone HVAC setups, commercial properties, extended duct runs, heavy buildup, specialty chimney access, or add-on treatments may require adjusted pricing, which will always be explained and approved by you before work begins.',
  },
  {
    number: '03.',
    title: 'Appointment Scheduling & Cancellations',
    body: 'Arrival windows are scheduled to allow thorough inspection and setup. If you need to reschedule or cancel a confirmed appointment, please notify our team in advance via your confirmation thread or Instagram DM so we can adjust technician routing accordingly.',
  },
  {
    number: '04.',
    title: 'Service Availability',
    body: 'All services are subject to ZIP code service-area coverage, technician schedule availability, and safe working conditions (including dry roof/exterior conditions when exterior dryer termination or chimney cap access is required).',
  },
  {
    number: '05.',
    title: 'Customer Responsibilities',
    body: 'Before technician arrival, customers are responsible for providing clear, safe access to supply and return vents, furnace/air-handler closets, laundry dryer connections, or fireplace hearths, securing pets away from active equipment, and informing technicians of any known pre-existing system damage or fragile components.',
  },
  {
    number: '06.',
    title: 'Payment Terms',
    body: 'Payment for completed work is due upon completion of the agreed service scope unless separate invoicing terms have been arranged in writing in advance for commercial clients. Accepted payment methods are confirmed prior to service dispatch.',
  },
  {
    number: '07.',
    title: 'Limitation of Liability',
    body: 'Noble Air Duct Cleaning exercises care when working around interiors, vents, appliances, and masonry. To the fullest extent permitted by applicable law, Noble Air Duct Cleaning is not liable for pre-existing mechanical failures, deteriorated or improperly installed ductwork, aging brittle flex lines, compromised chimney liners, or indirect or consequential damages, and total liability for any claim related to a service visit is limited to the fee paid for that service.',
  },
];

export const TermsPage: React.FC<TermsPageProps> = ({
  onNavigateHome,
  onNavigatePrivacy,
}) => {
  return (
    <section className="min-h-[75vh] border-b border-white/[0.08] bg-[#080D09] py-14 sm:py-20">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#0E1510] px-4 py-2 text-sm font-medium text-[#F4F7F4] transition-colors hover:border-[#B5FF35]/50 hover:text-[#B5FF35] focus-visible:outline-2 focus-visible:outline-[#B5FF35]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={onNavigatePrivacy}
            className="text-sm font-medium text-[#9BA89E] underline underline-offset-4 transition-colors hover:text-[#B5FF35]"
          >
            View Privacy Policy
          </button>
        </div>

        <header className="mt-10 border-b border-white/[0.08] pb-8">
          <p className="text-sm font-medium text-[#B5FF35]">Service Agreement</p>
          <h1
            className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-semibold tracking-tight text-[#F4F7F4]"
            style={{ textWrap: 'balance' }}
          >
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9BA89E]">
            These Terms &amp; Conditions outline how booking requests, pricing, scheduling,
            customer responsibilities, and service terms apply to Noble Air Duct Cleaning. Effective
            date: 2026.
          </p>
        </header>

        <div className="mt-8 space-y-5">
          {TERMS_SECTIONS.map((section) => (
            <article
              key={section.number}
              className="rounded-xl border border-white/[0.08] bg-[#0E1510] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="font-[family-name:var(--font-mono)] text-sm font-semibold text-[#B5FF35]">
                  {section.number}
                </span>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#F4F7F4]">
                  {section.title}
                </h2>
              </div>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#9BA89E]">
                {section.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#B5FF35]/25 bg-[#0E1510] p-6 sm:p-8">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F4F7F4]">
              Questions About Our Service Terms?
            </h3>
            <p className="mt-1 text-sm text-[#9BA89E]">
              Message us directly on Instagram prior to booking for any scope clarifications.
            </p>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#B5FF35] px-5 py-2.5 text-sm font-semibold text-[#080D09] whitespace-nowrap transition-transform duration-150 hover:bg-[#c6ff60]"
          >
            <span>DM @noble_ductcleaning</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
