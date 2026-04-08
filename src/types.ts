export type SeniorityLevel = 'Senior' | 'Staff' | 'Principal' | 'Engineering Lead';

export type Department = 'Systems & Infra' | 'AI & ML Platform' | 'Backend & Distributed' | 'Frontend & Design Systems' | 'Security & DevOps';

export type WorkMode = 'Remote-First' | 'Hybrid' | 'On-Site';

export type Region = 'Worldwide' | 'US & Canada' | 'Europe' | 'Asia-Pacific';

export interface Company {
  id: string;
  name: string;
  logoUrl?: string;
  logoBgColor: string;
  logoInitials: string;
  website: string;
  headline: string;
  size: string; // e.g. "150-300 employees"
  stage: string; // e.g. "Series C ($85M raised)"
  location: string;
  about: string;
  techStackSummary: string[];
  engineeringCulture: string[];
  glassdoorRating?: number;
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  department: Department;
  seniority: SeniorityLevel;
  workMode: WorkMode;
  location: string;
  region: Region;
  salaryMin: number; // in USD thousands e.g. 210
  salaryMax: number; // in USD thousands e.g. 280
  equityRange?: string; // e.g. "0.15% - 0.35%"
  bonusRange?: string; // e.g. "15% - 25% annual"
  tags: string[]; // e.g. ["Rust", "eBPF", "Kubernetes", "Linux Kernel"]
  postedAt: string; // ISO date string or relative text like "2d ago"
  postedTimestamp: number; // unix timestamp for sorting
  isFeatured?: boolean;
  featuredBadge?: string;
  
  // Detailed role spec
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHaves: string[];
  teamInfo: {
    teamSize: string;
    onCallRotation: string;
    reportTo: string;
  };
  interviewProcess: string[];
  hiringManager: {
    name: string;
    role: string;
    note: string;
    avatarInitials: string;
    avatarColor: string;
    linkedInUrl?: string;
  };
  screeningQuestions: string[];
}

export interface FilterState {
  searchQuery: string;
  department: Department | 'All';
  workMode: WorkMode | 'All';
  region: Region | 'All';
  seniority: SeniorityLevel | 'All';
  minSalary: number; // e.g. 0, 150, 200, 250, 300
  selectedTag: string | null;
  sortBy: 'latest' | 'salary_desc' | 'company_alpha';
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  fullName: string;
  email: string;
  phone?: string;
  linkedinUrl: string;
  githubUrl: string;
  expectedSalary: string;
  resumeFileName?: string;
  screeningAnswers: Record<string, string>;
  submittedAt: string;
  status: 'Submitted' | 'Under Review' | 'Interview Scheduled' | 'Archived';
}

export interface NewJobSubmission {
  title: string;
  companyName: string;
  companyWebsite: string;
  department: Department;
  seniority: SeniorityLevel;
  workMode: WorkMode;
  location: string;
  region: Region;
  salaryMin: number;
  salaryMax: number;
  equityRange: string;
  tags: string[];
  summary: string;
  requirements: string;
  hiringManagerName: string;
  hiringManagerRole: string;
  contactEmail: string;
}
