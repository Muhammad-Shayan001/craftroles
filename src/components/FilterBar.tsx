import React from 'react';
import { FilterState, Department, SeniorityLevel, WorkMode, Region } from '../types';
import { ALL_TAGS } from '../data/mockJobs';
import { Search, X, DollarSign, Filter, RotateCcw, MapPin, Building2, Layers } from 'lucide-react';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (updated: Partial<FilterState>) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onReset,
  hasActiveFilters,
}) => {
  const departments: (Department | 'All')[] = [
    'All',
    'Systems & Infra',
    'AI & ML Platform',
    'Backend & Distributed',
    'Frontend & Design Systems',
    'Security & DevOps',
  ];

  const seniorities: (SeniorityLevel | 'All')[] = [
    'All',
    'Senior',
    'Staff',
    'Principal',
    'Engineering Lead',
  ];

  const workModes: (WorkMode | 'All')[] = ['All', 'Remote-First', 'Hybrid', 'On-Site'];

  const regions: (Region | 'All')[] = ['All', 'Worldwide', 'US & Canada', 'Europe', 'Asia-Pacific'];

  const salaryThresholds = [0, 150, 200, 250, 300];

  return (
    <div className="bg-white border-b border-slate-200 shadow-xs sticky top-[89px] z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3.5">
        
        {/* Row 1: Main Search Bar + Quick Select Dropdowns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          
          {/* Search Box */}
          <div className="md:col-span-5 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
              placeholder="Filter by role title, tech stack (e.g. Rust, Raft, eBPF), or company..."
              className="w-full pl-9 pr-8 py-2 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-sm text-slate-900 placeholder-slate-400 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all font-medium outline-hidden"
            />
            {filters.searchQuery && (
              <button
                onClick={() => onFilterChange({ searchQuery: '' })}
                className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Department Dropdown */}
          <div className="md:col-span-3">
            <div className="relative">
              <select
                value={filters.department}
                onChange={(e) => onFilterChange({ department: e.target.value as Department | 'All' })}
                className="w-full py-2 px-3 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-sm text-slate-800 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-medium cursor-pointer outline-hidden"
              >
                <option value="All">All Engineering Domains</option>
                {departments.filter(d => d !== 'All').map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Seniority Dropdown */}
          <div className="md:col-span-2">
            <select
              value={filters.seniority}
              onChange={(e) => onFilterChange({ seniority: e.target.value as SeniorityLevel | 'All' })}
              className="w-full py-2 px-3 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-sm text-slate-800 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-medium cursor-pointer outline-hidden"
            >
              <option value="All">All Seniorities</option>
              {seniorities.filter(s => s !== 'All').map((sen) => (
                <option key={sen} value={sen}>{sen}</option>
              ))}
            </select>
          </div>

          {/* Sort By Dropdown */}
          <div className="md:col-span-2">
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange({ sortBy: e.target.value as FilterState['sortBy'] })}
              className="w-full py-2 px-3 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-sm text-slate-800 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-medium cursor-pointer outline-hidden"
            >
              <option value="latest">Sort: Recently Posted</option>
              <option value="salary_desc">Sort: Highest Base Salary</option>
              <option value="company_alpha">Sort: Company Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Row 2: Facet Filters (Work Mode, Region, Min Salary Thresholds) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Work Mode Toggle */}
            <div className="flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-lg border border-slate-200">
              <span className="text-[11px] font-semibold text-slate-500 uppercase px-1.5">Work:</span>
              {workModes.map((wm) => (
                <button
                  key={wm}
                  onClick={() => onFilterChange({ workMode: wm })}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    filters.workMode === wm
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  {wm}
                </button>
              ))}
            </div>

            {/* Region Selector */}
            <div className="flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-lg border border-slate-200">
              <span className="text-[11px] font-semibold text-slate-500 uppercase px-1.5">Region:</span>
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => onFilterChange({ region: reg })}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    filters.region === reg
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>

            {/* Min Base Salary Floor */}
            <div className="flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-lg border border-slate-200">
              <span className="text-[11px] font-semibold text-slate-500 uppercase px-1.5">Min Base:</span>
              {salaryThresholds.map((sal) => (
                <button
                  key={sal}
                  onClick={() => onFilterChange({ minSalary: sal })}
                  className={`px-2 py-1 rounded-md text-xs font-mono font-semibold transition-all cursor-pointer ${
                    filters.minSalary === sal
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  {sal === 0 ? 'Any' : `$${sal}k+`}
                </button>
              ))}
            </div>
          </div>

          {/* Reset Filters CTA */}
          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100/80 rounded-md border border-rose-200 transition-colors cursor-pointer ml-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Row 3: Quick Tech Stack Tags */}
        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-0.5 text-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
            Tech Tags:
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {ALL_TAGS.map((tag) => {
              const isSelected = filters.selectedTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() =>
                    onFilterChange({ selectedTag: isSelected ? null : tag })
                  }
                  className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-blue-400 border-slate-800 shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200/80'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
