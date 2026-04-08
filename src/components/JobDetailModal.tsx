import React, { useState } from 'react';
import { Job } from '../types';
import { X, MapPin, DollarSign, Building2, CheckCircle2, Bookmark, Globe, Users, Clock, ShieldCheck, ArrowUpRight, MessageSquare, Briefcase } from 'lucide-react';

interface JobDetailModalProps {
  job: Job | null;
  isOpen: boolean;
  isSaved: boolean;
  isApplied: boolean;
  onClose: () => void;
  onApply: (job: Job) => void;
  onToggleSave: (jobId: string) => void;
}

export const JobDetailModal: React.FC<JobDetailModalProps> = ({
  job,
  isOpen,
  isSaved,
  isApplied,
  onClose,
  onApply,
  onToggleSave,
}) => {
  const [activeTab, setActiveTab] = useState<'role' | 'company' | 'process'>('role');

  if (!isOpen || !job) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      {/* Modal Container */}
      <div 
        className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Section */}
        <div className="p-6 bg-slate-900 text-white border-b border-slate-800 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            aria-label="Close detail modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start gap-4 max-w-3xl pr-8">
            <div className={`w-14 h-14 rounded-2xl ${job.company.logoBgColor} text-white font-bold text-xl flex items-center justify-center shrink-0 shadow-md font-mono uppercase`}>
              {job.company.logoInitials}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-600 text-white">
                  {job.department}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {job.seniority}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {job.workMode}
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-white leading-tight">
                {job.title}
              </h2>

              <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-300">
                <span className="font-semibold text-white">{job.company.name}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {job.location}
                </span>
                <span>•</span>
                <span className="text-slate-400 font-mono text-xs">{job.postedAt}</span>
              </div>
            </div>
          </div>

          {/* Key Metrics Bar */}
          <div className="mt-6 pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-0.5">Base Salary</div>
              <div className="font-mono font-bold text-emerald-400 text-base">
                ${job.salaryMin}k - ${job.salaryMax}k USD
              </div>
            </div>

            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-0.5">Equity Band</div>
              <div className="font-mono font-medium text-white text-sm">
                {job.equityRange || 'Competitive Grant'}
              </div>
            </div>

            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-0.5">Target Bonus</div>
              <div className="font-mono font-medium text-white text-sm">
                {job.bonusRange || 'Standard Performance'}
              </div>
            </div>

            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-0.5">Team Size</div>
              <div className="font-medium text-white text-sm">
                {job.teamInfo.teamSize}
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 mt-6 border-b border-slate-800 text-xs">
            <button
              onClick={() => setActiveTab('role')}
              className={`pb-2 px-3 font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === 'role'
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Role & Architecture
            </button>
            <button
              onClick={() => setActiveTab('company')}
              className={`pb-2 px-3 font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === 'company'
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Company & Culture
            </button>
            <button
              onClick={() => setActiveTab('process')}
              className={`pb-2 px-3 font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === 'process'
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Interview Process & Hiring Lead
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-sm text-slate-700">
          
          {/* TAB 1: Role Specs & Requirements */}
          {activeTab === 'role' && (
            <div className="space-y-6">
              {/* Summary */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Position Overview
                </h3>
                <p className="text-slate-800 text-base leading-relaxed bg-blue-50/50 p-4 rounded-xl border border-blue-100 font-medium">
                  {job.summary}
                </p>
              </div>

              {/* Core Tech Stack Tags */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Core Engineering Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-100 text-slate-800 font-mono text-xs font-semibold rounded-md border border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Responsibilities */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  Key Responsibilities
                </h3>
                <ul className="space-y-2.5">
                  {job.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0"></span>
                      <span className="text-slate-800 leading-normal">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Strict Requirements */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  What We Look For
                </h3>
                <ul className="space-y-2.5">
                  {job.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200/80">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-slate-800 leading-normal font-medium">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Team Dynamics & On-Call Rotation */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="font-bold text-slate-900 block mb-1">On-Call Expectations:</span>
                  <p className="text-slate-600">{job.teamInfo.onCallRotation}</p>
                </div>
                <div>
                  <span className="font-bold text-slate-900 block mb-1">Reporting Structure:</span>
                  <p className="text-slate-600">{job.teamInfo.reportTo}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Company Profile & Culture */}
          {activeTab === 'company' && (
            <div className="space-y-6">
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">{job.company.name}</h3>
                  <a
                    href={job.company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    <span>{job.company.website}</span>
                    <Globe className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-slate-700 leading-relaxed">{job.company.about}</p>
                
                <div className="pt-3 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block font-semibold">Funding Stage</span>
                    <span className="font-bold text-slate-900">{job.company.stage}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Headcount</span>
                    <span className="font-bold text-slate-900">{job.company.size}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">HQ / Location</span>
                    <span className="font-bold text-slate-900">{job.company.location}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3">Engineering Culture Pillars</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {job.company.engineeringCulture.map((pillar, i) => (
                    <div key={i} className="p-3 bg-white border border-slate-200 rounded-lg flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-800 font-medium">{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Interview Process & Hiring Manager */}
          {activeTab === 'process' && (
            <div className="space-y-6">
              {/* Hiring Manager Profile Note */}
              <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${job.hiringManager.avatarColor} text-white font-bold flex items-center justify-center`}>
                    {job.hiringManager.avatarInitials}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{job.hiringManager.name}</h4>
                    <p className="text-xs text-slate-400">{job.hiringManager.role}</p>
                  </div>
                </div>
                <blockquote className="text-xs text-slate-300 italic bg-slate-800/80 p-3 rounded-lg border border-slate-700">
                  &ldquo;{job.hiringManager.note}&rdquo;
                </blockquote>
              </div>

              {/* Step-by-Step Interview Loop */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3">Transparent Interview Loop</h3>
                <div className="space-y-3">
                  {job.interviewProcess.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                      <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </div>
                      <div className="text-xs font-semibold text-slate-800 pt-0.5">
                        {step}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <button
            onClick={() => onToggleSave(job.id)}
            className={`px-4 py-2.5 rounded-lg border text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
              isSaved
                ? 'bg-blue-50 text-blue-600 border-blue-300'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            <span>{isSaved ? 'Saved in List' : 'Save Position'}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onApply(job);
            }}
            className={`px-6 py-2.5 rounded-lg text-white font-bold text-sm flex items-center gap-2 shadow-md transition-all cursor-pointer ${
              isApplied
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-blue-600 hover:bg-blue-500'
            }`}
          >
            {isApplied ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Application Submitted</span>
              </>
            ) : (
              <>
                <span>Start 1-Click Direct Application</span>
                <ArrowUpRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
