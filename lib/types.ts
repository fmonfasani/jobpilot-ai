export type Seniority = 'Junior' | 'Mid' | 'Senior' | 'Staff' | 'Principal';
export type Modality = 'Remote' | 'Hybrid' | 'On-site';
export type Platform = 'LinkedIn' | 'Google Jobs' | 'Indeed' | 'Other';
export type ApplicationStatus = 'Encontrada' | 'Aplicada' | 'Entrevista' | 'En proceso' | 'Oferta' | 'Rechazo';

export interface SalaryDetected {
  currency: string;
  min?: number;
  max?: number;
  period?: 'month' | 'year';
  raw?: string;
}

export interface Job {
  id: string;
  sourceId: string;
  title: string;
  company: string;
  location: string;
  rawSalary?: string;
  technologies: string[];
  link: string;
  platform: Platform;
  detectedAt: Date;
  score: number;
  seniority: Seniority;
  stackBase: string;
  aiModels: string[];
  modality: Modality;
  geo: string;
  salaryDetected?: SalaryDetected;
  requirementsSummary: string;
  hiringSignals: string[];
  publishedAt?: Date;
}

export interface Application {
  id: string;
  jobId: string;
  job: Job;
  status: ApplicationStatus;
  appliedAt?: Date;
  notes?: string;
  updatedAt: Date;
}

export interface UserPreferences {
  location: string;
  salaryRange: { min: number; max: number; currency: string };
  stack: string[];
  roleType: string[];
  modality: Modality[];
}
