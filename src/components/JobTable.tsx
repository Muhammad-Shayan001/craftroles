import React from 'react';
import { Job } from '../types';
import { MapPin, DollarSign, Bookmark, ArrowUpRight, CheckCircle2, ShieldCheck, Sparkles, Building2 } from 'lucide-react';

interface JobTableProps {
  jobs: Job[];
  savedJobIds: Set<string>;
  appliedJobIds: Set<string>;
  onSelectJob: (job: Job) => void;
  onApplyJob: (job: Job) => void;
  onToggleSave: (jobId: string, e: React.MouseEvent) => void;
  onResetFilters: () => void;
}

export const JobTable: React.FC<JobTableProps> = ({
  jobs,
  savedJobIds,
  appliedJobIds,
  onSelectJob,
  onApplyJob,
  onToggleSave,
  onResetFilters,
}) => {
  if (jobs.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-12 text-center my-8 max-w-2xl mx-auto shadow-xs">
        <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
          <Building2 className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-1">
          No Engineering Roles Match Your Filters
        </h3>
        <p className="text-sm text-slate-500 mb-6 max-w-md mx-auto">
          Try relaxing your salary floor or clearing tech tag constraints to view all hand-vetted senior positions.
        </p>
        <button
          onClick={onResetFilters}
          className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          View All Roles
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs overflow-hidden my-6">
      {/* Table Header Row (Desktop) */}
      <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-3.5 bg-slate-100/70 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
        <div className="col-span-5">Role & Company</div>
        <div className="col-span-3">Core Tech Stack</div>
        <div className="col-span-2">Mandatory Compensation</div>
        <div className="col-span-2 text-right">Location & Actions</div>
      </div>

      {/* List Rows */}
      <div className="divide-y divide-slate-100">
        {jobs.map((job) => {
          const isSaved = savedJobIds.has(job.id);
          const isApplied = appliedJobIds.has(job.id);

          return (
            <div
              key={job.id}
              onClick={() => onSelectJob(job)}
              className="group hover:bg-blue-50/40 transition-colors p-4 sm:p-5 lg:px-6 cursor-pointer relative"
            >
              {/* Featured Badge Bar */}
              {job.isFeatured && (
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-blue-600 rounded-l"></div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                
                {/* Col 1: Company Logo + Role Title + Company Details (5 Cols) */}
                <div className="lg:col-span-5 flex items-start gap-3.5">
                  {/* Company Logo Badge */}
                  <div className={`w-11 h-11 rounded-xl ${job.company.logoBgColor} text-white font-bold flex items-center justify-center shrink-0 shadow-xs text-sm font-mono uppercase tracking-wider`}>
                    {job.company.logoInitials}
                  </div>

                  <div className="min-w-0 flex-1">
                    {/* Role Title & Badges */}
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                        {job.title}
                      </h3>
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                        {job.seniority}
                      </span>
                      {job.isFeatured && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-100 text-blue-700 border border-blue-200/80">
                          {job.featuredBadge || 'Featured'}
                        </span>
                      )}
                    </div>

                    {/* Company Name & Department */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      <span className="font-semibold text-slate-800">{job.company.name}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500">{job.department}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-400 text-[11px] font-mono">{job.postedAt}</span>
                    </div>
                  </div>
                </div>

                {/* Col 2: Tech Stack Tags (3 Cols) */}
                <div className="lg:col-span-3 flex flex-wrap gap-1.5">
                  {job.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded font-mono text-xs bg-slate-100 text-slate-700 border border-slate-200 group-hover:bg-white group-hover:border-slate-300 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                  {job.tags.length > 4 && (
                    <span className="px-1.5 py-0.5 rounded font-mono text-[11px] text-slate-400 bg-slate-50">
                      +{job.tags.length - 4}
                    </span>
                  )}
                </div>

                {/* Col 3: Compensation (2 Cols) */}
                <div className="lg:col-span-2 text-xs">
                  <div className="font-mono font-bold text-slate-900 text-sm flex items-center gap-1">
                    <span className="text-emerald-600">$</span>
                    <span>{job.salaryMin}k - {job.salaryMax}k</span>
                  </div>
                  {job.equityRange && (
                    <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                      Equity: {job.equityRange}
                    </div>
                  )}
                </div>

                {/* Col 4: Location & Actions (2 Cols) */}
                <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-3">
                  <div className="text-xs text-slate-500 lg:text-right">
                    <div className="font-medium text-slate-700 flex items-center gap-1 lg:justify-end">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate max-w-[130px]">{job.workMode}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 truncate max-w-[140px]">
                      {job.region}
                    </div>
                  </div>

                  {/* Actions: Save & Apply */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => onToggleSave(job.id, e)}
                      className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                        isSaved
                          ? 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100'
                          : 'bg-slate-50 text-slate-400 border-slate-200 hover:bg-slate-100 hover:text-slate-600'
                      }`}
                      title={isSaved ? 'Remove from saved' : 'Save position'}
                      aria-label="Save position"
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onApplyJob(job);
                      }}
                      className={`px-3.5 py-1.5 rounded-lg font-semibold text-xs transition-all cursor-pointer shadow-xs flex items-center gap-1 ${
                        isApplied
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-slate-900 hover:bg-blue-600 text-white'
                      }`}
                    >
                      {isApplied ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Applied</span>
                        </>
                      ) : (
                        <>
                          <span>1-Click Apply</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
