import React from 'react';
import { Briefcase, Bookmark, PlusCircle, ShieldCheck, Sparkles, SlidersHorizontal } from 'lucide-react';

interface HeaderProps {
  totalJobsCount: number;
  filteredJobsCount: number;
  savedCount: number;
  appliedCount: number;
  onOpenSavedDrawer: () => void;
  onOpenPostJobModal: () => void;
  onOpenBrandStory: () => void;
  onResetFilters: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  totalJobsCount,
  filteredJobsCount,
  savedCount,
  appliedCount,
  onOpenSavedDrawer,
  onOpenPostJobModal,
  onOpenBrandStory,
  onResetFilters,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900 text-white border-b border-slate-800 shadow-sm">
      {/* Top Banner Notice */}
      <div className="bg-blue-600 text-xs text-blue-50 py-1.5 px-4 font-medium flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-200 shrink-0" />
            <span>
              <strong>CraftRoles Transparency Standard:</strong> 100% of listed positions include verified salary ranges and direct engineering contacts. Zero recruiter spam.
            </span>
          </div>
          <button 
            onClick={onOpenBrandStory}
            className="underline underline-offset-2 hover:text-white transition-colors cursor-pointer text-[11px] font-semibold"
          >
            Read Our Manifesto &rarr;
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-6">
          <button 
            onClick={onResetFilters}
            className="flex items-center gap-2.5 group text-left cursor-pointer"
            title="Reset filters and view all roles"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-600 group-hover:bg-blue-500 transition-colors flex items-center justify-center text-white font-bold text-lg shadow-inner">
              CR
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-white group-hover:text-blue-400 transition-colors">
                  CraftRoles
                </span>
                <span className="text-[10px] font-mono tracking-wider uppercase px-1.5 py-0.5 rounded bg-slate-800 text-blue-400 border border-slate-700">
                  Niche Jobs
                </span>
              </div>
              <p className="text-xs text-slate-400 font-normal hidden sm:block">
                Staff, Principal & Systems Engineering Roles
              </p>
            </div>
          </button>

          {/* Active Job Stats Badge */}
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-md border border-slate-700/80">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>
              <strong className="text-white font-mono">{filteredJobsCount}</strong> of <span className="font-mono">{totalJobsCount}</span> roles match criteria
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenSavedDrawer}
            className="relative flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            aria-label="View saved jobs and application tracker"
          >
            <Bookmark className="w-4 h-4 text-blue-400" />
            <span className="hidden sm:inline">Saved & Applications</span>
            <span className="sm:hidden">Saved</span>
            {(savedCount > 0 || appliedCount > 0) && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[11px] font-mono font-bold bg-blue-600 text-white">
                {savedCount + appliedCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenPostJobModal}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Post a Role</span>
          </button>
        </div>
      </div>
    </header>
  );
};
