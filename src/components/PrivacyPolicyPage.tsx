import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/noble_ductcleaning/';

interface PrivacyPolicyPageProps {
  onNavigateHome: () => void;
  onNavigateTerms: () => void;
}

const PRIVACY_SECTIONS = [
  {
    number: '01.',
    title: 'Information We Collect',
    body: 'When you submit a service booking request through our website, we collect the details you voluntarily provide in the form: your full name, email address, optional phone number, ZIP code, selected service package, preferred service date, property type (Residential or Commercial), and any additional notes you include.',
  },
  {
    number: '02.',
    title: 'How Booking Information Is Used',
    body: 'We use your submitted booking information strictly to review your service request, verify service availability in your ZIP code, prepare an accurate scope estimate, coordinate appointment scheduling, and communicate with you regarding your requested cleaning.',
  },
  {
    number: '03.',
    title: 'How Customer Information Is Protected',
    body: 'Booking requests are transmitted over encrypted HTTPS connections and processed through validated server-side routes before being delivered to our designated receiving inbox. Access to customer booking inquiries is restricted to authorized team members handling scheduling and customer care.',
  },
  {
    number: '04.',
    title: 'Sharing With Service Providers',
    body: 'We do not sell, rent, or trade your personal information to advertisers or third-party marketing lists. Your booking details are processed only by essential technical infrastructure and email delivery providers strictly necessary to transmit and manage your request.',
  },
  {
    number: '05.',
    title: 'Requesting Access, Correction, or Deletion',
    body: 'You may request access to the personal information associated with a booking inquiry, ask us to update inaccurate details, or request deletion of your booking record at any time. Upon verifying your request, we will remove or update your record unless retention is required for completed transaction records or legal compliance.',
  },
  {
    number: '06.',
    title: 'Contact Method for Privacy Questions',
    body: 'If you have questions about this Privacy Policy or would like to submit an access or deletion request, please send a direct message to our official Instagram account (@noble_ductcleaning).',
  },
];

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onNavigateHome,
  onNavigateTerms,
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
            onClick={onNavigateTerms}
            className="text-sm font-medium text-[#9BA89E] underline underline-offset-4 transition-colors hover:text-[#B5FF35]"
          >
            View Terms &amp; Conditions
          </button>
        </div>

        <header className="mt-10 border-b border-white/[0.08] pb-8">
          <p className="text-sm font-medium text-[#B5FF35]">Legal &amp; Privacy</p>
          <h1
            className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-semibold tracking-tight text-[#F4F7F4]"
            style={{ textWrap: 'balance' }}
          >
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9BA89E]">
            This Privacy Policy explains how Noble Air Duct Cleaning collects, uses, protects, and
            handles customer booking information submitted through this website. Effective date:
            2026.
          </p>
        </header>

        <div className="mt-8 space-y-5">
          {PRIVACY_SECTIONS.map((section) => (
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
              Privacy Inquiries
            </h3>
            <p className="mt-1 text-sm text-[#9BA89E]">
              Reach our team directly via Instagram DM for any privacy or data requests.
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
