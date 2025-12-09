import { Job, Application } from './types';

export const mockJobs: Job[] = [
  {
    id: '1',
    sourceId: 'LI-001',
    title: 'Senior Full-Stack Engineer (AI/LLM)',
    company: 'TechCorp AI',
    location: 'Remote LATAM',
    rawSalary: 'USD 4000-6000/month',
    technologies: ['React', 'Node.js', 'TypeScript', 'OpenAI', 'Python'],
    link: 'https://linkedin.com/jobs/1',
    platform: 'LinkedIn',
    detectedAt: new Date('2025-12-08'),
    score: 92,
    seniority: 'Senior',
    stackBase: 'React + Node + AI',
    aiModels: ['OpenAI', 'Anthropic'],
    modality: 'Remote',
    geo: 'Remote LATAM',
    salaryDetected: { currency: 'USD', min: 4000, max: 6000, period: 'month' },
    requirementsSummary: '5+ años, experiencia con LLMs, arquitectura escalable',
    hiringSignals: ['Startup', 'Equipo chico', 'Crecimiento rápido'],
    publishedAt: new Date('2025-12-07')
  },
  {
    id: '2',
    sourceId: 'GJ-002',
    title: 'Backend Developer - FastAPI & AI',
    company: 'DataFlow Inc',
    location: 'Buenos Aires, Argentina',
    rawSalary: 'ARS 1.500.000-2.000.000',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'LangChain'],
    link: 'https://google.com/jobs/2',
    platform: 'Google Jobs',
    detectedAt: new Date('2025-12-08'),
    score: 85,
    seniority: 'Mid',
    stackBase: 'Python + FastAPI + AI',
    aiModels: ['OpenAI'],
    modality: 'Hybrid',
    geo: 'CABA, AR',
    salaryDetected: { currency: 'ARS', min: 1500000, max: 2000000, period: 'month' },
    requirementsSummary: '3+ años backend, experiencia con APIs y IA',
    hiringSignals: ['Equipo consolidado'],
    publishedAt: new Date('2025-12-06')
  }
];

export const mockApplications: Application[] = [
  {
    id: 'app-1',
    jobId: '1',
    job: mockJobs[0],
    status: 'Aplicada',
    appliedAt: new Date('2025-12-08'),
    notes: 'Envié CV personalizado',
    updatedAt: new Date('2025-12-08')
  }
];

export const mockStats = {
  jobsFoundToday: 12,
  activeApplications: 5,
  interviews: 2,
  offers: 0
};
