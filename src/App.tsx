import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { RateWorkerModal } from './components/RateWorkerModal';
import { LandingPage } from './pages/LandingPage';
import { ComparisonPage } from './pages/ComparisonPage';
import { BookingPage } from './pages/BookingPage';
import { HiringHubPage } from './pages/HiringHubPage';
import { SafetyPortalPage } from './pages/SafetyPortalPage';
import { TermsPage } from './pages/TermsPage';
import {
  APP_IMAGES,
  INITIAL_CANDIDATES,
  INITIAL_HIRES,
  INITIAL_WORKERS,
  SERVICE_OPTIONS,
  getCityLocality,
} from './data/aanganData';
import {
  BookingConfig,
  CandidateApplication,
  HouseholdHire,
  PageRoute,
  WorkerProfile,
  WorkerReview,
} from './types/aangan';

const STORAGE_KEYS = {
  workers: 'aangan_workers_purba_medinipur_v1',
  candidates: 'aangan_candidates_purba_medinipur_v1',
  hires: 'aangan_hires_purba_medinipur_v1',
};

const INITIAL_BOOKING: BookingConfig = {
  locality: 'Haldia — Durgachak',
  shift: '07:30 AM – 09:30 AM',
  service: 'Cooking + Cleaning',
  edition: 'Premium',
  workerName: 'Mousumi Chatterjee',
  acceptedTerms: false,
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [focusClauseNumber, setFocusClauseNumber] = useState<number | null>(
    null
  );
  const [workers, setWorkers] = useState<WorkerProfile[]>(() =>
    loadStored(STORAGE_KEYS.workers, INITIAL_WORKERS)
  );
  const [candidates, setCandidates] = useState<CandidateApplication[]>(() =>
    loadStored(STORAGE_KEYS.candidates, INITIAL_CANDIDATES)
  );
  const [hires, setHires] = useState<HouseholdHire[]>(() =>
    loadStored(STORAGE_KEYS.hires, INITIAL_HIRES)
  );

  const [termsAccepted, setTermsAccepted] = useState<boolean>(false);
  const [bookingDraft, setBookingDraft] =
    useState<BookingConfig>(INITIAL_BOOKING);
  const [activeBooking, setActiveBooking] =
    useState<BookingConfig>(INITIAL_BOOKING);

  const [ratingTarget, setRatingTarget] = useState<{
    workerId: string;
    defaultReviewerName?: string;
    defaultCity?: string;
  } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.workers, JSON.stringify(workers));
    } catch {
      // Ignore storage quota issues
    }
  }, [workers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.candidates,
        JSON.stringify(candidates)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [candidates]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.hires, JSON.stringify(hires));
    } catch {
      // Ignore storage quota issues
    }
  }, [hires]);

  const handleNavigate = (page: PageRoute, focusClause?: number) => {
    setFocusClauseNumber(focusClause ?? null);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTerms = (accepted: boolean) => {
    setTermsAccepted(accepted);
    setBookingDraft((prev) => ({ ...prev, acceptedTerms: accepted }));
  };

  const handleSelectBookingPreset = (preset: Partial<BookingConfig>) => {
    setBookingDraft((prev) => ({ ...prev, ...preset }));
  };

  const handleUpdateBooking = (next: Partial<BookingConfig>) => {
    if (typeof next.acceptedTerms === 'boolean') {
      setTermsAccepted(next.acceptedTerms);
    }
    setBookingDraft((prev) => ({ ...prev, ...next }));
  };

  const handleConfirmBooking = (confirmed: BookingConfig): string => {
    if (!termsAccepted || !confirmed.acceptedTerms) {
      return '';
    }
    setBookingDraft(confirmed);
    setActiveBooking(confirmed);

    const matchedWorker =
      workers.find((w) => w.name === confirmed.workerName) || workers[0];
    const svc =
      SERVICE_OPTIONS.find((s) => s.id === confirmed.service) ||
      SERVICE_OPTIONS[0];
    const monthlyRate =
      confirmed.edition === 'Premium' ? svc.pricePremium : svc.priceClassical;

    const newHireId = `HIRE-${Math.floor(1050 + Math.random() * 8900)}`;
    const newHire: HouseholdHire = {
      id: newHireId,
      householdName: confirmed.householdName || 'Household Trial',
      phone: confirmed.phone || '+91 98000 00000',
      address: confirmed.address || confirmed.locality,
      notes: confirmed.notes || '',
      locality: confirmed.locality,
      shift: confirmed.shift,
      service: confirmed.service,
      edition: confirmed.edition,
      workerId: matchedWorker.id,
      workerName: matchedWorker.name,
      monthlyRate,
      trialOtp: confirmed.trialOtp || '4829',
      status: '3-Day Trial',
      startDate: confirmed.startDate || '2026-12-04',
      createdAt: 'Just now',
    };

    setHires((prev) => [newHire, ...prev]);
    return newHireId;
  };

  const handleAddCandidate = (candidate: CandidateApplication) => {
    setCandidates((prev) => [candidate, ...prev]);
  };

  const handleUpdateCandidate = (
    id: string,
    patch: Partial<CandidateApplication>
  ) => {
    setCandidates((prev) =>
      prev.map((cand) => (cand.id === id ? { ...cand, ...patch } : cand))
    );
  };

  const handleHireCandidate = (cand: CandidateApplication) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === cand.id ? { ...c, stage: 'Hired' } : c))
    );

    const cityCode = cand.city.slice(0, 3).toUpperCase();
    const numericSuffix = String(Math.floor(100 + Math.random() * 899));
    const avatarPool = [
      APP_IMAGES.workerFemale1,
      APP_IMAGES.workerFemale2,
      APP_IMAGES.workerMale1,
    ];
    const pickedAvatar = avatarPool[workers.length % avatarPool.length];

    const newWorker: WorkerProfile = {
      id: `worker-${cand.id}`,
      name: cand.name,
      averageRating: 4.9,
      totalReviews: 1,
      shiftsCompleted: 12,
      onTimeRate: 99,
      experience: `${cand.experienceYears} yrs exp`,
      description: `${cand.bio} Speaks ${cand.languages}.`,
      avatarUrl: pickedAvatar,
      deviceId: `CAM-${cityCode}-${numericSuffix}`,
      checkInTime: '07:30 AM',
      cities: [cand.city],
      specialties: [cand.role],
      signatureDishes: ['Homestyle Dal & Roti', 'Seasonal Sabzi'],
      languages: cand.languages.split(',').map((l) => l.trim()),
      verificationId: `${cityCode}-${numericSuffix}01`,
      policeVerified: cand.policeCheckPassed,
      aadhaarVerified: true,
      bodyCamCertified: cand.bodyCamTrained,
      reviews: [
        {
          id: `rev-init-${cand.id}`,
          reviewerName: 'Aangan Kitchen Trial Panel',
          city: cand.city,
          rating: 5,
          punctuality: 5,
          quality: 5,
          hygiene: 5,
          cameraCompliance: cand.bodyCamTrained ? 5 : 4,
          comment: `Cleared ${cand.city} kitchen hygiene evaluation and background verification.`,
          date: 'Today',
        },
      ],
    };

    setWorkers((prev) => {
      if (prev.some((w) => w.name === newWorker.name)) return prev;
      return [...prev, newWorker];
    });
  };

  const handleUpdateHire = (id: string, patch: Partial<HouseholdHire>) => {
    setHires((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...patch } : h))
    );
  };

  const handleInspectHireInPortal = (hire: HouseholdHire) => {
    setActiveBooking({
      locality: hire.locality,
      shift: hire.shift,
      service: hire.service,
      edition: hire.edition,
      workerName: hire.workerName,
      householdName: hire.householdName,
      trialOtp: hire.trialOtp,
    });
    handleNavigate('safety');
  };

  const handleBookWorkerFromHub = (worker: WorkerProfile) => {
    const cityLocality = getCityLocality(worker.cities[0] || 'Haldia');
    setBookingDraft((prev) => ({
      ...prev,
      locality: cityLocality,
      service: worker.specialties[0] || prev.service,
      workerName: worker.name,
      edition: worker.bodyCamCertified ? 'Premium' : 'Classical',
    }));
    handleNavigate('booking');
  };

  const handleOpenRateModal = (
    worker: WorkerProfile,
    defaultReviewerName?: string,
    defaultCity?: string
  ) => {
    setRatingTarget({
      workerId: worker.id,
      defaultReviewerName,
      defaultCity,
    });
  };

  const handleSubmitReview = (workerId: string, review: WorkerReview) => {
    setWorkers((prev) =>
      prev.map((w) => {
        if (w.id !== workerId) return w;
        const nextTotal = w.totalReviews + 1;
        const nextAvg =
          (w.averageRating * w.totalReviews + review.rating) / nextTotal;
        return {
          ...w,
          averageRating: Math.round(nextAvg * 10) / 10,
          totalReviews: nextTotal,
          reviews: [review, ...w.reviews],
        };
      })
    );

    setHires((prev) =>
      prev.map((h) =>
        h.workerId === workerId ? { ...h, userRating: review.rating } : h
      )
    );
  };

  const activeRatingWorker = ratingTarget
    ? workers.find((w) => w.id === ratingTarget.workerId) || null
    : null;

  return (
    <Layout currentPage={currentPage} onNavigate={(p) => handleNavigate(p)}>
      {currentPage === 'home' && (
        <LandingPage
          workers={workers}
          termsAccepted={termsAccepted}
          onToggleTerms={handleToggleTerms}
          onNavigate={handleNavigate}
          onSelectBookingPreset={handleSelectBookingPreset}
          onOpenRateModal={(w) => handleOpenRateModal(w)}
        />
      )}
      {currentPage === 'comparison' && (
        <ComparisonPage
          termsAccepted={termsAccepted}
          onToggleTerms={handleToggleTerms}
          onNavigate={handleNavigate}
          onSelectBookingPreset={handleSelectBookingPreset}
        />
      )}
      {currentPage === 'booking' && (
        <BookingPage
          booking={bookingDraft}
          workers={workers}
          termsAccepted={termsAccepted}
          onToggleTerms={handleToggleTerms}
          onUpdateBooking={handleUpdateBooking}
          onConfirmBooking={handleConfirmBooking}
          onOpenRateModal={(w) => handleOpenRateModal(w)}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'hiring' && (
        <HiringHubPage
          candidates={candidates}
          workers={workers}
          hires={hires}
          termsAccepted={termsAccepted}
          onToggleTerms={handleToggleTerms}
          onAddCandidate={handleAddCandidate}
          onUpdateCandidate={handleUpdateCandidate}
          onHireCandidate={handleHireCandidate}
          onUpdateHire={handleUpdateHire}
          onInspectHireInPortal={handleInspectHireInPortal}
          onBookWorker={handleBookWorkerFromHub}
          onOpenRateModal={handleOpenRateModal}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'safety' && (
        <SafetyPortalPage
          activeBooking={activeBooking}
          workers={workers}
          onOpenRateModal={handleOpenRateModal}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'terms' && (
        <TermsPage
          focusClauseNumber={focusClauseNumber}
          onNavigate={handleNavigate}
        />
      )}

      {activeRatingWorker && ratingTarget && (
        <RateWorkerModal
          worker={activeRatingWorker}
          defaultReviewerName={ratingTarget.defaultReviewerName}
          defaultCity={ratingTarget.defaultCity}
          onClose={() => setRatingTarget(null)}
          onSubmitReview={handleSubmitReview}
        />
      )}
    </Layout>
  );
}
