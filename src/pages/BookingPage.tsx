import { useState } from 'react';
import { Lock, ShieldCheck, Star, Video } from 'lucide-react';
import {
  LOCALITY_OPTIONS,
  SERVICE_OPTIONS,
  SHIFT_SLOTS,
  formatINR,
} from '../data/aanganData';
import {
  BookingConfig,
  EditionType,
  PageRoute,
  ServiceType,
  WorkerProfile,
} from '../types/aangan';
import { ResilientImage } from '../components/ResilientImage';

interface BookingPageProps {
  booking: BookingConfig;
  workers: WorkerProfile[];
  termsAccepted: boolean;
  onToggleTerms: (accepted: boolean) => void;
  onUpdateBooking: (next: Partial<BookingConfig>) => void;
  onConfirmBooking: (confirmed: BookingConfig) => string;
  onOpenRateModal: (worker: WorkerProfile) => void;
  onNavigate: (page: PageRoute, focusClause?: number) => void;
}

export function BookingPage({
  booking,
  workers,
  termsAccepted,
  onToggleTerms,
  onUpdateBooking,
  onConfirmBooking,
  onOpenRateModal,
  onNavigate,
}: BookingPageProps) {
  const [confirmedHireId, setConfirmedHireId] = useState<string | null>(null);
  const [filterByCity, setFilterByCity] = useState<boolean>(false);
  const [specialtyFilter, setSpecialtyFilter] = useState<'All' | ServiceType>(
    'All'
  );
  const [workerSearch, setWorkerSearch] = useState<string>('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const [householdName, setHouseholdName] = useState(
    booking.householdName || ''
  );
  const [phone, setPhone] = useState(booking.phone || '');
  const [address, setAddress] = useState(booking.address || '');
  const [startDate, setStartDate] = useState(
    booking.startDate || '2026-12-04'
  );
  const [notes, setNotes] = useState(booking.notes || '');

  const selectedServiceObj =
    SERVICE_OPTIONS.find((s) => s.id === booking.service) || SERVICE_OPTIONS[0];

  const monthlyEstimate =
    booking.edition === 'Premium'
      ? selectedServiceObj.pricePremium
      : selectedServiceObj.priceClassical;

  const dailyEffective = Math.round(monthlyEstimate / 30);

  const selectedCityName = booking.locality.split(' — ')[0];
  const visibleWorkers = workers.filter((w) => {
    const matchesCity = !filterByCity || w.cities.includes(selectedCityName);
    const matchesSpec =
      specialtyFilter === 'All' || w.specialties.includes(specialtyFilter);
    const q = workerSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      w.name.toLowerCase().includes(q) ||
      w.cities.some((c) => c.toLowerCase().includes(q)) ||
      w.signatureDishes.some((d) => d.toLowerCase().includes(q)) ||
      w.languages.some((l) => l.toLowerCase().includes(q));
    return matchesCity && matchesSpec && matchesQuery;
  });

  const selectedWorkerObj =
    workers.find((w) => w.name === booking.workerName) || workers[0];

  const handleConfirm = () => {
    setValidationError(null);
    if (!termsAccepted) {
      setValidationError(
        'Please tick that you have read and accept the Terms & Conditions before choosing or buying.'
      );
      return;
    }

    const trimmedHouse = householdName.trim();
    const digitsPhone = phone.replace(/\D/g, '');
    const trimmedAddress = address.trim();

    if (trimmedHouse.length < 2) {
      setValidationError(
        'Please enter your family or household name to confirm the trial hire.'
      );
      return;
    }
    if (digitsPhone.length < 10) {
      setValidationError(
        'Please enter a valid 10-digit mobile number for OTP doorstep check-in.'
      );
      return;
    }
    if (trimmedAddress.length < 5) {
      setValidationError(
        'Please enter your house number, street, or colony landmark.'
      );
      return;
    }

    const otp = String(Math.floor(1000 + Math.random() * 9000));
    const confirmed: BookingConfig = {
      ...booking,
      householdName: trimmedHouse,
      phone: phone.trim(),
      address: trimmedAddress,
      notes: notes.trim(),
      startDate,
      acceptedTerms: termsAccepted,
      confirmedAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      trialOtp: otp,
    };
    const hireId = onConfirmBooking(confirmed);
    setConfirmedHireId(hireId);
  };

  const handleFieldChange = (patch: Partial<BookingConfig>) => {
    setConfirmedHireId(null);
    setValidationError(null);
    onUpdateBooking(patch);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 md:px-gutter-xl py-6 md:py-gutter-xl">
      <div className="mb-6 md:mb-gutter-xl flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
          Configure &amp; hire your daily household worker
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Start with a 3-day trial visit in Purba Medinipur, West Bengal
          (Haldia, Tamluk &amp; nearby towns). Switch between Classical and
          Premium editions anytime.
        </p>
      </div>

      {/* Mobile Compact Estimate Strip */}
      <div className="lg:hidden mb-5 rounded-lg bg-surface-container-low border border-outline-variant p-3.5 flex items-center justify-between gap-3">
        <div className="flex flex-col min-w-0">
          <span className="font-label text-label-sm text-on-surface truncate">
            {booking.edition} · {booking.service}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant truncate">
            {selectedWorkerObj?.name || booking.workerName} · {selectedCityName}
          </span>
        </div>
        <span className="font-headline text-title-lg text-primary tabular-nums shrink-0">
          {formatINR(monthlyEstimate)}
          <span className="font-body text-xs text-on-surface-variant">/mo</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
        {/* Left Column: Booking & Hiring Steps */}
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg md:gap-gutter-xl">
          {/* Mandatory Step 0: Read & Tick Terms Before Choosing */}
          <section className="rounded-lg bg-surface-container-low p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-sm border border-outline-variant">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-lg text-on-surface">
                Before you choose &amp; buy: Terms &amp; Conditions
              </h2>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-mono-sm ${
                  termsAccepted
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'bg-surface-variant text-on-surface-variant'
                }`}
              >
                {!termsAccepted && (
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {termsAccepted ? 'TERMS ACCEPTED' : 'TICK TO UNLOCK'}
                </span>
              </span>
            </div>
            <label className="flex items-start gap-3 cursor-pointer min-h-[44px]">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => {
                  onToggleTerms(e.target.checked);
                  setValidationError(null);
                }}
                className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary w-5 h-5 shrink-0"
              />
              <span className="font-body text-body-sm text-on-surface">
                I confirm that I have read and accept the{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="font-semibold text-primary underline"
                >
                  Terms &amp; Conditions
                </button>{' '}
                governing household service shifts, verification, and platform
                policies.
              </span>
            </label>
          </section>

          {/* Step 1: City & Service */}
          <section
            className={`rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md border border-outline-variant/50 transition-opacity ${
              !termsAccepted ? 'opacity-65' : ''
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-title text-title-lg text-on-surface">
                1. Select city &amp; daily service
              </h2>
              {!termsAccepted && (
                <span className="font-label text-label-sm text-primary">
                  Tick Terms &amp; Conditions above before choosing
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="bookingCity"
                  className="font-label text-label-sm text-on-surface-variant"
                >
                  City &amp; Locality
                </label>
                <select
                  id="bookingCity"
                  disabled={!termsAccepted}
                  value={booking.locality}
                  onChange={(e) =>
                    handleFieldChange({ locality: e.target.value })
                  }
                  className="rounded-md bg-surface-container-low border border-outline-variant text-base md:text-body-md text-on-surface px-3 py-2.5 min-h-[44px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:cursor-not-allowed"
                >
                  {LOCALITY_OPTIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="bookingSlot"
                  className="font-label text-label-sm text-on-surface-variant"
                >
                  Preferred daily shift
                </label>
                <select
                  id="bookingSlot"
                  disabled={!termsAccepted}
                  value={booking.shift}
                  onChange={(e) => handleFieldChange({ shift: e.target.value })}
                  className="rounded-md bg-surface-container-low border border-outline-variant text-base md:text-body-md text-on-surface px-3 py-2.5 min-h-[44px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:cursor-not-allowed"
                >
                  {SHIFT_SLOTS.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {slot.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-xs">
              {SERVICE_OPTIONS.map((opt) => {
                const isSelected = booking.service === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={!termsAccepted}
                    onClick={() =>
                      handleFieldChange({ service: opt.id as ServiceType })
                    }
                    className={`rounded-lg p-gutter-md text-left flex flex-col gap-gutter-xs transition-colors duration-state-change disabled:cursor-not-allowed ${
                      isSelected
                        ? 'bg-surface-variant border-2 border-primary'
                        : 'bg-surface-container-low border border-outline-variant hover:bg-surface-container'
                    }`}
                  >
                    <span className="font-title text-title-md text-on-surface">
                      {opt.shortTitle}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {opt.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Edition Toggle */}
          <section
            className={`rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md border border-outline-variant/50 transition-opacity ${
              !termsAccepted ? 'opacity-65' : ''
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-title text-title-lg text-on-surface">
                2. Choose safety edition
              </h2>
              {!termsAccepted && (
                <span className="font-label text-label-sm text-primary">
                  Tick Terms &amp; Conditions above before choosing
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <button
                type="button"
                disabled={!termsAccepted}
                onClick={() =>
                  handleFieldChange({ edition: 'Classical' as EditionType })
                }
                className={`rounded-lg p-gutter-lg text-left flex flex-col gap-gutter-xs transition-colors duration-state-change disabled:cursor-not-allowed ${
                  booking.edition === 'Classical'
                    ? 'bg-surface-variant border-2 border-primary'
                    : 'bg-surface-container-low border border-outline-variant hover:bg-surface-container'
                }`}
              >
                <span className="font-title text-title-md text-on-surface">
                  Classical Edition
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Police-verified worker with OTP check-in. No body-camera.
                </span>
              </button>

              <button
                type="button"
                disabled={!termsAccepted}
                onClick={() =>
                  handleFieldChange({ edition: 'Premium' as EditionType })
                }
                className={`rounded-lg p-gutter-lg text-left flex flex-col gap-gutter-xs transition-colors duration-state-change disabled:cursor-not-allowed ${
                  booking.edition === 'Premium'
                    ? 'bg-secondary-container border-2 border-secondary'
                    : 'bg-surface-container-low border border-outline-variant hover:bg-surface-container'
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className={`font-title text-title-md ${
                      booking.edition === 'Premium'
                        ? 'text-on-secondary-container'
                        : 'text-on-surface'
                    }`}
                  >
                    Premium Edition
                  </span>
                  <span
                    className={`inline-flex items-center gap-gutter-xs font-mono text-mono-sm ${
                      booking.edition === 'Premium'
                        ? 'text-on-secondary-container'
                        : 'text-secondary'
                    }`}
                  >
                    <Video className="w-3.5 h-3.5" aria-hidden="true" />
                    BODY-CAM
                  </span>
                </div>
                <span
                  className={`font-body text-body-sm ${
                    booking.edition === 'Premium'
                      ? 'text-on-secondary-container'
                      : 'text-on-surface-variant'
                  }`}
                >
                  Worker wears an attached chest body-camera with live stream
                  &amp; 7-day clips.
                </span>
              </button>
            </div>
          </section>

          {/* Step 3: Matched Verified Workers */}
          <section
            className={`rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md border border-outline-variant/50 transition-opacity ${
              !termsAccepted ? 'opacity-65' : ''
            }`}
          >
            <div className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                <h2 className="font-title text-title-lg text-on-surface">
                  3. Pick your preferred worker ({visibleWorkers.length})
                </h2>
                <div className="inline-flex rounded-full bg-surface-container p-1 gap-gutter-xs self-start">
                  <button
                    type="button"
                    onClick={() => setFilterByCity(false)}
                    className={`rounded-full px-3.5 min-h-[40px] py-1 font-label text-label-sm transition-colors whitespace-nowrap ${
                      !filterByCity
                        ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    All Roster ({workers.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterByCity(true)}
                    className={`rounded-full px-3.5 min-h-[40px] py-1 font-label text-label-sm transition-colors whitespace-nowrap ${
                      filterByCity
                        ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {selectedCityName} Only
                  </button>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                <div className="flex overflow-x-auto no-scrollbar md:flex-wrap gap-1.5 pb-0.5">
                  {(
                    [
                      'All',
                      'Cooking + Cleaning',
                      'Daily Cooking',
                      'Daily Cleaning',
                    ] as const
                  ).map((spec) => {
                    const active = specialtyFilter === spec;
                    return (
                      <button
                        key={spec}
                        type="button"
                        onClick={() => setSpecialtyFilter(spec)}
                        className={`rounded-md px-3 min-h-[36px] py-1 font-label text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-secondary-container text-on-secondary-container'
                            : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {spec === 'All' ? 'All Specialties' : spec}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="search"
                  value={workerSearch}
                  onChange={(e) => setWorkerSearch(e.target.value)}
                  placeholder="Search worker, town, or dish..."
                  aria-label="Filter workers by name, city, or specialty dish"
                  className="w-full md:w-60 rounded-md bg-surface-container-low border border-outline-variant px-3 py-1.5 min-h-[38px] text-base md:text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {visibleWorkers.length === 0 ? (
              <div className="rounded-md bg-surface-container-low p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
                <span className="font-body text-body-sm text-on-surface-variant">
                  No workers match this city, specialty, or search filter.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setFilterByCity(false);
                    setSpecialtyFilter('All');
                    setWorkerSearch('');
                  }}
                  className="font-label text-label-sm text-primary hover:underline"
                >
                  Reset worker filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                {visibleWorkers.map((worker) => {
                  const isSelected = booking.workerName === worker.name;
                  return (
                    <div
                      key={worker.id}
                      className={`rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-sm transition-all duration-state-change ${
                        isSelected
                          ? 'bg-surface-variant border-2 border-primary shadow-sm'
                          : 'bg-surface-container-low border border-outline-variant hover:bg-surface-container hover:border-outline'
                      }`}
                    >
                      <button
                        type="button"
                        disabled={!termsAccepted}
                        onClick={() =>
                          handleFieldChange({ workerName: worker.name })
                        }
                        className="text-left flex flex-col gap-gutter-sm w-full disabled:cursor-not-allowed"
                      >
                        <div className="flex items-center gap-gutter-sm">
                          <ResilientImage
                            src={worker.avatarUrl}
                            alt={worker.name}
                            className="w-14 h-14 rounded-full object-cover shrink-0"
                            fallbackLabel={worker.name.slice(0, 2)}
                          />
                          <div className="flex flex-col min-w-0">
                            <span className="font-title text-title-md text-on-surface truncate">
                              {worker.name}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-secondary tabular-nums">
                              <Star
                                className="w-3.5 h-3.5 fill-secondary text-secondary shrink-0"
                                aria-hidden="true"
                              />
                              {worker.averageRating.toFixed(1)} ({worker.totalReviews}) ·{' '}
                              {worker.experience} · {worker.onTimeRate}% on-time
                            </span>
                            <span className="font-body text-body-sm text-on-surface-variant truncate">
                              {worker.cities.join(', ')} ·{' '}
                              {worker.shiftsCompleted} shifts
                            </span>
                          </div>
                        </div>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {worker.description}
                        </p>
                        {worker.signatureDishes.length > 0 && (
                          <p className="font-body text-xs text-on-surface-variant">
                            <span className="font-semibold text-on-surface">
                              Specialties:
                            </span>{' '}
                            {worker.signatureDishes.slice(0, 3).join(', ')}
                          </p>
                        )}
                      </button>

                      <div className="pt-gutter-xs border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant truncate">
                          <ShieldCheck
                            className="w-3.5 h-3.5 text-secondary shrink-0"
                            aria-hidden="true"
                          />
                          {worker.verificationId} ·{' '}
                          {worker.bodyCamCertified ? 'Cam Ready' : 'Classical'}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenRateModal(worker)}
                          className="min-h-[44px] inline-flex items-center font-label text-label-sm text-primary hover:underline whitespace-nowrap shrink-0"
                        >
                          Rate &amp; reviews ({worker.totalReviews})
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Step 4: Household & Trial Visit Details */}
          <section className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md border border-outline-variant/50">
            <h2 className="font-title text-title-lg text-on-surface">
              4. Household &amp; trial visit details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="householdName"
                  className="font-label text-label-sm text-on-surface-variant"
                >
                  Household / Family name
                </label>
                <input
                  id="householdName"
                  type="text"
                  value={householdName}
                  onChange={(e) => {
                    setHouseholdName(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="e.g. Sen Family"
                  className="rounded-md bg-surface-container-low border border-outline-variant text-base md:text-body-md text-on-surface px-3 py-2.5 min-h-[44px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="householdPhone"
                  className="font-label text-label-sm text-on-surface-variant"
                >
                  Mobile number (for OTP check-in)
                </label>
                <input
                  id="householdPhone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="+91 98320 12345"
                  className="rounded-md bg-surface-container-low border border-outline-variant text-base md:text-body-md text-on-surface px-3 py-2.5 min-h-[44px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="householdAddress"
                  className="font-label text-label-sm text-on-surface-variant"
                >
                  Home address &amp; landmark
                </label>
                <input
                  id="householdAddress"
                  type="text"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="House no., colony, near landmark"
                  className="rounded-md bg-surface-container-low border border-outline-variant text-base md:text-body-md text-on-surface px-3 py-2.5 min-h-[44px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="trialStartDate"
                  className="font-label text-label-sm text-on-surface-variant"
                >
                  Preferred trial start date
                </label>
                <input
                  id="trialStartDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="rounded-md bg-surface-container-low border border-outline-variant text-base md:text-body-md text-on-surface px-3 py-2.5 min-h-[44px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="householdNotes"
                className="font-label text-label-sm text-on-surface-variant"
              >
                Kitchen or cleaning preferences (optional)
              </label>
              <input
                id="householdNotes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Vegetarian kitchen, less oil, senior citizen home"
                className="rounded-md bg-surface-container-low border border-outline-variant text-base md:text-body-md text-on-surface px-3 py-2.5 min-h-[44px] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Terms Acceptance */}
            <div className="rounded-md bg-surface-container-low p-3.5 sm:p-gutter-md border border-outline-variant/60 flex flex-col gap-gutter-xs">
              <label className="flex items-start gap-3 cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => {
                    onToggleTerms(e.target.checked);
                    setValidationError(null);
                  }}
                  className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary w-5 h-5 shrink-0"
                />
                <span className="font-body text-body-sm text-on-surface">
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('terms')}
                    className="font-semibold text-primary underline"
                  >
                    Terms &amp; Conditions
                  </button>{' '}
                  applicable to my trial visit and monthly household service
                  subscription.
                </span>
              </label>
            </div>
          </section>
        </div>

        {/* Right Column: Sticky Plan Summary */}
        <aside className="lg:col-span-4 rounded-lg bg-surface-container-lowest p-5 sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg lg:sticky lg:top-24 border border-outline-variant/50">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              Plan summary
            </h2>
            <span
              className={`inline-flex items-center gap-gutter-xs rounded-full px-3 py-1 font-mono text-mono-sm ${
                booking.edition === 'Premium'
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'bg-surface-variant text-on-surface-variant'
              }`}
            >
              {booking.edition.toUpperCase()}
            </span>
          </div>

          {selectedWorkerObj && (
            <div className="rounded-md bg-surface-container-low p-3 flex items-center gap-3 border border-outline-variant/60">
              <ResilientImage
                src={selectedWorkerObj.avatarUrl}
                alt={selectedWorkerObj.name}
                className="w-12 h-12 rounded-full object-cover shrink-0"
                fallbackLabel={selectedWorkerObj.name.slice(0, 2)}
              />
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-on-surface truncate">
                  {selectedWorkerObj.name}
                </span>
                <span className="font-mono text-mono-sm text-secondary tabular-nums">
                  {selectedWorkerObj.averageRating.toFixed(1)} ★ ({selectedWorkerObj.totalReviews}) · {selectedWorkerObj.onTimeRate}% on-time
                </span>
                <span className="font-body text-xs text-on-surface-variant truncate">
                  {selectedWorkerObj.languages.join(', ')} · {selectedWorkerObj.verificationId}
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-gutter-sm border-y border-outline-variant py-gutter-md">
            <div className="flex justify-between gap-gutter-md">
              <span className="font-body text-body-sm text-on-surface-variant">
                Locality
              </span>
              <span className="font-label text-label-lg text-on-surface text-right">
                {booking.locality}
              </span>
            </div>
            <div className="flex justify-between gap-gutter-md">
              <span className="font-body text-body-sm text-on-surface-variant">
                Service
              </span>
              <span className="font-label text-label-lg text-on-surface text-right">
                {booking.service}
              </span>
            </div>
            <div className="flex justify-between gap-gutter-md">
              <span className="font-body text-body-sm text-on-surface-variant">
                Shift window
              </span>
              <span className="font-label text-label-lg text-on-surface text-right tabular-nums">
                {booking.shift}
              </span>
            </div>
            <div className="flex justify-between gap-gutter-md">
              <span className="font-body text-body-sm text-on-surface-variant">
                Safety protocol
              </span>
              <span className="font-mono text-mono-sm text-on-surface text-right">
                {booking.edition === 'Premium'
                  ? `Chest Cam (${selectedWorkerObj?.deviceId || 'READY'})`
                  : 'OTP Check-In'}
              </span>
            </div>
            <div className="flex justify-between gap-gutter-md">
              <span className="font-body text-body-sm text-on-surface-variant">
                3-day trial credit
              </span>
              <span className="font-mono text-mono-sm text-secondary text-right tabular-nums">
                ₹299 credited to Mo. 1
              </span>
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <div className="flex flex-col">
              <span className="font-body text-body-md text-on-surface-variant">
                Monthly estimate
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                ~{formatINR(dailyEffective)}/day effective
              </span>
            </div>
            <span className="font-headline text-headline-lg text-primary tabular-nums">
              {formatINR(monthlyEstimate)}
            </span>
          </div>

          <label className="flex items-start gap-3 rounded-md bg-surface-container-low p-3 border border-outline-variant/60 cursor-pointer min-h-[44px]">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => {
                onToggleTerms(e.target.checked);
                setValidationError(null);
              }}
              className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary w-5 h-5 shrink-0"
            />
            <span className="font-body text-body-sm text-on-surface">
              I have read &amp; accept the{' '}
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

          {validationError && (
            <p
              role="alert"
              className="rounded-md bg-error-container p-gutter-sm font-body text-body-sm text-on-error-container"
            >
              {validationError}
            </p>
          )}

          <button
            type="button"
            disabled={!termsAccepted}
            onClick={handleConfirm}
            className={`w-full inline-flex items-center justify-center gap-gutter-sm rounded-full px-gutter-lg min-h-[48px] py-3 transition-colors duration-state-change ease-state-change ${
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
                ? 'Confirm 3-day trial hire'
                : 'Tick Terms & Conditions to Buy'}
            </span>
          </button>

          {confirmedHireId && (
            <div
              role="status"
              className="rounded-md bg-secondary-container p-gutter-md flex flex-col gap-gutter-sm text-on-secondary-container"
            >
              <p className="font-body text-body-sm">
                Trial hire{' '}
                <span className="font-mono font-bold">{confirmedHireId}</span>{' '}
                confirmed with {booking.workerName} ({booking.edition}{' '}
                Edition). Doorstep OTP:{' '}
                <span className="font-mono font-bold">{booking.trialOtp}</span>
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => onNavigate('hiring')}
                  className="font-label text-label-sm underline hover:opacity-80"
                >
                  Manage in Hiring Hub →
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('safety')}
                  className="font-label text-label-sm underline hover:opacity-80"
                >
                  Open Safety Portal →
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
