import React, { useState, useEffect, useMemo } from 'react';
import { Job, FilterState, JobApplication } from './types';
import { INITIAL_JOBS } from './data/mockJobs';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { JobTable } from './components/JobTable';
import { JobDetailModal } from './components/JobDetailModal';
import { ApplyModal } from './components/ApplyModal';
import { PostJobModal } from './components/PostJobModal';
import { SavedJobsDrawer } from './components/SavedJobsDrawer';
import { BrandStorySection } from './components/BrandStorySection';
import { Footer } from './components/Footer';

const INITIAL_FILTERS: FilterState = {
  searchQuery: '',
  department: 'All',
  workMode: 'All',
  region: 'All',
  seniority: 'All',
  minSalary: 0,
  selectedTag: null,
  sortBy: 'latest',
};

export default function App() {
  // Master Job List (Initial + Custom posted jobs)
  const [jobs, setJobs] = useState<Job[]>(() => {
    try {
      const storedCustom = localStorage.getItem('craftroles_custom_jobs');
      if (storedCustom) {
        const customJobs: Job[] = JSON.parse(storedCustom);
        return [...customJobs, ...INITIAL_JOBS];
      }
    } catch (err) {
      console.error('Error loading custom jobs from localStorage:', err);
    }
    return INITIAL_JOBS;
  });

  // Saved / Bookmarked Job IDs
  const [savedJobIds, setSavedJobIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem('craftroles_saved_jobs');
      if (stored) {
        return new Set(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Error reading saved jobs:', err);
    }
    return new Set();
  });

  // Submitted Applications
  const [applications, setApplications] = useState<JobApplication[]>(() => {
    try {
      const stored = localStorage.getItem('craftroles_applications');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (err) {
      console.error('Error reading applications:', err);
    }
    return [];
  });

  // Filters State
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);

  // Modal / Drawer States
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const [applyingJob, setApplyingJob] = useState<Job | null>(null);
  const [isApplyOpen, setIsApplyOpen] = useState(false);

  const [isPostJobOpen, setIsPostJobOpen] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [showBrandManifesto, setShowBrandManifesto] = useState(false);

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('craftroles_saved_jobs', JSON.stringify(Array.from(savedJobIds)));
    } catch (e) {
      console.error('Error storing saved jobs:', e);
    }
  }, [savedJobIds]);

  useEffect(() => {
    try {
      localStorage.setItem('craftroles_applications', JSON.stringify(applications));
    } catch (e) {
      console.error('Error storing applications:', e);
    }
  }, [applications]);

  // Derived set of applied Job IDs
  const appliedJobIds = useMemo(() => {
    return new Set(applications.map((app) => app.jobId));
  }, [applications]);

  // Filter Handler
  const handleFilterChange = (updated: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const hasActiveFilters = useMemo(() => {
    return (
      filters.searchQuery !== '' ||
      filters.department !== 'All' ||
      filters.workMode !== 'All' ||
      filters.region !== 'All' ||
      filters.seniority !== 'All' ||
      filters.minSalary !== 0 ||
      filters.selectedTag !== null
    );
  }, [filters]);

  // Saved Job Toggle Handler
  const handleToggleSave = (jobId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedJobIds((prev) => {
      const updated = new Set(prev);
      if (updated.has(jobId)) {
        updated.delete(jobId);
      } else {
        updated.add(jobId);
      }
      return updated;
    });
  };

  // Add Custom Job
  const handleAddJob = (newJob: Job) => {
    setJobs((prev) => [newJob, ...prev]);
    try {
      const storedCustom = localStorage.getItem('craftroles_custom_jobs');
      const customJobs: Job[] = storedCustom ? JSON.parse(storedCustom) : [];
      localStorage.setItem('craftroles_custom_jobs', JSON.stringify([newJob, ...customJobs]));
    } catch (e) {
      console.error('Error saving custom job:', e);
    }
  };

  // Submit Application
  const handleSubmitApplication = (app: JobApplication) => {
    setApplications((prev) => [app, ...prev]);
  };

  // Filtered & Sorted Jobs
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Search query
      if (filters.searchQuery.trim() !== '') {
        const q = filters.searchQuery.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(q);
        const matchesCompany = job.company.name.toLowerCase().includes(q);
        const matchesSummary = job.summary.toLowerCase().includes(q);
        const matchesTags = job.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCompany && !matchesSummary && !matchesTags) {
          return false;
        }
      }

      // Department
      if (filters.department !== 'All' && job.department !== filters.department) {
        return false;
      }

      // Work Mode
      if (filters.workMode !== 'All' && job.workMode !== filters.workMode) {
        return false;
      }

      // Region
      if (filters.region !== 'All' && job.region !== filters.region) {
        return false;
      }

      // Seniority
      if (filters.seniority !== 'All' && job.seniority !== filters.seniority) {
        return false;
      }

      // Salary Floor
      if (filters.minSalary > 0 && job.salaryMin < filters.minSalary) {
        return false;
      }

      // Tech Tag
      if (filters.selectedTag && !job.tags.includes(filters.selectedTag)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'salary_desc') {
        return b.salaryMax - a.salaryMax;
      }
      if (filters.sortBy === 'company_alpha') {
        return a.company.name.localeCompare(b.company.name);
      }
      // default: latest
      return b.postedTimestamp - a.postedTimestamp;
    });
  }, [jobs, filters]);

  // Saved Jobs objects
  const savedJobsList = useMemo(() => {
    return jobs.filter((j) => savedJobIds.has(j.id));
  }, [jobs, savedJobIds]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      
      {/* Top Header */}
      <Header
        totalJobsCount={jobs.length}
        filteredJobsCount={filteredJobs.length}
        savedCount={savedJobIds.size}
        appliedCount={applications.length}
        onOpenSavedDrawer={() => setIsSavedDrawerOpen(true)}
        onOpenPostJobModal={() => setIsPostJobOpen(true)}
        onOpenBrandStory={() => setShowBrandManifesto((prev) => !prev)}
        onResetFilters={handleResetFilters}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
        
        {/* Sticky Multi-Facet Filter Bar */}
        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {/* Optional Brand Story Accordion */}
        {showBrandManifesto && (
          <div className="mt-4">
            <BrandStorySection />
          </div>
        )}

        {/* Job Listings Table */}
        <JobTable
          jobs={filteredJobs}
          savedJobIds={savedJobIds}
          appliedJobIds={appliedJobIds}
          onSelectJob={(job) => {
            setSelectedJob(job);
            setIsDetailOpen(true);
          }}
          onApplyJob={(job) => {
            setApplyingJob(job);
            setIsApplyOpen(true);
          }}
          onToggleSave={handleToggleSave}
          onResetFilters={handleResetFilters}
        />

        {/* Brand Curation Guarantee Banner */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 my-8 text-center shadow-2xs space-y-3">
          <h3 className="text-xl font-extrabold text-slate-900">
            Know an Exceptional Staff Role with Verified Salary Transparency?
          </h3>
          <p className="text-slate-600 text-sm max-w-2xl mx-auto">
            CraftRoles manually reviews engineering roles submitted by leads and founders. Every listed position guarantees explicit base salary ranges, direct contact info, and 0% recruiter markup.
          </p>
          <div>
            <button
              onClick={() => setIsPostJobOpen(true)}
              className="px-5 py-2.5 bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              Submit a Position for Verification
            </button>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer
        onOpenManifesto={() => {
          setShowBrandManifesto(true);
          window.scrollTo({ top: 300, behavior: 'smooth' });
        }}
        onOpenPostJob={() => setIsPostJobOpen(true)}
        onResetFilters={handleResetFilters}
      />

      {/* Modals & Drawers */}
      <JobDetailModal
        job={selectedJob}
        isOpen={isDetailOpen}
        isSaved={selectedJob ? savedJobIds.has(selectedJob.id) : false}
        isApplied={selectedJob ? appliedJobIds.has(selectedJob.id) : false}
        onClose={() => {
          setIsDetailOpen(false);
          setSelectedJob(null);
        }}
        onApply={(job) => {
          setApplyingJob(job);
          setIsApplyOpen(true);
        }}
        onToggleSave={handleToggleSave}
      />

      <ApplyModal
        job={applyingJob}
        isOpen={isApplyOpen}
        onClose={() => {
          setIsApplyOpen(false);
          setApplyingJob(null);
        }}
        onSubmitApplication={handleSubmitApplication}
      />

      <PostJobModal
        isOpen={isPostJobOpen}
        onClose={() => setIsPostJobOpen(false)}
        onAddJob={handleAddJob}
      />

      <SavedJobsDrawer
        isOpen={isSavedDrawerOpen}
        savedJobs={savedJobsList}
        applications={applications}
        onClose={() => setIsSavedDrawerOpen(false)}
        onSelectJob={(job) => {
          setSelectedJob(job);
          setIsDetailOpen(true);
        }}
        onRemoveSaved={handleToggleSave}
        onApplyJob={(job) => {
          setApplyingJob(job);
          setIsApplyOpen(true);
        }}
      />

    </div>
  );
}
