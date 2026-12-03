import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Lock,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Star,
  UserCheck,
  UserPlus,
  Video,
  XCircle,
} from 'lucide-react';
import {
  LANDING_CITIES,
  SERVICE_OPTIONS,
  formatINR,
  getCityLocality,
} from '../data/aanganData';
import {
  CandidateApplication,
  HiringStage,
  HouseholdHire,
  PageRoute,
  ServiceType,
  WorkerProfile,
} from '../types/aangan';
import { ResilientImage } from '../components/ResilientImage';

interface HiringHubPageProps {
  candidates: CandidateApplication[];
  workers: WorkerProfile[];
  hires: HouseholdHire[];
  termsAccepted: boolean;
  onToggleTerms: (accepted: boolean) => void;
  onAddCandidate: (candidate: CandidateApplication) => void;
  onUpdateCandidate: (
    id: string,
    patch: Partial<CandidateApplication>
  ) => void;
  onHireCandidate: (candidate: CandidateApplication) => void;
  onUpdateHire: (id: string, patch: Partial<HouseholdHire>) => void;
  onInspectHireInPortal: (hire: HouseholdHire) => void;
  onBookWorker: (worker: WorkerProfile) => void;
  onOpenRateModal: (
    worker: WorkerProfile,
    defaultReviewerName?: string,
    defaultCity?: string
  ) => void;
  onNavigate: (page: PageRoute, focusClause?: number) => void;
}

type HubTab = 'recruitment' | 'roster' | 'contracts';
type StageFilter = 'All' | HiringStage;
type RosterSort = 'rating' | 'shifts' | 'ontime';

const STAGE_FILTERS: StageFilter[] = [
  'All',
  'Applied',
  'Background Check',
  'Kitchen Trial',
  'Hired',
  'Declined',
];

