import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Copy, Loader2 } from 'lucide-react';
import { SERVICE_PACKAGES } from '../data/services';

const INSTAGRAM_URL = 'https://www.instagram.com/noble_ductcleaning/';

interface BookingSectionProps {
  selectedService: string;
  onSelectService: (serviceOptionLabel: string) => void;
}

interface SubmissionOutcome {
  kind: 'emailed' | 'not_configured' | 'error';
  referenceId?: string;
  message: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedService,
  onSelectService,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [service, setService] = useState(selectedService || SERVICE_PACKAGES[0].optionLabel);
  const [preferredDate, setPreferredDate] = useState('');
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmissionOutcome | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const todayIso = new Date().toISOString().split('T')[0];

  const formatBookingSummary = () =>
    [
      'Booking Request — Noble Air Duct Cleaning',
      `Service: ${service}`,
      `Property Type: ${propertyType}`,
      `Preferred Date: ${preferredDate || 'Flexible'}`,
      `ZIP Code: ${zipCode}`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      message.trim() ? `Notes: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formatBookingSummary());
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2600);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOutcome(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          zipCode,
          service,
          preferredDate,
          propertyType,
          message,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        emailed?: boolean;
        configured?: boolean;
        referenceId?: string;
        message?: string;
      };

      if (response.ok && data.emailed) {
        setOutcome({
          kind: 'emailed',
          referenceId: data.referenceId,
          message:
            data.message ||
            'Your booking request has been received and emailed to our team.',
        });
        setFullName('');
        setEmail('');
        setPhone('');
        setZipCode('');
        setPreferredDate('');
        setMessage('');
      } else if (data.configured === false) {
        setOutcome({
          kind: 'not_configured',
          referenceId: data.referenceId,
          message:
            data.message ||
            'Email delivery is not configured on the server yet. Your request was not emailed—please send it via Instagram DM.',
        });
      } else {
        setOutcome({
          kind: 'error',
          referenceId: data.referenceId,
          message:
            data.message ||
            'We could not submit your booking request right now. Please verify your details or message us on Instagram.',
        });
      }
    } catch {
      setOutcome({
        kind: 'error',
        message:
          'Unable to reach the booking server. Please check your connection or message us directly on Instagram DM.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="book-now" className="border-b border-white/[0.08] bg-[#080D09] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Booking Form */}
          <div className="lg:col-span-8 rounded-xl border border-white/[0.08] bg-[#0E1510] p-6 sm:p-10">
            <p className="text-sm font-medium text-[#B5FF35]">Book Now</p>
            <h2
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-semibold tracking-tight text-[#F4F7F4]"
              style={{ textWrap: 'balance' }}
            >
              Schedule your service appointment.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#9BA89E]">
              Complete the form below to submit your booking request directly to our team.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="booking-full-name" className="block text-xs font-medium text-[#F4F7F4]">
                    Full Name <span className="text-[#B5FF35]">*</span>
                  </label>
                  <input
                    id="booking-full-name"
                    name="fullName"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jordan Taylor"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#080D09] px-4 py-3 text-sm text-[#F4F7F4] placeholder:text-[#9BA89E]/50 focus:border-[#B5FF35] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="booking-email" className="block text-xs font-medium text-[#F4F7F4]">
                    Customer Email <span className="text-[#B5FF35]">*</span>
                  </label>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#080D09] px-4 py-3 text-sm text-[#F4F7F4] placeholder:text-[#9BA89E]/50 focus:border-[#B5FF35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="booking-phone" className="block text-xs font-medium text-[#F4F7F4]">
                    Phone Number <span className="text-[#9BA89E]">(Optional)</span>
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 234-5678"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#080D09] px-4 py-3 text-sm text-[#F4F7F4] placeholder:text-[#9BA89E]/50 focus:border-[#B5FF35] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="booking-zip" className="block text-xs font-medium text-[#F4F7F4]">
                    ZIP Code <span className="text-[#B5FF35]">*</span>
                  </label>
                  <input
                    id="booking-zip"
                    name="zipCode"
                    type="text"
                    required
                    minLength={3}
                    maxLength={12}
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="10001"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#080D09] px-4 py-3 text-sm text-[#F4F7F4] placeholder:text-[#9BA89E]/50 focus:border-[#B5FF35] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="booking-service" className="block text-xs font-medium text-[#F4F7F4]">
                    Service Selection <span className="text-[#B5FF35]">*</span>
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    required
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      onSelectService(e.target.value);
                    }}
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#080D09] px-4 py-3 text-sm text-[#F4F7F4] focus:border-[#B5FF35] focus:outline-none"
                  >
                    {SERVICE_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.optionLabel}>
                        {pkg.optionLabel}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="booking-date" className="block text-xs font-medium text-[#F4F7F4]">
                    Preferred Date <span className="text-[#B5FF35]">*</span>
                  </label>
                  <input
                    id="booking-date"
                    name="preferredDate"
                    type="date"
                    required
                    min={todayIso}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#080D09] px-4 py-3 text-sm text-[#F4F7F4] focus:border-[#B5FF35] focus:outline-none [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Property Type */}
              <div>
                <span className="block text-xs font-medium text-[#F4F7F4]">
                  Property Type <span className="text-[#B5FF35]">*</span>
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-3 max-w-sm">
                  {(['Residential', 'Commercial'] as const).map((type) => {
                    const active = propertyType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPropertyType(type)}
                        aria-pressed={active}
                        className={`min-h-[44px] rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#B5FF35] ${
                          active
                            ? 'border-[#B5FF35] bg-[#B5FF35] text-[#080D09] font-semibold'
                            : 'border-white/15 bg-[#080D09] text-[#9BA89E] hover:border-white/30 hover:text-[#F4F7F4]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Additional Message */}
              <div>
                <label htmlFor="booking-message" className="block text-xs font-medium text-[#F4F7F4]">
                  Additional Message <span className="text-[#9BA89E]">(Optional)</span>
                </label>
                <textarea
                  id="booking-message"
                  name="message"
                  rows={4}
                  maxLength={1500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share approximate square footage, number of HVAC zones, vent access notes, or preferred time window."
                  className="mt-2 w-full rounded-lg border border-white/15 bg-[#080D09] px-4 py-3 text-sm text-[#F4F7F4] placeholder:text-[#9BA89E]/50 focus:border-[#B5FF35] focus:outline-none"
                />
              </div>

              {/* Honest Submission Outcome Banner */}
              {outcome && (
                <div
                  role="status"
                  className={`rounded-xl border p-4 sm:p-5 text-sm ${
                    outcome.kind === 'emailed'
                      ? 'border-[#B5FF35]/50 bg-[#131C15] text-[#F4F7F4]'
                      : outcome.kind === 'not_configured'
                        ? 'border-amber-400/40 bg-[#18150D] text-[#F4F7F4]'
                        : 'border-red-400/40 bg-[#1A0F10] text-[#F4F7F4]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {outcome.kind === 'emailed' ? (
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#B5FF35]"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          outcome.kind === 'not_configured' ? 'text-amber-300' : 'text-red-300'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-2">
                      <p className="font-medium leading-relaxed">{outcome.message}</p>
                      {outcome.referenceId && (
                        <p className="font-[family-name:var(--font-mono)] text-xs text-[#9BA89E] tabular-nums">
                          Reference ID: {outcome.referenceId}
                        </p>
                      )}
                      {outcome.kind !== 'emailed' && (
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={handleCopySummary}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#B5FF35] px-4 py-2 text-xs font-semibold text-[#080D09] hover:bg-[#c6ff60]"
                          >
                            <span>Copy Details &amp; DM on Instagram</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={handleCopySummary}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#080D09] px-3.5 py-2 text-xs font-medium text-[#F4F7F4] hover:border-[#B5FF35]/50"
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copiedSummary ? 'Copied' : 'Copy Details'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#B5FF35] px-7 py-3 text-sm font-semibold text-[#080D09] whitespace-nowrap transition-transform duration-150 hover:bg-[#c6ff60] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF35]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>SENDING REQUEST...</span>
                    </>
                  ) : (
                    <span>SUBMIT BOOKING REQUEST</span>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Instagram DM Concierge */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-[#B5FF35]/25 bg-[#0E1510] p-6 sm:p-8">
              <p className="text-xs font-medium text-[#B5FF35]">Fastest Direct Response</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F4F7F4]">
                Prefer Instagram DM?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9BA89E]">
                Send photos of your vents, furnace label, dryer termination, or fireplace directly
                to our Instagram inbox for fast scheduling and custom multi-system estimates.
              </p>

              <div className="mt-6">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#B5FF35] px-5 py-3 text-sm font-semibold text-[#080D09] whitespace-nowrap transition-transform duration-150 hover:bg-[#c6ff60] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5FF35]"
                >
                  <span>DM @noble_ductcleaning</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#0E1510] p-6 sm:p-7">
              <h4 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F4F7F4]">
                Base Service Rates
              </h4>
              <dl className="mt-4 space-y-3 text-sm">
                {SERVICE_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[#9BA89E]">{pkg.name}</dt>
                    <dd className="font-[family-name:var(--font-mono)] font-semibold text-[#B5FF35] tabular-nums">
                      {pkg.priceFormatted}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
