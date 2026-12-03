import { FormEvent, useEffect, useState } from 'react';
import { Star, X } from 'lucide-react';
import { LANDING_CITIES } from '../data/aanganData';
import { WorkerProfile, WorkerReview } from '../types/aangan';
import { ResilientImage } from './ResilientImage';

interface RateWorkerModalProps {
  worker: WorkerProfile;
  defaultReviewerName?: string;
  defaultCity?: string;
  onClose: () => void;
  onSubmitReview: (workerId: string, review: WorkerReview) => void;
}

function StarRow({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (next: number) => void;
  label: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-gutter-md py-1">
      <span className="font-label text-label-sm text-on-surface">{label}</span>
      <div className="flex items-center gap-1" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= value;
          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              aria-label={`${star} out of 5 stars for ${label}`}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container active:scale-95 transition-all"
            >
              <Star
                className={`w-6 h-6 sm:w-5 sm:h-5 ${
                  filled
                    ? 'fill-primary text-primary'
                    : 'text-outline-variant'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function RateWorkerModal({
  worker,
  defaultReviewerName = '',
  defaultCity = '',
  onClose,
  onSubmitReview,
}: RateWorkerModalProps) {
  const [rating, setRating] = useState(5);
  const [punctuality, setPunctuality] = useState(5);
  const [quality, setQuality] = useState(5);
  const [hygiene, setHygiene] = useState(5);
  const [cameraCompliance, setCameraCompliance] = useState(5);
  const [reviewerName, setReviewerName] = useState(defaultReviewerName);
  const [city, setCity] = useState(
    defaultCity || worker.cities[0] || 'Haldia'
  );
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const reviewCount = worker.reviews.length;
  const avgMetric = (key: 'punctuality' | 'quality' | 'hygiene' | 'cameraCompliance') => {
    if (reviewCount === 0) return worker.averageRating.toFixed(1);
    const sum = worker.reviews.reduce((acc, r) => acc + r[key], 0);
    return (sum / reviewCount).toFixed(1);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (reviewerName.trim().length < 2) {
      setError('Please enter your family or household name.');
      return;
    }
    if (comment.trim().length < 6) {
      setError('Please write a brief note about the shift experience.');
      return;
    }

    const newReview: WorkerReview = {
      id: `rev-${Date.now()}`,
      reviewerName: reviewerName.trim(),
      city: city.trim() || 'Haldia',
      rating,
      punctuality,
      quality,
      hygiene,
      cameraCompliance,
      comment: comment.trim(),
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      }),
    };

    onSubmitReview(worker.id, newReview);
    setSubmitted(true);
    setComment('');
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rate-modal-title"
    >
      <div className="bg-surface-container-lowest rounded-t-3xl sm:rounded-xl max-w-2xl w-full max-h-[92dvh] overflow-y-auto shadow-lg border border-outline-variant p-5 sm:p-gutter-xl pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-gutter-xl flex flex-col gap-gutter-lg">
        {/* Mobile Sheet Drag Handle */}
        <div
          aria-hidden="true"
          className="w-10 h-1.5 bg-outline-variant rounded-full mx-auto -mt-1 sm:hidden"
        />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
          <div className="flex items-center gap-3 sm:gap-gutter-md min-w-0">
            <ResilientImage
              src={worker.avatarUrl}
              alt={worker.name}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover shrink-0"
              fallbackLabel={worker.name.slice(0, 2)}
            />
            <div className="flex flex-col gap-0.5 min-w-0">
              <h2
                id="rate-modal-title"
                className="font-headline text-title-lg sm:text-headline-md text-on-surface truncate"
              >
                Rate &amp; Review {worker.name}
              </h2>
              <div className="flex flex-wrap items-center gap-2 font-mono text-mono-sm text-secondary tabular-nums">
                <span>{worker.averageRating.toFixed(1)} ★</span>
                <span aria-hidden="true">·</span>
                <span>{worker.totalReviews} family reviews</span>
                <span aria-hidden="true">·</span>
                <span>{worker.shiftsCompleted} shifts</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close rating dialog"
            className="w-11 h-11 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Rating Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="rounded-lg bg-surface-container-low p-gutter-md flex flex-col gap-gutter-sm border border-outline-variant/50">
            <StarRow
              label="Overall Shift Rating"
              value={rating}
              onChange={setRating}
            />
            <div className="border-t border-outline-variant/60 pt-gutter-sm flex flex-col gap-gutter-xs">
              <StarRow
                label="Punctuality & OTP Check-in"
                value={punctuality}
                onChange={setPunctuality}
              />
              <StarRow
                label="Cooking / Cleaning Quality"
                value={quality}
                onChange={setQuality}
              />
              <StarRow
                label="Kitchen & Home Hygiene"
                value={hygiene}
                onChange={setHygiene}
              />
              <StarRow
                label="Body-Cam & Safety Protocol"
                value={cameraCompliance}
                onChange={setCameraCompliance}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="revName"
                className="font-label text-label-sm text-on-surface-variant"
              >
                Your family / household name
              </label>
              <input
                id="revName"
                type="text"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="e.g. Verma Family"
                className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 min-h-[44px] text-base md:text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="revCity"
                className="font-label text-label-sm text-on-surface-variant"
              >
                City
              </label>
              <select
                id="revCity"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 min-h-[44px] text-base md:text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {LANDING_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="revComment"
              className="font-label text-label-sm text-on-surface-variant"
            >
              Shift feedback &amp; review
            </label>
            <textarea
              id="revComment"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share punctuality, food quality, cleanliness, or body-camera adherence..."
              className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 text-base md:text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-md bg-error-container px-gutter-md py-gutter-xs font-body text-body-sm text-on-error-container"
            >
              {error}
            </p>
          )}

          {submitted && (
            <p
              role="status"
              className="rounded-md bg-secondary-container px-gutter-md py-gutter-xs font-body text-body-sm text-on-secondary-container"
            >
              Thank you! Your {rating}-star review has been saved to{' '}
              {worker.name}&apos;s verified profile.
            </p>
          )}

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-gutter-sm">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-outline-variant px-gutter-lg min-h-[48px] sm:min-h-[44px] py-2.5 font-label text-label-sm text-on-surface hover:bg-surface-container-low transition-colors"
            >
              Close
            </button>
            <button
              type="submit"
              className="rounded-full bg-primary px-gutter-lg min-h-[48px] sm:min-h-[44px] py-2.5 font-label text-label-sm text-on-primary hover:bg-primary-container transition-colors"
            >
              Submit worker rating
            </button>
          </div>
        </form>

        {/* Recent Family Reviews */}
        <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-surface">
            Verified performance breakdown &amp; reviews ({worker.reviews.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-md bg-surface-container-low p-3 border border-outline-variant/50 tabular-nums">
            <div className="flex flex-col">
              <span className="font-body text-xs text-on-surface-variant">
                Punctuality
              </span>
              <span className="font-mono text-mono-sm font-semibold text-on-surface">
                {avgMetric('punctuality')} / 5
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-body text-xs text-on-surface-variant">
                Quality
              </span>
              <span className="font-mono text-mono-sm font-semibold text-on-surface">
                {avgMetric('quality')} / 5
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-body text-xs text-on-surface-variant">
                Hygiene
              </span>
              <span className="font-mono text-mono-sm font-semibold text-on-surface">
                {avgMetric('hygiene')} / 5
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-body text-xs text-on-surface-variant">
                Cam Protocol
              </span>
              <span className="font-mono text-mono-sm font-semibold text-on-surface">
                {avgMetric('cameraCompliance')} / 5
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            {worker.reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-md bg-surface-container-low p-gutter-md flex flex-col gap-1 border border-outline-variant/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-2 font-label text-label-sm text-on-surface">
                    <span>{rev.reviewerName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-on-surface-variant">{rev.city}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-on-surface-variant">{rev.date}</span>
                  </div>
                  <span className="font-mono text-mono-sm text-secondary font-bold tabular-nums">
                    {rev.rating}.0 ★
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {rev.comment}
                </p>
                <div className="flex flex-wrap gap-3 pt-1 font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  <span>Punctuality {rev.punctuality}/5</span>
                  <span>Quality {rev.quality}/5</span>
                  <span>Hygiene {rev.hygiene}/5</span>
                  <span>Cam {rev.cameraCompliance}/5</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