export function HiringHubPage({
  candidates,
  workers,
  hires,
  termsAccepted,
  onToggleTerms,
  onAddCandidate,
  onUpdateCandidate,
  onHireCandidate,
  onUpdateHire,
  onInspectHireInPortal,
  onBookWorker,
  onOpenRateModal,
  onNavigate,
}: HiringHubPageProps) {
  const [activeTab, setActiveTab] = useState<HubTab>('recruitment');
  const [stageFilter, setStageFilter] = useState<StageFilter>('All');
  const [pipelineCityFilter, setPipelineCityFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [rosterCityFilter, setRosterCityFilter] = useState<string>('All');
  const [rosterSpecFilter, setRosterSpecFilter] = useState<'All' | ServiceType>(
    'All'
  );
  const [rosterSort, setRosterSort] = useState<RosterSort>('rating');
  const [rosterSearch, setRosterSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [replacementDraft, setReplacementDraft] = useState<
    Record<string, string>
  >({});
  const [stageWarning, setStageWarning] = useState<Record<string, string>>({});

  // Add Candidate Form State
  const [candName, setCandName] = useState('');
  const [candPhone, setCandPhone] = useState('');
  const [candCity, setCandCity] = useState<string>('Haldia');
  const [candRole, setCandRole] = useState<ServiceType>('Cooking + Cleaning');
  const [candExp, setCandExp] = useState('3');
  const [candLang, setCandLang] = useState('Bengali, Hindi');
  const [candAadhaar, setCandAadhaar] = useState('');
  const [candBio, setCandBio] = useState('');
  const [candBodyCam, setCandBodyCam] = useState(true);

  const appliedCount = candidates.filter((c) => c.stage === 'Applied').length;
  const inVerificationCount = candidates.filter(
    (c) => c.stage === 'Background Check'
  ).length;
  const trialReadyCount = candidates.filter(
    (c) => c.stage === 'Kitchen Trial'
  ).length;
  const hiredFromPipelineCount = candidates.filter(
    (c) => c.stage === 'Hired'
  ).length;

  const filteredCandidates = candidates.filter((cand) => {
    const matchesStage = stageFilter === 'All' || cand.stage === stageFilter;
    const matchesCity =
      pipelineCityFilter === 'All' || cand.city === pipelineCityFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      cand.name.toLowerCase().includes(q) ||
      cand.city.toLowerCase().includes(q) ||
      cand.role.toLowerCase().includes(q) ||
      cand.languages.toLowerCase().includes(q);
    return matchesStage && matchesCity && matchesSearch;
  });

  const filteredRoster = [...workers]
    .filter((worker) => {
      const matchesCity =
        rosterCityFilter === 'All' ||
        worker.cities.includes(rosterCityFilter);
      const matchesSpec =
        rosterSpecFilter === 'All' ||
        worker.specialties.includes(rosterSpecFilter);
      const q = rosterSearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        worker.name.toLowerCase().includes(q) ||
        worker.cities.some((c) => c.toLowerCase().includes(q)) ||
        worker.signatureDishes.some((d) => d.toLowerCase().includes(q)) ||
        worker.languages.some((l) => l.toLowerCase().includes(q));
      return matchesCity && matchesSpec && matchesSearch;
    })
    .sort((a, b) => {
      if (rosterSort === 'shifts') {
        return b.shiftsCompleted - a.shiftsCompleted;
      }
      if (rosterSort === 'ontime') {
        return b.onTimeRate - a.onTimeRate;
      }
      return b.averageRating - a.averageRating;
    });

  const handleCandidateSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const trimmedName = candName.trim();
    const trimmedPhone = candPhone.trim();
    const trimmedAadhaar = candAadhaar.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter the applicant’s full name.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^\d{4}$/.test(trimmedAadhaar)) {
      setFormError('Enter the last 4 digits of the applicant’s Aadhaar ID.');
      return;
    }

    const newCandidate: CandidateApplication = {
      id: `cand-${Date.now()}`,
      name: trimmedName,
      phone: trimmedPhone,
      city: candCity,
      locality: getCityLocality(candCity),
      role: candRole,
      experienceYears: Math.max(0, Number(candExp) || 1),
      languages: candLang.trim() || 'Hindi',
      bio:
        candBio.trim() ||
        `Trained in ${candRole.toLowerCase()} across residential households in ${candCity}.`,
      aadhaarRef: `XXXX-${trimmedAadhaar}`,
      policeCheckPassed: false,
      referencesChecked: false,
      kitchenTrialPassed: false,
      bodyCamTrained: candBodyCam,
      stage: 'Applied',
      appliedAt: 'Just now',
    };

    onAddCandidate(newCandidate);
    setCandName('');
    setCandPhone('');
    setCandAadhaar('');
    setCandBio('');
    setShowAddForm(false);
    setStageFilter('All');
    setFormSuccess(
      `${newCandidate.name} added to the Applied queue for ${newCandidate.city}.`
    );
  };

  const handleAdvanceStage = (cand: CandidateApplication) => {
    setStageWarning((prev) => ({ ...prev, [cand.id]: '' }));

    if (cand.stage === 'Applied') {
      onUpdateCandidate(cand.id, { stage: 'Background Check' });
      return;
    }

    if (cand.stage === 'Background Check') {
      if (!cand.policeCheckPassed || !cand.referencesChecked) {
        setStageWarning((prev) => ({
          ...prev,
          [cand.id]:
            'Verify Police & Aadhaar and 2 Local References before scheduling the Kitchen Trial.',
        }));
        return;
      }
      onUpdateCandidate(cand.id, { stage: 'Kitchen Trial' });
      return;
    }

    if (cand.stage === 'Kitchen Trial') {
      if (!cand.kitchenTrialPassed) {
        setStageWarning((prev) => ({
          ...prev,
          [cand.id]:
            'Mark Kitchen Hygiene Trial Passed before hiring onto the active roster.',
        }));
        return;
      }
      onHireCandidate(cand);
    }
  };

  const renderStageBadge = (stage: HiringStage) => {
    switch (stage) {
      case 'Hired':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary-container px-3 py-1 font-mono text-mono-sm text-on-secondary-container">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            HIRED
          </span>
        );
      case 'Kitchen Trial':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-tertiary-container px-3 py-1 font-mono text-mono-sm text-on-tertiary-container">
            <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
            KITCHEN TRIAL
          </span>
        );
      case 'Background Check':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-surface-variant px-3 py-1 font-mono text-mono-sm text-on-surface-variant">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            BACKGROUND CHECK
          </span>
        );
      case 'Declined':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-error-container px-3 py-1 font-mono text-mono-sm text-on-error-container">
            <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
            DECLINED
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-surface-container-high px-3 py-1 font-mono text-mono-sm text-on-surface">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            APPLIED
          </span>
        );
    }
  };

  const funnelStages = [
    { label: 'Applied', count: appliedCount, color: 'bg-outline' },
    {
      label: 'Background Check',
      count: inVerificationCount,
      color: 'bg-primary',
    },
    { label: 'Kitchen Trial', count: trialReadyCount, color: 'bg-tertiary' },
    {
      label: 'Active Roster',
      count: workers.length + hiredFromPipelineCount,
      color: 'bg-secondary',
    },
  ];
  const maxFunnel = Math.max(1, ...funnelStages.map((s) => s.count));

  return (
    <div className="max-w-7xl w-full mx-auto px-4 md:px-gutter-xl py-6 md:py-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
      {/* Header & Mode Switch */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md md:gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Worker Hiring &amp; Onboarding System
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Verify cook and cleaner applicants through background checks and
            kitchen trials, promote them to the active roster, and manage or
            rate live household hires.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-gutter-md w-full lg:w-auto shrink-0">
          <div
            role="tablist"
            aria-label="Hiring Hub sections"
            className="grid grid-cols-3 sm:inline-flex rounded-full bg-surface-container p-1 gap-1 w-full sm:w-auto"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'recruitment'}
              onClick={() => setActiveTab('recruitment')}
              className={`rounded-full px-2.5 sm:px-gutter-md min-h-[44px] py-2 font-label text-xs sm:text-label-lg transition-colors duration-state-change whitespace-nowrap truncate ${
                activeTab === 'recruitment'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Pipeline ({candidates.length})
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'roster'}
              onClick={() => setActiveTab('roster')}
              className={`rounded-full px-2.5 sm:px-gutter-md min-h-[44px] py-2 font-label text-xs sm:text-label-lg transition-colors duration-state-change whitespace-nowrap truncate ${
                activeTab === 'roster'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Active Roster ({workers.length})
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'contracts'}
              onClick={() => setActiveTab('contracts')}
              className={`rounded-full px-2.5 sm:px-gutter-md min-h-[44px] py-2 font-label text-xs sm:text-label-lg transition-colors duration-state-change whitespace-nowrap truncate ${
                activeTab === 'contracts'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Hires ({hires.length})
            </button>
          </div>

          {activeTab === 'recruitment' ? (
            <button
              type="button"
              onClick={() => {
                setShowAddForm((prev) => !prev);
                setFormError(null);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-xs rounded-full bg-primary px-gutter-lg min-h-[44px] py-2.5 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors whitespace-nowrap"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              <span>{showAddForm ? 'Close form' : 'Register candidate'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-xs rounded-full bg-primary px-gutter-lg min-h-[44px] py-2.5 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Hire new worker</span>
            </button>
          )}
        </div>
      </div>

      {/* Visual Pipeline Funnel & Metrics Strip */}
      <section className="rounded-lg bg-surface-container-low border border-outline-variant p-4 sm:p-gutter-lg grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-gutter-lg">
        {funnelStages.map((stage) => (
          <div key={stage.label} className="flex flex-col gap-gutter-xs">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {stage.count}
              </span>
              <span className="font-mono text-[11px] sm:text-mono-sm text-on-surface-variant truncate">
                {stage.label}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
              <div
                className={`h-full rounded-full ${stage.color}`}
                style={{
                  width: `${Math.max(12, Math.round((stage.count / maxFunnel) * 100))}%`,
                }}
              />
            </div>
          </div>
        ))}
      </section>

      {activeTab === 'recruitment' && (
        <div className="flex flex-col gap-gutter-lg">
          {formSuccess && (
            <div
              role="status"
              className="rounded-md bg-secondary-container px-gutter-md py-gutter-sm text-on-secondary-container font-body text-body-sm flex items-center justify-between gap-gutter-md"
            >
              <span>{formSuccess}</span>
              <button
                type="button"
                onClick={() => setFormSuccess(null)}
                className="font-label text-label-sm underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Add Candidate Form */}
          {showAddForm && (
            <form
              onSubmit={handleCandidateSubmit}
              className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-xl shadow-sm border border-outline-variant flex flex-col gap-gutter-lg"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                <div>
                  <h2 className="font-title text-title-lg text-on-surface">
                    New Worker Application
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Enter applicant details to begin police, Aadhaar, and
                    kitchen hygiene onboarding under our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('terms')}
                      className="text-primary underline"
                    >
                      Terms &amp; Conditions
                    </button>
                    .
                  </p>
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-md bg-error-container px-gutter-md py-gutter-sm font-body text-body-sm text-on-error-container"
                >
                  {formError}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="candName"
                    className="font-label text-label-sm text-on-surface-variant"
                  >
                    Full name
                  </label>
                  <input
                    id="candName"
                    type="text"
                    value={candName}
                    onChange={(e) => setCandName(e.target.value)}
                    placeholder="e.g. Ritu Chakraborty"
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 min-h-[44px] text-base md:text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="candPhone"
                    className="font-label text-label-sm text-on-surface-variant"
                  >
                    Mobile number
                  </label>
                  <input
                    id="candPhone"
                    type="tel"
                    value={candPhone}
                    onChange={(e) => setCandPhone(e.target.value)}
                    placeholder="+91 98320 00000"
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 min-h-[44px] text-base md:text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="candAadhaar"
                    className="font-label text-label-sm text-on-surface-variant"
                  >
                    Aadhaar last 4 digits
                  </label>
                  <input
                    id="candAadhaar"
                    type="text"
                    maxLength={4}
                    inputMode="numeric"
                    value={candAadhaar}
                    onChange={(e) =>
                      setCandAadhaar(e.target.value.replace(/\D/g, ''))
                    }
                    placeholder="e.g. 5920"
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 min-h-[44px] text-base md:text-body-md font-mono text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="candCity"
                    className="font-label text-label-sm text-on-surface-variant"
                  >
                    City
                  </label>
                  <select
                    id="candCity"
                    value={candCity}
                    onChange={(e) => setCandCity(e.target.value)}
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 min-h-[44px] text-base md:text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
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
                    htmlFor="candRole"
                    className="font-label text-label-sm text-on-surface-variant"
                  >
                    Primary service role
                  </label>
                  <select
                    id="candRole"
                    value={candRole}
                    onChange={(e) => setCandRole(e.target.value as ServiceType)}
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 min-h-[44px] text-base md:text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.id}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="candExp"
                      className="font-label text-label-sm text-on-surface-variant"
                    >
                      Years exp
                    </label>
                    <input
                      id="candExp"
                      type="number"
                      min={0}
                      max={40}
                      value={candExp}
                      onChange={(e) => setCandExp(e.target.value)}
                      className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 min-h-[44px] text-base md:text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="candLang"
                      className="font-label text-label-sm text-on-surface-variant"
                    >
                      Languages
                    </label>
                    <input
                      id="candLang"
                      type="text"
                      value={candLang}
                      onChange={(e) => setCandLang(e.target.value)}
                      placeholder="Bengali, Hindi"
                      className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 min-h-[44px] text-base md:text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="candBio"
                  className="font-label text-label-sm text-on-surface-variant"
                >
                  Cooking &amp; cleaning experience summary
                </label>
                <input
                  id="candBio"
                  type="text"
                  value={candBio}
                  onChange={(e) => setCandBio(e.target.value)}
                  placeholder="e.g. Regional homestyle cooking, rotis, tiffin packing, and daily bathroom sanitization"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 min-h-[44px] text-base md:text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                <label className="inline-flex items-start sm:items-center gap-3 font-body text-body-md text-on-surface cursor-pointer min-h-[44px]">
                  <input
                    type="checkbox"
                    checked={candBodyCam}
                    onChange={(e) => setCandBodyCam(e.target.checked)}
                    className="mt-0.5 sm:mt-0 rounded border-outline-variant text-secondary focus:ring-secondary w-5 h-5 shrink-0"
                  />
                  <span>
                    Applicant consents to Premium Edition shift body-camera
                    protocol &amp; training
                  </span>
                </label>

                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2 sm:gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="rounded-full border border-outline-variant px-gutter-lg min-h-[44px] py-2.5 font-label text-label-lg text-on-surface hover:bg-surface-container-low transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-primary px-gutter-lg min-h-[44px] py-2.5 font-label text-label-lg text-on-primary hover:bg-primary-container transition-colors"
                  >
                    Submit application
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Stage Filters + City + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 md:gap-gutter-md">
            <div className="flex overflow-x-auto no-scrollbar md:flex-wrap items-center gap-1 bg-surface-container p-1 rounded-lg">
              {STAGE_FILTERS.map((stage) => {
                const active = stageFilter === stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setStageFilter(stage)}
                    className={`px-gutter-md min-h-[40px] py-1.5 rounded-md font-label text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {stage}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <select
                value={pipelineCityFilter}
                onChange={(e) => setPipelineCityFilter(e.target.value)}
                aria-label="Filter applicants by town"
                className="rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-2 min-h-[44px] text-base md:text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="All">All Towns</option>
                {LANDING_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, city, or language..."
                  aria-label="Search worker applications"
                  className="w-full rounded-full bg-surface-container-lowest border border-outline-variant pl-10 pr-4 py-2 min-h-[44px] text-base md:text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Candidate Cards */}
          {filteredCandidates.length === 0 ? (
            <div className="rounded-lg bg-surface-container-lowest p-gutter-xl border border-outline-variant/50 text-center flex flex-col items-center gap-gutter-sm">
              <p className="font-title text-title-md text-on-surface">
                No applicants match this stage, town, or search filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setStageFilter('All');
                  setPipelineCityFilter('All');
                  setSearchQuery('');
                }}
                className="font-label text-label-sm text-primary hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-gutter-md">
              {filteredCandidates.map((cand) => {
                const hiredWorker = workers.find(
                  (w) => w.name === cand.name
                );

                return (
                  <article
                    key={cand.id}
                    className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm border border-outline-variant/50 flex flex-col gap-gutter-md"
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-gutter-md">
                      <div className="flex flex-col gap-gutter-xs">
                        <div className="flex flex-wrap items-center gap-gutter-sm">
                          <h3 className="font-title text-title-lg text-on-surface">
                            {cand.name}
                          </h3>
                          {renderStageBadge(cand.stage)}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 font-body text-body-sm text-on-surface-variant">
                          <span>{cand.locality}</span>
                          <span aria-hidden="true">·</span>
                          <span>{cand.role}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {cand.experienceYears} yrs exp
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{cand.languages}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-mono-sm">
                            Aadhaar {cand.aadhaarRef}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col md:items-end gap-0.5 shrink-0">
                        <span className="font-mono text-mono-sm text-on-surface">
                          {cand.phone}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          Applied {cand.appliedAt}
                        </span>
                      </div>
                    </div>

                    <p className="font-body text-body-md text-on-surface-variant">
                      {cand.bio}
                    </p>

                    {/* Verification Checklist Controls */}
                    <div className="pt-gutter-sm border-t border-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center gap-2 md:gap-gutter-md">
                      <label className="inline-flex items-center gap-2.5 min-h-[44px] font-label text-label-sm text-on-surface cursor-pointer">
                        <input
                          type="checkbox"
                          checked={cand.policeCheckPassed}
                          disabled={cand.stage === 'Hired'}
                          onChange={(e) =>
                            onUpdateCandidate(cand.id, {
                              policeCheckPassed: e.target.checked,
                            })
                          }
                          className="rounded border-outline-variant text-secondary focus:ring-secondary w-5 h-5 shrink-0"
                        />
                        <span>Police &amp; Aadhaar cleared</span>
                      </label>

                      <label className="inline-flex items-center gap-2.5 min-h-[44px] font-label text-label-sm text-on-surface cursor-pointer">
                        <input
                          type="checkbox"
                          checked={cand.referencesChecked}
                          disabled={cand.stage === 'Hired'}
                          onChange={(e) =>
                            onUpdateCandidate(cand.id, {
                              referencesChecked: e.target.checked,
                            })
                          }
                          className="rounded border-outline-variant text-secondary focus:ring-secondary w-5 h-5 shrink-0"
                        />
                        <span>2 neighbourhood references checked</span>
                      </label>

                      <label className="inline-flex items-center gap-2.5 min-h-[44px] font-label text-label-sm text-on-surface cursor-pointer">
                        <input
                          type="checkbox"
                          checked={cand.kitchenTrialPassed}
                          disabled={cand.stage === 'Hired'}
                          onChange={(e) =>
                            onUpdateCandidate(cand.id, {
                              kitchenTrialPassed: e.target.checked,
                            })
                          }
                          className="rounded border-outline-variant text-secondary focus:ring-secondary w-5 h-5 shrink-0"
                        />
                        <span>Kitchen hygiene trial passed</span>
                      </label>

                      <label className="inline-flex items-center gap-2.5 min-h-[44px] font-label text-label-sm text-on-surface cursor-pointer">
                        <input
                          type="checkbox"
                          checked={cand.bodyCamTrained}
                          disabled={cand.stage === 'Hired'}
                          onChange={(e) =>
                            onUpdateCandidate(cand.id, {
                              bodyCamTrained: e.target.checked,
                            })
                          }
                          className="rounded border-outline-variant text-secondary focus:ring-secondary w-5 h-5 shrink-0"
                        />
                        <span className="inline-flex items-center gap-1">
                          <Video
                            className="w-3.5 h-3.5 text-secondary"
                            aria-hidden="true"
                          />
                          Body-Cam certified
                        </span>
                      </label>
                    </div>

                    {stageWarning[cand.id] && (
                      <p
                        role="alert"
                        className="rounded-md bg-surface-variant px-gutter-md py-gutter-xs font-body text-body-sm text-primary"
                      >
                        {stageWarning[cand.id]}
                      </p>
                    )}

                    {/* Stage Actions */}
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 sm:gap-gutter-md pt-gutter-xs">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-gutter-sm">
                        {(cand.stage === 'Applied' ||
                          cand.stage === 'Background Check' ||
                          cand.stage === 'Kitchen Trial') && (
                          <button
                            type="button"
                            onClick={() => handleAdvanceStage(cand)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-xs rounded-full bg-primary px-gutter-lg min-h-[44px] py-2 font-label text-label-sm text-on-primary hover:bg-primary-container transition-colors"
                          >
                            <UserCheck className="w-4 h-4" aria-hidden="true" />
                            <span>
                              {cand.stage === 'Applied'
                                ? 'Start background check'
                                : cand.stage === 'Background Check'
                                  ? 'Advance to kitchen trial'
                                  : 'Approve & hire to roster'}
                            </span>
                          </button>
                        )}

                        {cand.stage === 'Hired' && hiredWorker && (
                          <button
                            type="button"
                            onClick={() => onBookWorker(hiredWorker)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-xs rounded-full bg-secondary px-gutter-lg min-h-[44px] py-2 font-label text-label-sm text-on-secondary hover:opacity-90 transition-opacity"
                          >
                            <span>Book {cand.name} for a household →</span>
                          </button>
                        )}

                        {cand.stage === 'Declined' && (
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateCandidate(cand.id, { stage: 'Applied' })
                            }
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-xs rounded-full border border-outline-variant bg-surface-container-low px-gutter-md min-h-[44px] py-2 font-label text-label-sm text-on-surface hover:bg-surface-container transition-colors"
                          >
                            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Reopen application</span>
                          </button>
                        )}
                      </div>

                      {cand.stage !== 'Hired' && cand.stage !== 'Declined' && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCandidate(cand.id, { stage: 'Declined' })
                          }
                          className="min-h-[44px] inline-flex items-center justify-center sm:justify-start font-label text-label-sm text-on-surface-variant hover:text-error transition-colors"
                        >
                          Decline applicant
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'roster' && (
        <div className="flex flex-col gap-gutter-lg">
          {/* Roster Filters & Sort Toolbar */}
          <div className="rounded-lg bg-surface-container-lowest border border-outline-variant/60 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={rosterCityFilter}
                onChange={(e) => setRosterCityFilter(e.target.value)}
                aria-label="Filter active workers by town"
                className="rounded-full bg-surface-container-low border border-outline-variant px-4 py-2 min-h-[42px] text-base md:text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="All">All Towns</option>
                {LANDING_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <select
                value={rosterSpecFilter}
                onChange={(e) =>
                  setRosterSpecFilter(e.target.value as 'All' | ServiceType)
                }
                aria-label="Filter active workers by service specialty"
                className="rounded-full bg-surface-container-low border border-outline-variant px-4 py-2 min-h-[42px] text-base md:text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="All">All Specialties</option>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.id}
                  </option>
                ))}
              </select>

              <select
                value={rosterSort}
                onChange={(e) => setRosterSort(e.target.value as RosterSort)}
                aria-label="Sort verified workers"
                className="rounded-full bg-surface-container-low border border-outline-variant px-4 py-2 min-h-[42px] text-base md:text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="rating">Sort: Highest Rated</option>
                <option value="shifts">Sort: Most Shifts</option>
                <option value="ontime">Sort: On-Time %</option>
              </select>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={rosterSearch}
                onChange={(e) => setRosterSearch(e.target.value)}
                placeholder="Search worker, dish, or language..."
                aria-label="Search active verified workers"
                className="w-full rounded-full bg-surface-container-low border border-outline-variant pl-10 pr-4 py-2 min-h-[42px] text-base md:text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {filteredRoster.length === 0 ? (
            <div className="rounded-lg bg-surface-container-lowest p-gutter-xl border border-outline-variant/50 text-center flex flex-col items-center gap-gutter-sm">
              <p className="font-title text-title-md text-on-surface">
                No verified workers match your roster filters
              </p>
              <button
                type="button"
                onClick={() => {
                  setRosterCityFilter('All');
                  setRosterSpecFilter('All');
                  setRosterSearch('');
                }}
                className="font-label text-label-sm text-primary hover:underline"
              >
                Reset roster filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
              {filteredRoster.map((worker) => {
                const latestReview = worker.reviews[0];
                return (
                  <article
                    key={worker.id}
                    className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-sm border border-outline-variant/60 flex flex-col justify-between gap-gutter-md hover:border-outline transition-colors"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-start gap-gutter-sm">
                        <ResilientImage
                          src={worker.avatarUrl}
                          alt={worker.name}
                          className="w-14 h-14 rounded-full object-cover shrink-0"
                          fallbackLabel={worker.name.slice(0, 2)}
                        />
                        <div className="flex flex-col min-w-0">
                          <h3 className="font-title text-title-lg text-on-surface truncate">
                            {worker.name}
                          </h3>
                          <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-secondary tabular-nums">
                            <Star
                              className="w-3.5 h-3.5 fill-secondary text-secondary shrink-0"
                              aria-hidden="true"
                            />
                            {worker.averageRating.toFixed(1)} ({worker.totalReviews}) ·{' '}
                            {worker.shiftsCompleted} shifts
                          </span>
                          <span className="font-body text-body-sm text-on-surface-variant truncate">
                            {worker.cities.join(', ')} · {worker.onTimeRate}% on-time
                          </span>
                        </div>
                      </div>

                      <p className="font-body text-body-sm text-on-surface-variant">
                        {worker.description}
                      </p>

                      <div className="flex flex-col gap-1 text-xs text-on-surface-variant font-body">
                        <span>
                          <strong className="text-on-surface">Dishes:</strong>{' '}
                          {worker.signatureDishes.join(', ')}
                        </span>
                        <span>
                          <strong className="text-on-surface">Languages:</strong>{' '}
                          {worker.languages.join(', ')} ·{' '}
                          <span className="font-mono text-mono-sm">
                            {worker.verificationId}
                          </span>
                        </span>
                      </div>

                      {latestReview && (
                        <div className="rounded-md bg-surface-container-low p-2.5 border border-outline-variant/40">
                          <div className="flex items-center justify-between gap-2 font-mono text-mono-sm text-secondary tabular-nums">
                            <span className="truncate text-on-surface">
                              {latestReview.reviewerName} ({latestReview.city})
                            </span>
                            <span className="shrink-0">{latestReview.rating}.0 ★</span>
                          </div>
                          <p className="font-body text-xs text-on-surface-variant mt-1 line-clamp-2">
                            &ldquo;{latestReview.comment}&rdquo;
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenRateModal(worker)}
                        className="rounded-full bg-surface-variant px-3.5 min-h-[42px] font-label text-label-sm text-primary hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap"
                      >
                        Rate &amp; Reviews
                      </button>
                      <button
                        type="button"
                        onClick={() => onBookWorker(worker)}
                        className="rounded-full bg-primary px-4 min-h-[42px] font-label text-label-sm text-on-primary hover:bg-primary-container transition-colors whitespace-nowrap"
                      >
                        Book Worker
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'contracts' && (
        <div className="flex flex-col gap-gutter-md">
          <label className="flex items-start gap-3 rounded-lg bg-surface-container-low p-4 sm:p-gutter-md border border-outline-variant cursor-pointer min-h-[44px]">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => onToggleTerms(e.target.checked)}
              className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary w-5 h-5 shrink-0"
            />
            <span className="font-body text-body-sm text-on-surface">
              Mandatory before converting a 3-day trial to monthly billing: I
              have read and accept the{' '}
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
          {hires.length === 0 ? (
            <div className="rounded-lg bg-surface-container-lowest p-gutter-xl border border-outline-variant/50 text-center flex flex-col items-center gap-gutter-md">
              <p className="font-title text-title-md text-on-surface">
                No active household hires yet
              </p>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="rounded-full bg-primary px-gutter-lg min-h-[44px] py-2.5 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors"
              >
                Hire your first worker
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-gutter-md">
              {hires.map((hire) => {
              const otherWorkers = workers.filter(
                (w) => w.name !== hire.workerName
              );
              const assignedWorkerObj =
                workers.find((w) => w.name === hire.workerName) || workers[0];
              const selectedReplacement =
                replacementDraft[hire.id] || otherWorkers[0]?.name || '';

              return (
                <article
                  key={hire.id}
                  className="rounded-lg bg-surface-container-lowest p-4 sm:p-gutter-lg shadow-sm border border-outline-variant/50 flex flex-col gap-gutter-md"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex flex-wrap items-center gap-gutter-sm">
                        <h3 className="font-title text-title-lg text-on-surface">
                          {hire.householdName}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-mono-sm ${
                            hire.status === 'Active Monthly'
                              ? 'bg-secondary-container text-on-secondary-container'
                              : hire.status === 'Replacement Requested'
                                ? 'bg-error-container text-on-error-container'
                                : 'bg-surface-variant text-on-surface-variant'
                          }`}
                        >
                          {hire.status.toUpperCase()}
                        </span>
                        <span className="font-mono text-mono-sm text-on-surface-variant">
                          {hire.id}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 font-body text-body-sm text-on-surface-variant">
                        <span>{hire.locality}</span>
                        <span aria-hidden="true">·</span>
                        <span>{hire.service}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{hire.shift}</span>
                        <span aria-hidden="true">·</span>
                        <span>{hire.edition} Edition</span>
                      </div>
                    </div>

                    <div className="flex flex-col md:items-end gap-0.5 shrink-0">
                      <span className="font-headline text-headline-md text-primary tabular-nums">
                        {formatINR(hire.monthlyRate)}
                        <span className="font-body text-body-sm text-on-surface-variant">
                          /mo
                        </span>
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        OTP: {hire.trialOtp}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-outline-variant">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Assigned worker
                      </span>
                      <span className="font-title text-title-md text-on-surface">
                        {hire.workerName} (
                        {assignedWorkerObj.averageRating.toFixed(1)} ★)
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Household contact &amp; address
                      </span>
                      <span className="font-body text-body-sm text-on-surface">
                        {hire.phone} · {hire.address}
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Care instructions
                      </span>
                      <span className="font-body text-body-sm text-on-surface">
                        {hire.notes || 'Standard daily household routine'}
                      </span>
                    </div>
                  </div>

                  {hire.status === 'Replacement Requested' &&
                    otherWorkers.length > 0 && (
                      <div className="rounded-md bg-surface-container-low p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm">
                          <label
                            htmlFor={`replace-${hire.id}`}
                            className="font-label text-label-sm text-on-surface whitespace-nowrap"
                          >
                            Assign backup worker:
                          </label>
                          <select
                            id={`replace-${hire.id}`}
                            value={selectedReplacement}
                            onChange={(e) =>
                              setReplacementDraft((prev) => ({
                                ...prev,
                                [hire.id]: e.target.value,
                              }))
                            }
                            className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-1.5 text-body-sm text-on-surface"
                          >
                            {otherWorkers.map((w) => (
                              <option key={w.id} value={w.name}>
                                {w.name} ({w.averageRating.toFixed(1)} ★ ·{' '}
                                {w.experience})
                              </option>
                            ))}
                          </select>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const matched = workers.find(
                              (w) => w.name === selectedReplacement
                            );
                            if (matched) {
                              onUpdateHire(hire.id, {
                                workerId: matched.id,
                                workerName: matched.name,
                                status: 'Active Monthly',
                              });
                            }
                          }}
                          className="rounded-full bg-primary px-gutter-md py-2 font-label text-label-sm text-on-primary hover:bg-primary-container transition-colors whitespace-nowrap"
                        >
                          Confirm backup assignment
                        </button>
                      </div>
                    )}

                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 sm:gap-gutter-md pt-gutter-xs">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-gutter-sm">
                      {hire.status === '3-Day Trial' && (
                        <button
                          type="button"
                          disabled={!termsAccepted}
                          onClick={() => {
                            if (!termsAccepted) return;
                            onUpdateHire(hire.id, { status: 'Active Monthly' });
                          }}
                          className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full px-gutter-lg min-h-[44px] py-2 font-label text-label-sm transition-opacity ${
                            termsAccepted
                              ? 'bg-secondary text-on-secondary hover:opacity-90'
                              : 'bg-surface-variant text-on-surface-variant opacity-60 cursor-not-allowed'
                          }`}
                        >
                          {!termsAccepted && (
                            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {termsAccepted
                              ? 'Approve trial & start monthly hire'
                              : 'Tick Terms above to buy monthly hire'}
                          </span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          onOpenRateModal(
                            assignedWorkerObj,
                            hire.householdName,
                            hire.locality.split(' — ')[0]
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-variant px-gutter-md min-h-[44px] py-2 font-label text-label-sm text-primary hover:bg-primary hover:text-on-primary transition-colors"
                      >
                        <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>
                          {hire.userRating
                            ? `Rated ${hire.userRating}.0 ★ · Update`
                            : 'Rate worker'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onInspectHireInPortal(hire)}
                        className="rounded-full border border-outline-variant bg-surface-container-low px-gutter-lg min-h-[44px] py-2 font-label text-label-sm text-on-surface hover:bg-surface-container transition-colors"
                      >
                        Open Safety Portal
                      </button>
                    </div>

                    {hire.status !== 'Replacement Requested' && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateHire(hire.id, {
                            status: 'Replacement Requested',
                          })
                        }
                        className="min-h-[44px] inline-flex items-center justify-center sm:justify-start font-label text-label-sm text-on-surface-variant hover:text-primary transition-colors"
                      >
                        Request{' '}
                        {hire.edition === 'Premium'
                          ? '2-hr priority'
                          : 'same-day'}{' '}
                        backup replacement
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
