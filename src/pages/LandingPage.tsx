import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Lock,
  MapPin,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  UtensilsCrossed,
  Video,
} from 'lucide-react';
import {
  APP_IMAGES,
  CITY_COVERAGE,
  LANDING_CITIES,
  SAMPLE_SHIFT_VIDEOS,
  getCityLocality,
} from '../data/aanganData';
import {
  EditionType,
  PageRoute,
  ServiceType,
  WorkerProfile,
} from '../types/aangan';
import { ResilientImage } from '../components/ResilientImage';

interface LandingPageProps {
  workers: WorkerProfile[];
  termsAccepted: boolean;
  onToggleTerms: (accepted: boolean) => void;
  onNavigate: (page: PageRoute, focusClause?: number) => void;
  onSelectBookingPreset: (preset: {
    locality?: string;
    service?: ServiceType;
    edition?: EditionType;
    workerName?: string;
  }) => void;
  onOpenRateModal: (worker: WorkerProfile) => void;
}

export function LandingPage({
  workers,
  termsAccepted,
  onToggleTerms,
  onNavigate,
  onSelectBookingPreset,
  onOpenRateModal,
}: LandingPageProps) {
  const [city, setCity] = useState<string>('Haldia');
  const [service, setService] = useState<ServiceType>('Cooking + Cleaning');
  const [edition, setEdition] = useState<EditionType>('Premium');
  const [showSampleVideo, setShowSampleVideo] = useState<boolean>(false);
  const [heroVideoId, setHeroVideoId] = useState<string>(
    SAMPLE_SHIFT_VIDEOS[0].id
  );
  const [rosterCityFilter, setRosterCityFilter] = useState<
    'All' | 'Haldia' | 'Tamluk'
  >('All');
  const [showAllWorkers, setShowAllWorkers] = useState<boolean>(false);

  const activeHeroVideo =
    SAMPLE_SHIFT_VIDEOS.find((v) => v.id === heroVideoId) ||
    SAMPLE_SHIFT_VIDEOS[0];
  const [matchChecked, setMatchChecked] = useState<{
    city: string;
    service: ServiceType;
    edition: EditionType;
    count: number;
  } | null>(null);

  const handleQuickMatch = (e: FormEvent) => {
    e.preventDefault();
    const matchedCity = CITY_COVERAGE.find((c) => c.city === city);
    setMatchChecked({
      city,
      service,
      edition,
      count: matchedCity ? matchedCity.activeWorkers : 48,
    });
  };

  const handleProceedWithMatch = () => {
    if (!matchChecked || !termsAccepted) return;
    onSelectBookingPreset({
      locality: getCityLocality(matchChecked.city),
      service: matchChecked.service,
      edition: matchChecked.edition,
    });
    onNavigate('booking');
  };

  const filteredSpotlight =
    rosterCityFilter === 'All'
      ? workers
      : workers.filter((w) => w.cities.includes(rosterCityFilter));
  const spotlightWorkers = showAllWorkers
    ? filteredSpotlight
    : filteredSpotlight.slice(0, 4);

  return (
    <>
      {/* Hero Section: City-First Search + Camera-Verified Visual */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-6 lg:px-gutter-xl py-8 md:py-14 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center gap-gutter-md md:gap-gutter-lg">
          <div className="flex items-center gap-2 text-secondary font-label text-xs sm:text-label-sm">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Purba Medinipur, West Bengal</span>
            <span aria-hidden="true" className="text-outline">·</span>
            <span className="text-on-surface-variant">
              Haldia, Tamluk &amp; nearby hubs
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Trusted daily cooks &amp; cleaners for your home.
          </h1>

          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Choose our Classical Edition for police-verified daily help, or
            upgrade to Premium Edition where every worker wears a shift
            body-camera for live family peace of mind.
          </p>

          {/* City-First Quick Match Bar */}
          <form
            onSubmit={handleQuickMatch}
            className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-gutter-md items-end border border-outline-variant/60"
          >
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="citySelect"
                className="font-label text-label-sm text-on-surface-variant"
              >
                Your city
              </label>
              <select
                id="citySelect"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="rounded-md bg-surface-container-low border border-outline-variant text-base md:text-body-md text-on-surface px-3 py-2.5 min-h-[44px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {LANDING_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="serviceSelect"
                className="font-label text-label-sm text-on-surface-variant"
              >
                Daily service
              </label>
              <select
                id="serviceSelect"
                value={service}
                onChange={(e) => setService(e.target.value as ServiceType)}
                className="rounded-md bg-surface-container-low border border-outline-variant text-base md:text-body-md text-on-surface px-3 py-2.5 min-h-[44px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="Cooking + Cleaning">Cooking + Cleaning</option>
                <option value="Daily Cooking">Daily Cooking</option>
                <option value="Daily Cleaning">Daily Cleaning</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="editionSelect"
                className="font-label text-label-sm text-on-surface-variant"
              >
                Edition
              </label>
              <select
                id="editionSelect"
                value={edition}
                onChange={(e) => setEdition(e.target.value as EditionType)}
                className="rounded-md bg-surface-container-low border border-outline-variant text-base md:text-body-md text-on-surface px-3 py-2.5 min-h-[44px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="Premium">Premium (With Camera)</option>
                <option value="Classical">Classical (Standard)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-primary px-gutter-md min-h-[48px] py-3 text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Check slots</span>
            </button>
          </form>

          {matchChecked && (
            <div
              role="status"
              className="flex flex-col gap-gutter-sm rounded-md bg-secondary-container/40 border border-secondary/30 p-3.5 sm:px-gutter-md sm:py-gutter-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="font-body text-body-sm text-secondary font-semibold">
                  {matchChecked.count} verified workers active in{' '}
                  {matchChecked.city} for {matchChecked.service} (
                  {matchChecked.edition} Edition). Morning 7:30 AM &amp; 9:00 AM
                  slots open.
                </p>
                <button
                  type="button"
                  disabled={!termsAccepted}
                  onClick={handleProceedWithMatch}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] font-label text-label-sm whitespace-nowrap shrink-0 self-start sm:self-center ${
                    termsAccepted
                      ? 'text-primary hover:underline'
                      : 'text-on-surface-variant opacity-60 cursor-not-allowed'
                  }`}
                >
                  {!termsAccepted && (
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {termsAccepted
                      ? 'Hire matched worker →'
                      : 'Tick Terms below to hire'}
                  </span>
                </button>
              </div>
              {!termsAccepted && (
                <label className="flex items-start gap-2.5 cursor-pointer font-body text-body-sm text-on-surface pt-2 border-t border-outline-variant/40 min-h-[44px]">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => onToggleTerms(e.target.checked)}
                    className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary w-5 h-5 shrink-0"
                  />
                  <span>
                    I have read and accept the{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('terms')}
                      className="font-semibold text-primary underline"
                    >
                      Terms &amp; Conditions
                    </button>{' '}
                    before choosing &amp; buying.
                  </span>
                </label>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 relative">
          <div className="rounded-xl overflow-hidden bg-surface-container-low shadow-sm border border-outline-variant/40 relative">
            {showSampleVideo ? (
              <video
                key={activeHeroVideo.videoUrl}
                src={activeHeroVideo.videoUrl}
                poster={activeHeroVideo.posterUrl}
                controls
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-60 sm:h-80 md:h-96 object-cover bg-surface-container-highest"
              />
            ) : (
              <ResilientImage
                src={APP_IMAGES.heroKitchenWorker}
                alt="Verified Aangan cook in a sunlit kitchen wearing a discreet chest-mounted body-camera"
                className="w-full h-60 sm:h-80 md:h-96 object-cover"
                fallbackLabel="Aangan Verified Kitchen Worker"
              />
            )}
            <div className="px-3.5 sm:px-gutter-md py-2 bg-surface-container-lowest border-t border-outline-variant/50 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] sm:text-mono-sm text-on-surface-variant truncate">
                {showSampleVideo
                  ? `${activeHeroVideo.deviceId} · ${activeHeroVideo.title}`
                  : 'HALDIA & TAMLUK KITCHEN CARE'}
              </span>
              <button
                type="button"
                onClick={() => setShowSampleVideo((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full bg-surface-variant px-3.5 min-h-[40px] font-label text-label-sm text-primary hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {showSampleVideo ? 'Show photo' : 'Watch sample videos (6)'}
                </span>
              </button>
            </div>
            {showSampleVideo && (
              <div className="px-3.5 sm:px-gutter-md py-2 bg-surface-container-low border-t border-outline-variant/40 flex overflow-x-auto no-scrollbar gap-1.5">
                {SAMPLE_SHIFT_VIDEOS.map((vid) => {
                  const active = vid.id === activeHeroVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setHeroVideoId(vid.id)}
                      className={`rounded-full px-3 min-h-[36px] font-label text-xs transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {vid.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('safety')}
            className="mt-3 sm:mt-gutter-md w-full text-left rounded-lg bg-surface-container-lowest p-3.5 sm:p-gutter-md min-h-[60px] shadow-sm flex items-center justify-between gap-3 border border-outline-variant/50 hover:bg-surface-container-low transition-colors duration-state-change"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container shrink-0">
                <Video className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-on-surface truncate">
                  Premium Shift Body-Cam
                </span>
                <span className="font-body text-body-sm text-on-surface-variant truncate">
                  Active only inside your home
                </span>
              </div>
            </div>
            <span
              role="status"
              className="inline-flex items-center gap-1 rounded-full bg-secondary-container px-2.5 py-1 text-on-secondary-container shrink-0"
            >
              <Lock className="w-3 h-3" aria-hidden="true" />
              <span className="font-mono text-[11px] sm:text-mono-sm">ENCRYPTED</span>
            </span>
          </button>
        </div>
      </section>

      {/* Worker Verification Strip */}
      <section className="bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-gutter-xl py-8 md:py-gutter-xl grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-md text-primary tabular-nums">
              100%
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Aadhaar &amp; local police verified workers
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-md text-secondary tabular-nums">
              7-Day
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Encrypted shift clip archive on Premium
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              646+
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Active verified cooks &amp; cleaners in Purba Medinipur (Haldia &amp; Tamluk)
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              4.9 / 5
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Average rating across 42,350+ monthly shifts
            </span>
          </div>
        </div>
      </section>

      {/* Classical vs. Premium Split Cards */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-gutter-xl py-10 md:py-section flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Two clear editions built for household trust
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              Every worker is trained in daily Indian home cooking and cleaning.
              Pick the level of security oversight your family prefers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('comparison')}
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-surface-container-lowest border border-outline-variant px-gutter-lg min-h-[44px] py-2.5 text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container-low self-start whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Full comparison</span>
          </button>
        </div>

        {/* Mandatory Terms & Conditions Gate Before Choosing */}
        <div className="rounded-lg bg-surface-container-low border border-outline-variant p-4 sm:p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="flex items-start gap-3 cursor-pointer min-h-[44px]">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => onToggleTerms(e.target.checked)}
              className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary w-5 h-5 shrink-0"
            />
            <span className="font-body text-body-sm text-on-surface">
              Mandatory before choosing a plan or buying: I have read and accept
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
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-mono-sm shrink-0 self-start sm:self-center ${
              termsAccepted
                ? 'bg-secondary-container text-on-secondary-container'
                : 'bg-surface-variant text-on-surface-variant'
            }`}
          >
            {termsAccepted ? (
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{termsAccepted ? 'TERMS ACCEPTED' : 'LOCKED UNTIL TICKED'}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg md:gap-gutter-xl items-stretch">
          {/* Classical Edition Card */}
          <article className="rounded-lg bg-surface-container-lowest p-5 sm:p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg h-full border border-outline-variant/50">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  role="status"
                  className="inline-flex items-center gap-gutter-xs rounded-full bg-surface-variant px-3 py-1 text-on-surface-variant"
                >
                  <span className="font-label text-label-sm">
                    Classical Edition
                  </span>
                </span>
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  ₹3,500
                  <span className="font-body text-body-sm text-on-surface-variant">
                    /mo
                  </span>
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">
                Verified Daily Help
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Dependable, background-verified cooks and cleaners for families
                who are home during the shift.
              </p>
              <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface">
                  <CheckCircle2
                    className="w-4 h-4 text-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Police, Aadhaar &amp; local reference verified</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface">
                  <CheckCircle2
                    className="w-4 h-4 text-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span>OTP doorstep check-in &amp; checkout log</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface">
                  <CheckCircle2
                    className="w-4 h-4 text-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Same-day replacement if worker is on leave</span>
                </li>
              </ul>
            </div>
            <footer>
              <button
                type="button"
                disabled={!termsAccepted}
                onClick={() => {
                  if (!termsAccepted) return;
                  onSelectBookingPreset({ edition: 'Classical' });
                  onNavigate('booking');
                }}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-full border px-gutter-lg min-h-[48px] py-3 transition-colors duration-state-change ease-state-change ${
                  termsAccepted
                    ? 'bg-surface-container-lowest border-outline-variant text-on-surface hover:bg-surface-container-low'
                    : 'bg-surface-container border-outline-variant/60 text-on-surface-variant opacity-60 cursor-not-allowed'
                }`}
              >
                {!termsAccepted && (
                  <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span className="font-label text-label-lg">
                  {termsAccepted
                    ? 'Choose Classical'
                    : 'Tick Terms to Choose Classical'}
                </span>
              </button>
            </footer>
          </article>

          {/* Premium Edition Card */}
          <article className="rounded-lg bg-surface-container-lowest p-5 sm:p-gutter-xl shadow-sm ring-2 ring-secondary flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  role="status"
                  className="inline-flex items-center gap-gutter-xs rounded-full bg-secondary-container px-3 py-1 text-on-secondary-container"
                >
                  <Video className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-label text-label-sm">
                    Premium Edition + Camera
                  </span>
                </span>
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  ₹4,800
                  <span className="font-body text-body-sm text-on-surface-variant">
                    /mo
                  </span>
                </span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">
                Body-Camera Secured Service
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Built for working couples and elderly parents living alone.
                Every worker wears an active chest body-camera during the shift.
              </p>
              <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface">
                  <Video
                    className="w-4 h-4 text-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Chest-mounted body-camera active throughout shift</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface">
                  <ShieldCheck
                    className="w-4 h-4 text-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Live encrypted stream &amp; 7-day clip archive in app</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface">
                  <CheckCircle2
                    className="w-4 h-4 text-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Everything in Classical + priority backup within 2 hrs
                  </span>
                </li>
              </ul>
            </div>
            <footer className="flex items-center gap-gutter-md">
              <button
                type="button"
                disabled={!termsAccepted}
                onClick={() => {
                  if (!termsAccepted) return;
                  onSelectBookingPreset({ edition: 'Premium' });
                  onNavigate('booking');
                }}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-gutter-lg min-h-[48px] py-3 transition-colors duration-state-change ease-state-change ${
                  termsAccepted
                    ? 'bg-primary text-on-primary hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
                    : 'bg-surface-variant text-on-surface-variant opacity-60 cursor-not-allowed'
                }`}
              >
                {!termsAccepted && (
                  <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span className="font-label text-label-lg">
                  {termsAccepted
                    ? 'Choose Premium'
                    : 'Tick Terms to Choose Premium'}
                </span>
              </button>
            </footer>
          </article>
        </div>
      </section>

      {/* Top Rated Verified Workers & Rating Spotlight */}
      <section className="bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-gutter-xl py-10 md:py-section flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Top-rated verified workers across towns
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                Every cook and cleaner is rated daily by verified families for
                punctuality, taste, hygiene, and body-cam protocol.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
              <div
                role="tablist"
                aria-label="Filter spotlight workers by town"
                className="inline-flex rounded-full bg-surface-container p-1 gap-1 border border-outline-variant/40"
              >
                {(['All', 'Haldia', 'Tamluk'] as const).map((town) => {
                  const active = rosterCityFilter === town;
                  return (
                    <button
                      key={town}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setRosterCityFilter(town)}
                      className={`rounded-full px-3.5 min-h-[38px] font-label text-label-sm transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {town === 'All' ? `All (${workers.length})` : town}
                    </button>
                  );
                })}
              </div>

              {filteredSpotlight.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllWorkers((prev) => !prev)}
                  className="inline-flex items-center justify-center rounded-full bg-surface-container-lowest border border-outline-variant px-4 min-h-[44px] font-label text-label-sm text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap"
                >
                  {showAllWorkers
                    ? 'Show top 4'
                    : `View all (${filteredSpotlight.length})`}
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('hiring')}
                className="inline-flex items-center justify-center rounded-full bg-surface-container-lowest border border-outline-variant px-gutter-lg min-h-[44px] py-2.5 font-label text-label-lg text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap"
              >
                Open Hiring Hub
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-gutter-lg">
            {spotlightWorkers.map((worker) => (
              <article
                key={worker.id}
                className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm border border-outline-variant/60 hover:border-outline hover:shadow-md transition-all duration-150 flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm">
                    <ResilientImage
                      src={worker.avatarUrl}
                      alt={worker.name}
                      className="w-14 h-14 rounded-full object-cover shrink-0"
                      fallbackLabel={worker.name.slice(0, 2)}
                    />
                    <div className="flex flex-col min-w-0">
                      <h3 className="font-title text-title-md text-on-surface truncate">
                        {worker.name}
                      </h3>
                      <div className="flex items-center gap-1.5 font-mono text-mono-sm text-secondary tabular-nums">
                        <Star
                          className="w-3.5 h-3.5 fill-secondary text-secondary shrink-0"
                          aria-hidden="true"
                        />
                        <span>{worker.averageRating.toFixed(1)}</span>
                        <span className="text-on-surface-variant">
                          ({worker.totalReviews})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 font-body text-body-sm text-on-surface-variant">
                    <span>{worker.cities.join(' & ')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {worker.shiftsCompleted} shifts
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{worker.onTimeRate}% on-time</span>
                  </div>

                  <p className="font-body text-body-sm text-on-surface-variant">
                    {worker.description}
                  </p>

                  {worker.signatureDishes.length > 0 && (
                    <p className="font-mono text-[11px] text-on-surface-variant/90 pt-1">
                      Specialties: {worker.signatureDishes.slice(0, 2).join(' · ')}
                    </p>
                  )}
                </div>

                <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onOpenRateModal(worker)}
                    className="min-h-[44px] inline-flex items-center font-label text-label-sm text-secondary hover:underline"
                  >
                    Rate &amp; reviews
                  </button>
                  <button
                    type="button"
                    disabled={!termsAccepted}
                    onClick={() => {
                      if (!termsAccepted) return;
                      onSelectBookingPreset({
                        locality: getCityLocality(worker.cities[0] || 'Haldia'),
                        workerName: worker.name,
                      });
                      onNavigate('booking');
                    }}
                    className={`inline-flex items-center justify-center gap-1 rounded-full px-4 min-h-[44px] font-label text-label-sm transition-colors ${
                      termsAccepted
                        ? 'bg-surface-variant text-primary hover:bg-primary hover:text-on-primary'
                        : 'bg-surface-container text-on-surface-variant opacity-60 cursor-not-allowed'
                    }`}
                  >
                    {!termsAccepted && (
                      <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                    )}
                    <span>{termsAccepted ? 'Hire' : 'Tick Terms'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Purba Medinipur Living Environment & Hub Coverage Matrix */}
      <section className="max-w-7xl w-full mx-auto px-4 md:px-gutter-xl py-10 md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div className="rounded-xl overflow-hidden bg-surface-container-low shadow-sm border border-outline-variant/50">
            <ResilientImage
              src={APP_IMAGES.bannerTier3Cities}
              alt="Clean, sunlit Purba Medinipur residential home maintained by Aangan daily helpers"
              className="w-full h-56 sm:h-72 md:h-80 object-cover"
              fallbackLabel="Aangan Purba Medinipur Home Care"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              Spotless homes across Purba Medinipur — mainly Haldia &amp; Tamluk
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Service operates strictly inside Purba Medinipur district, West
              Bengal, led by our Haldia and Tamluk rosters. Select any town hub
              to explore local worker availability.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-gutter-md">
          {CITY_COVERAGE.map((hub) => (
            <button
              key={hub.city}
              type="button"
              onClick={() => {
                onSelectBookingPreset({ locality: hub.locality });
                onNavigate('booking');
              }}
              className="rounded-lg bg-surface-container-lowest p-3.5 sm:p-gutter-md min-w-0 min-h-[88px] border border-outline-variant/60 shadow-sm text-left flex flex-col justify-between gap-1.5 hover:border-primary transition-colors"
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="inline-flex items-center gap-1 font-title text-sm sm:text-title-md text-on-surface truncate">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary shrink-0" aria-hidden="true" />
                  <span className="truncate">{hub.city}</span>
                </span>
                <span className="font-mono text-[11px] sm:text-mono-sm text-secondary tabular-nums shrink-0">
                  {hub.avgRating.toFixed(1)} ★
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between font-body text-xs sm:text-body-sm text-on-surface-variant tabular-nums">
                <span>{hub.activeWorkers} workers</span>
                <span>{hub.avgResponseMins} min backup</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden mt-0.5">
                <div
                  className="h-full bg-secondary rounded-full"
                  style={{
                    width: `${Math.min(100, Math.round((hub.activeWorkers / 170) * 100))}%`,
                  }}
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Daily Cooking & Cleaning Services */}
      <section className="bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-gutter-xl py-10 md:py-section flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Daily cooking &amp; cleaning routines
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              Trained for Purba Medinipur household kitchens across Haldia,
              Tamluk &amp; nearby towns with predictable morning or evening
              slots.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
            <article className="rounded-lg bg-surface-container-lowest p-5 sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-md h-full border border-outline-variant/50">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-variant text-primary">
                <UtensilsCrossed className="w-6 h-6" aria-hidden="true" />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface">
                  Daily Home Cooking
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Morning &amp; evening meal slots available
                </p>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">
                Fresh rotis, dal, sabzi, breakfast prep, and tiffin packing
                tailored to your family&apos;s spice and oil preferences,
                followed by full counter wipe-down.
              </p>
            </article>

            <article className="rounded-lg bg-surface-container-lowest p-5 sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-md h-full border border-outline-variant/50">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container">
                <Sparkles className="w-6 h-6" aria-hidden="true" />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface">
                  Daily House Cleaning
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  45 to 90-minute thorough daily visits
                </p>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">
                Sweeping, disinfecting mopping, utensil washing, bathroom
                sanitization, and dusting across bedrooms and living areas using
                your preferred supplies.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
