import { useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  KeyRound,
  Lock,
  ShieldAlert,
  Video,
} from 'lucide-react';
import {
  SAMPLE_SHIFT_VIDEOS,
  SERVICE_OPTIONS,
  formatINR,
} from '../data/aanganData';
import { EditionType, PageRoute, ServiceType } from '../types/aangan';

interface ComparisonPageProps {
  termsAccepted: boolean;
  onToggleTerms: (accepted: boolean) => void;
  onNavigate: (page: PageRoute, focusClause?: number) => void;
  onSelectBookingPreset: (preset: {
    service?: ServiceType;
    edition?: EditionType;
  }) => void;
}

export function ComparisonPage({
  termsAccepted,
  onToggleTerms,
  onNavigate,
  onSelectBookingPreset,
}: ComparisonPageProps) {
  const [selectedService, setSelectedService] =
    useState<ServiceType>('Cooking + Cleaning');
  const [selectedVideoId, setSelectedVideoId] = useState<string>(
    SAMPLE_SHIFT_VIDEOS[0].id
  );

  const activeSampleVideo =
    SAMPLE_SHIFT_VIDEOS.find((v) => v.id === selectedVideoId) ||
    SAMPLE_SHIFT_VIDEOS[0];

  const activeServiceObj =
    SERVICE_OPTIONS.find((s) => s.id === selectedService) || SERVICE_OPTIONS[0];

  const handleSelectEdition = (edition: EditionType) => {
    if (!termsAccepted) return;
    onSelectBookingPreset({
      service: selectedService,
      edition,
    });
    onNavigate('booking');
  };

  const featureRows = [
    {
      title: 'Attached Shift Body-Camera',
      subtitle:
        'Chest-mounted security camera worn by the worker during home visits',
      classical: 'Not included',
      premium: 'Included (1080p HD)',
      premiumAccent: true,
    },
    {
      title: 'Live Stream & 7-Day Clip Archive',
      subtitle:
        'Watch live from office or another city, or review shift recordings',
      classical: 'Not included',
      premium: 'Encrypted Portal Access',
      premiumAccent: true,
    },
    {
      title: 'Police & Aadhaar Background Check',
      subtitle:
        'Local police clearance + two neighbourhood reference checks',
      classical: 'Included',
      premium: 'Included',
      premiumAccent: false,
    },
    {
      title: 'Backup Worker Guarantee',
      subtitle:
        'Automatic replacement when your regular worker takes leave',
      classical: 'Same-day',
      premium: 'Priority (within 2 hours)',
      premiumAccent: true,
    },
  ];

  return (
    <>
      {/* Page Header + Interactive Service Calculator */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-gutter-xl pt-8 md:pt-section pb-6 md:pb-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Classical vs. Premium Edition
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose">
              Compare standard verified service with our Premium body-camera
              edition. Switch services below to see exact monthly rates for
              Purba Medinipur, West Bengal (mainly Haldia &amp; Tamluk).
            </p>
          </div>

          <div className="w-full md:w-auto shrink-0">
            <div
              role="tablist"
              aria-label="Service type selector"
              className="grid grid-cols-3 md:inline-flex rounded-full bg-surface-container p-1 gap-1 w-full md:w-auto"
            >
              {SERVICE_OPTIONS.map((opt) => {
                const isSelected = selectedService === opt.id;
                return (
                  <button
                    key={opt.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setSelectedService(opt.id)}
                    className={`rounded-full px-2 sm:px-gutter-md min-h-[44px] py-2 transition-colors duration-state-change ease-state-change whitespace-nowrap text-center ${
                      isSelected
                        ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="font-label text-xs sm:text-label-lg truncate block">
                      {opt.comparisonTabLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Native Stacked Comparison Cards (< md) */}
      <section className="md:hidden max-w-7xl w-full mx-auto px-4 pb-10 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-surface-container-lowest border border-outline-variant p-4 flex flex-col gap-1">
            <span className="font-title text-title-md text-on-surface">
              Classical Edition
            </span>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              {formatINR(activeServiceObj.priceClassical)}
              <span className="font-body text-xs text-on-surface-variant">
                /mo
              </span>
            </span>
          </div>
          <div className="rounded-lg bg-surface-container-lowest border-2 border-secondary p-4 flex flex-col gap-1">
            <span className="font-title text-title-md text-secondary">
              Premium Edition
            </span>
            <span className="font-headline text-headline-md text-secondary tabular-nums">
              {formatINR(activeServiceObj.pricePremium)}
              <span className="font-body text-xs text-on-surface-variant">
                /mo
              </span>
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {featureRows.map((row) => (
            <div
              key={row.title}
              className="rounded-lg bg-surface-container-lowest border border-outline-variant/60 p-4 flex flex-col gap-3"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-title-md text-on-surface">
                  {row.title}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {row.subtitle}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2.5 border-t border-outline-variant/50">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[11px] text-on-surface-variant">
                    CLASSICAL
                  </span>
                  <span className="font-body text-body-sm text-on-surface">
                    {row.classical}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[11px] text-secondary">
                    PREMIUM
                  </span>
                  <span
                    className={`font-label text-label-sm ${
                      row.premiumAccent ? 'text-secondary' : 'text-on-surface'
                    }`}
                  >
                    {row.premium}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-3">
          <label className="flex items-start gap-3 cursor-pointer min-h-[44px]">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => onToggleTerms(e.target.checked)}
              className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary w-5 h-5 shrink-0"
            />
            <span className="font-body text-body-sm text-on-surface">
              Mandatory before choosing or buying: I have read and accept the{' '}
              <button
                type="button"
                onClick={() => onNavigate('terms')}
                className="font-semibold text-primary underline"
              >
                Terms &amp; Conditions
              </button>
              .
            </span>
          </label>

          <p className="font-body text-body-sm text-on-surface-variant">
            {termsAccepted
              ? '3-day paid trial included on both editions before monthly billing.'
              : 'Tick the Terms & Conditions checkbox above to unlock plan selection & purchase.'}
          </p>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              disabled={!termsAccepted}
              onClick={() => handleSelectEdition('Premium')}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-gutter-lg min-h-[48px] py-3 transition-colors ${
                termsAccepted
                  ? 'bg-primary text-on-primary hover:bg-primary-container'
                  : 'bg-surface-variant text-on-surface-variant opacity-60 cursor-not-allowed'
              }`}
            >
              {!termsAccepted && (
                <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span className="font-label text-label-lg">Select Premium</span>
            </button>

            <button
              type="button"
              disabled={!termsAccepted}
              onClick={() => handleSelectEdition('Classical')}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-full border px-gutter-lg min-h-[48px] py-3 transition-colors ${
                termsAccepted
                  ? 'bg-surface-container-lowest border-outline-variant text-on-surface hover:bg-surface-container'
                  : 'bg-surface-container border-outline-variant/60 text-on-surface-variant opacity-60 cursor-not-allowed'
              }`}
            >
              {!termsAccepted && (
                <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span className="font-label text-label-lg">Select Classical</span>
            </button>
          </div>
        </div>
      </section>

      {/* Desktop Side-by-Side Comparison Table (>= md) */}
      <section className="hidden md:block max-w-7xl w-full mx-auto px-gutter-xl pb-section">
        <div className="rounded-lg bg-surface-container-lowest shadow-sm overflow-hidden border border-outline-variant/50">
          <div className="grid grid-cols-12 border-b border-outline-variant bg-surface-container-low p-gutter-lg items-center gap-gutter-md">
            <div className="col-span-6">
              <span className="font-title text-title-lg text-on-surface">
                Feature &amp; Safety Protocol
              </span>
            </div>
            <div className="col-span-3 flex flex-col gap-gutter-xs">
              <span className="font-title text-title-lg text-on-surface">
                Classical Edition
              </span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {formatINR(activeServiceObj.priceClassical)}/mo
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                ~{formatINR(Math.round(activeServiceObj.priceClassical / 30))}/day
              </span>
            </div>
            <div className="col-span-3 flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-xs">
                <span className="font-title text-title-lg text-secondary">
                  Premium Edition
                </span>
              </div>
              <span className="font-headline text-headline-md text-secondary tabular-nums">
                {formatINR(activeServiceObj.pricePremium)}/mo
              </span>
              <span className="font-mono text-mono-sm text-secondary/90 tabular-nums">
                ~{formatINR(Math.round(activeServiceObj.pricePremium / 30))}/day
              </span>
            </div>
          </div>

          <div className="divide-y divide-outline-variant">
            <div className="grid grid-cols-12 p-gutter-lg items-center gap-gutter-md">
              <div className="col-span-6 flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">
                  Attached Shift Body-Camera
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Chest-mounted security camera worn by the worker during home
                  visits
                </span>
              </div>
              <div className="col-span-3 font-body text-body-md text-on-surface-variant">
                Not included
              </div>
              <div className="col-span-3 flex items-center gap-gutter-xs font-label text-label-lg text-secondary">
                <Video className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Included (1080p HD)</span>
              </div>
            </div>

            <div className="grid grid-cols-12 p-gutter-lg items-center gap-gutter-md">
              <div className="col-span-6 flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">
                  Live Stream &amp; 7-Day Clip Archive
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Watch live from office or another city, or review shift
                  recordings
                </span>
              </div>
              <div className="col-span-3 font-body text-body-md text-on-surface-variant">
                Not included
              </div>
              <div className="col-span-3 flex items-center gap-gutter-xs font-label text-label-lg text-secondary">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Encrypted Portal Access</span>
              </div>
            </div>

            <div className="grid grid-cols-12 p-gutter-lg items-center gap-gutter-md">
              <div className="col-span-6 flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">
                  Police &amp; Aadhaar Background Check
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Local police clearance + two neighbourhood reference checks
                </span>
              </div>
              <div className="col-span-3 flex items-center gap-gutter-xs font-body text-body-md text-on-surface">
                <CheckCircle2
                  className="w-4 h-4 text-secondary shrink-0"
                  aria-hidden="true"
                />
                <span>Included</span>
              </div>
              <div className="col-span-3 flex items-center gap-gutter-xs font-body text-body-md text-on-surface">
                <CheckCircle2
                  className="w-4 h-4 text-secondary shrink-0"
                  aria-hidden="true"
                />
                <span>Included</span>
              </div>
            </div>

            <div className="grid grid-cols-12 p-gutter-lg items-center gap-gutter-md">
              <div className="col-span-6 flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">
                  Backup Worker Guarantee
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Automatic replacement when your regular worker takes leave
                </span>
              </div>
              <div className="col-span-3 font-body text-body-md text-on-surface">
                Same-day
              </div>
              <div className="col-span-3 font-label text-label-lg text-secondary">
                Priority (within 2 hours)
              </div>
            </div>

            <div className="p-gutter-lg bg-surface-container-low border-t border-outline-variant flex flex-col gap-gutter-md">
              <label className="flex items-start gap-gutter-sm rounded-md bg-surface-container-lowest p-gutter-md border border-outline-variant cursor-pointer">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => onToggleTerms(e.target.checked)}
                  className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary w-5 h-5 shrink-0"
                />
                <span className="font-body text-body-sm text-on-surface">
                  Mandatory before choosing or buying: I have read and accept
                  the{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('terms')}
                    className="font-semibold text-primary underline"
                  >
                    Terms &amp; Conditions
                  </button>
                  .
                </span>
              </label>

              <div className="grid grid-cols-12 items-center gap-gutter-md">
                <div className="col-span-6">
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {termsAccepted
                      ? '3-day paid trial included on both editions before monthly billing.'
                      : 'Tick the Terms & Conditions checkbox above to unlock plan selection & purchase.'}
                  </span>
                </div>
                <div className="col-span-3">
                  <button
                    type="button"
                    disabled={!termsAccepted}
                    onClick={() => handleSelectEdition('Classical')}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-gutter-lg py-3 transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                      termsAccepted
                        ? 'bg-surface-container-lowest border-outline-variant text-on-surface hover:bg-surface-container-low'
                        : 'bg-surface-container border-outline-variant/60 text-on-surface-variant opacity-60 cursor-not-allowed'
                    }`}
                  >
                    {!termsAccepted && (
                      <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span className="font-label text-label-lg">
                      Select Classical
                    </span>
                  </button>
                </div>
                <div className="col-span-3">
                  <button
                    type="button"
                    disabled={!termsAccepted}
                    onClick={() => handleSelectEdition('Premium')}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-full px-gutter-lg py-3 transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                      termsAccepted
                        ? 'bg-primary text-on-primary hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
                        : 'bg-surface-variant text-on-surface-variant opacity-60 cursor-not-allowed'
                    }`}
                  >
                    {!termsAccepted && (
                      <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span className="font-label text-label-lg">
                      Select Premium
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How the Premium Body-Camera Works */}
      <section className="bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-gutter-xl py-10 md:py-section flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-xs self-start font-mono text-mono-sm text-secondary"
              >
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>PRIVACY PROTOCOL &amp; REAL SAMPLE FOOTAGE</span>
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Designed for dignity and household security
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                The Premium body-camera activates only after OTP check-in at your
                doorstep and automatically shuts off when the shift ends. Browse
                all 6 sample Purba Medinipur shift recordings below.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('safety')}
              className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-surface-container-lowest border border-outline-variant px-gutter-lg font-label text-label-lg text-primary hover:bg-surface-container transition-colors whitespace-nowrap self-start lg:self-end"
            >
              Open Full Safety Portal →
            </button>
          </div>

          {/* Desktop Theater Player + 6-Video Playlist */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            <div className="lg:col-span-7 rounded-lg bg-surface-container-lowest p-3.5 sm:p-gutter-md shadow-sm border border-outline-variant/60 flex flex-col justify-between gap-gutter-sm">
              <video
                key={activeSampleVideo.videoUrl}
                src={activeSampleVideo.videoUrl}
                poster={activeSampleVideo.posterUrl}
                controls
                muted
                loop
                playsInline
                className="w-full h-56 sm:h-80 lg:h-[360px] object-cover rounded-md bg-surface-container-highest"
              />
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-on-surface">
                    {activeSampleVideo.title}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-variant">
                    {activeSampleVideo.deviceId} · {activeSampleVideo.cityHub} ·{' '}
                    {activeSampleVideo.duration}
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-secondary">
                  1080P BODY-CAM POV
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-lg bg-surface-container-lowest p-3.5 sm:p-gutter-md shadow-sm border border-outline-variant/60 flex flex-col gap-2">
              <span className="font-label text-label-sm text-on-surface-variant px-1 pb-1 border-b border-outline-variant/50">
                Sample Body-Camera Shift Clips ({SAMPLE_SHIFT_VIDEOS.length})
              </span>
              <div className="flex lg:flex-col overflow-x-auto lg:overflow-y-auto no-scrollbar gap-2 lg:max-h-[372px] pr-0.5">
                {SAMPLE_SHIFT_VIDEOS.map((vid) => {
                  const active = vid.id === activeSampleVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setSelectedVideoId(vid.id)}
                      className={`min-w-[220px] lg:min-w-0 w-full text-left rounded-lg p-2.5 flex items-center gap-3 border transition-colors shrink-0 ${
                        active
                          ? 'bg-secondary-container/60 border-secondary text-on-surface'
                          : 'bg-surface-container-low border-outline-variant/50 hover:bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      <img
                        src={vid.posterUrl}
                        alt={vid.title}
                        className="w-20 h-12 object-cover rounded shrink-0 bg-surface-container-highest"
                      />
                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="font-title text-label-lg text-on-surface truncate">
                          {vid.label}
                        </span>
                        <span className="font-mono text-[11px] text-on-surface-variant truncate">
                          {vid.cityHub} · {vid.duration}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Visual 4-Step Camera Telemetry Pipeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-gutter-md pt-gutter-md">
            <div className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-md border border-outline-variant/50 flex flex-col gap-gutter-xs">
              <span className="inline-flex items-center gap-2 font-mono text-mono-sm text-primary">
                <KeyRound className="w-4 h-4" aria-hidden="true" />
                01. DOORSTEP OTP
              </span>
              <span className="font-title text-title-md text-on-surface">
                Shift Activation
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                4-digit OTP unlocks camera lens inside your doorway.
              </span>
            </div>
            <div className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-md border border-outline-variant/50 flex flex-col gap-gutter-xs">
              <span className="inline-flex items-center gap-2 font-mono text-mono-sm text-secondary">
                <Video className="w-4 h-4" aria-hidden="true" />
                02. 1080P LIVE STREAM
              </span>
              <span className="font-title text-title-md text-on-surface">
                TLS-Encrypted Feed
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Real-time family viewing from office or another city.
              </span>
            </div>
            <div className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-md border border-outline-variant/50 flex flex-col gap-gutter-xs">
              <span className="inline-flex items-center gap-2 font-mono text-mono-sm text-tertiary">
                <Lock className="w-4 h-4" aria-hidden="true" />
                03. 7-DAY ARCHIVE
              </span>
              <span className="font-title text-title-md text-on-surface">
                Pin &amp; Review Clips
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Review past shifts or pin key moments in the portal.
              </span>
            </div>
            <div className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-md border border-outline-variant/50 flex flex-col gap-gutter-xs">
              <span className="inline-flex items-center gap-2 font-mono text-mono-sm text-on-surface">
                <Cpu className="w-4 h-4" aria-hidden="true" />
                04. CONSENT AUDIT
              </span>
              <span className="font-title text-title-md text-on-surface">
                Verified Check-Out
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Every shift shutoff and audit log entry is recorded under our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="text-primary underline"
                >
                  Terms
                </button>
                .
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
