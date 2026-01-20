export type ApplicationStatus = 'not_applied' | 'applied' | 'oa' | 'interview' | 'rejected' | 'offer';

export interface InternshipApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  applicationDate: string | null;
  status: ApplicationStatus;
  notes: string;
  url?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InternshipPosting {
  id: string;
  company: string;
  role: string;
  location: string;
  url: string;
  datePosted: string;
  isNew: boolean;
}

export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  not_applied: '#666666',
  applied: '#3b82f6',
  oa: '#f59e0b',
  interview: '#8b5cf6',
  rejected: '#ef4444',
  offer: '#22c55e',
};

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  not_applied: 'Not Applied',
  applied: 'Applied',
  oa: 'OA',
  interview: 'Interview',
  rejected: 'Rejected',
  offer: 'Offer',
};
