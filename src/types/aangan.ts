export type PageRoute =
  | 'home'
  | 'comparison'
  | 'booking'
  | 'hiring'
  | 'safety'
  | 'terms';

export type EditionType = 'Classical' | 'Premium';

export type ServiceType = 'Cooking + Cleaning' | 'Daily Cooking' | 'Daily Cleaning';

export type HiringStage =
  | 'Applied'
  | 'Background Check'
  | 'Kitchen Trial'
  | 'Hired'
  | 'Declined';

export type HireContractStatus =
  | '3-Day Trial'
  | 'Active Monthly'
  | 'Replacement Requested';

export interface WorkerReview {
  id: string;
  reviewerName: string;
  city: string;
  rating: number;
  punctuality: number;
  quality: number;
  hygiene: number;
  cameraCompliance: number;
  comment: string;
  date: string;
}

export interface WorkerProfile {
  id: string;
  name: string;
  averageRating: number;
  totalReviews: number;
  shiftsCompleted: number;
  onTimeRate: number;
  experience: string;
  description: string;
  avatarUrl: string;
  deviceId: string;
  checkInTime: string;
  cities: string[];
  specialties: ServiceType[];
  signatureDishes: string[];
  languages: string[];
  verificationId: string;
  policeVerified: boolean;
  aadhaarVerified: boolean;
  bodyCamCertified: boolean;
  reviews: WorkerReview[];
}

export interface CityCoverage {
  city: string;
  locality: string;
  activeWorkers: number;
  monthlyShifts: number;
  avgResponseMins: number;
  avgRating: number;
}

export interface ServiceOption {
  id: ServiceType;
  shortTitle: string;
  comparisonTabLabel: string;
  subtitle: string;
  priceClassical: number;
  pricePremium: number;
}

export interface BookingConfig {
  locality: string;
  shift: string;
  service: ServiceType;
  edition: EditionType;
  workerName: string;
  householdName?: string;
  phone?: string;
  address?: string;
  notes?: string;
  startDate?: string;
  acceptedTerms?: boolean;
  confirmedAt?: string;
  trialOtp?: string;
}

export interface CandidateApplication {
  id: string;
  name: string;
  phone: string;
  city: string;
  locality: string;
  role: ServiceType;
  experienceYears: number;
  languages: string;
  bio: string;
  aadhaarRef: string;
  policeCheckPassed: boolean;
  referencesChecked: boolean;
  kitchenTrialPassed: boolean;
  bodyCamTrained: boolean;
  stage: HiringStage;
  appliedAt: string;
}

export interface HouseholdHire {
  id: string;
  householdName: string;
  phone: string;
  address: string;
  notes: string;
  locality: string;
  shift: string;
  service: ServiceType;
  edition: EditionType;
  workerId: string;
  workerName: string;
  monthlyRate: number;
  trialOtp: string;
  status: HireContractStatus;
  startDate: string;
  createdAt: string;
  userRating?: number;
}

export interface ShiftTask {
  id: string;
  title: string;
  meta: string;
  completed: boolean;
}

export interface ArchiveClip {
  id: string;
  title: string;
  meta: string;
  duration: string;
  deviceId: string;
  status: string;
  saved: boolean;
  videoUrl?: string;
  posterUrl?: string;
}

export interface SampleShiftVideo {
  id: string;
  label: string;
  title: string;
  cityHub: string;
  deviceId: string;
  duration: string;
  videoUrl: string;
  posterUrl: string;
}

export interface PrivacyEvent {
  id: string;
  description: string;
  timestamp: string;
  type: 'activation' | 'shutoff' | 'consent' | 'ai-training';
}

export interface TermsClause {
  number: number;
  chapter: string;
  title: string;
  body: string;
  isHighlighted?: boolean;
}
