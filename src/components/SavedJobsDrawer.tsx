import React, { useState } from 'react';
import { Job, JobApplication } from '../types';
import { X, Bookmark, CheckCircle2, ArrowUpRight, Trash2, Clock, Building2, Send } from 'lucide-react';

interface SavedJobsDrawerProps {
  isOpen: boolean;
  savedJobs: Job[];
  applications: JobApplication[];
  onClose: () => void;
  onSelectJob: (job: Job) => void;
  onRemoveSaved: (jobId: string) => void;
  onApplyJob: (job: Job) => void;
}

export const SavedJobsDrawer: React.FC<SavedJobsDrawerProps> = ({
  isOpen,
  savedJobs,
  applications,
  onClose,
  onSelectJob,
  onRemoveSaved,
  onApplyJob,
}) => {
  const [activeTab, setActiveTab] = useState<'saved' | 'applications'>('saved');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs">
      <div 
        className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-blue-400" />
            <h3 className="font-bold text-white text-base">
              Candidate Workspace
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
          <button
            onClick={() => setActiveTab('saved')}
            className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'saved'
                ? 'border-blue-600 text-blue-600 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Saved Roles ({savedJobs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'applications'
                ? 'border-blue-600 text-blue-600 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Applications ({applications.length})</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {activeTab === 'saved' && (
            <>
              {savedJobs.length === 0 ? (
                <div className="p-8 text-center text-slate-500 my-auto">
                  <Bookmark className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <p className="font-semibold text-slate-800 text-sm mb-1">
                    No Saved Positions Yet
                  </p>
                  <p className="text-xs text-slate-400">
                    Click the bookmark icon on any job row to save positions for quick evaluation.
                  </p>
                </div>
              ) : (
                savedJobs.map((job) => (
                  <div
                    key={job.id}
                    onClick={() => {
                      onClose();
                      onSelectJob(job);
                    }}
                    className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 bg-white hover:bg-blue-50/30 transition-all cursor-pointer group relative"
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          {job.department}
                        </span>
                        <h4 className="font-bold text-slate-900 group-hover:text-blue-600 text-sm leading-snug">
                          {job.title}
                        </h4>
                        <p className="text-xs text-slate-600 font-medium">
                          {job.company.name} • <span className="font-mono text-emerald-600 font-bold">${job.salaryMin}k - ${job.salaryMax}k</span>
                        </p>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveSaved(job.id);
                        }}
                        className="text-slate-400 hover:text-rose-600 p-1 hover:bg-rose-50 rounded-md transition-colors cursor-pointer"
                        title="Remove bookmark"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-mono text-[11px]">{job.workMode}</span>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onClose();
                          onApplyJob(job);
                        }}
                        className="px-3 py-1 bg-slate-900 hover:bg-blue-600 text-white font-bold text-[11px] rounded-md transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <span>Apply</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </>
          )}

          {activeTab === 'applications' && (
            <>
              {applications.length === 0 ? (
                <div className="p-8 text-center text-slate-500 my-auto">
                  <Send className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <p className="font-semibold text-slate-800 text-sm mb-1">
                    No Applications Submitted Yet
                  </p>
                  <p className="text-xs text-slate-400">
                    Your 1-click submitted applications will appear here with real-time status updates.
                  </p>
                </div>
              ) : (
                applications.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 rounded-xl border border-slate-200 bg-white space-y-2 shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm leading-snug">
                          {app.jobTitle}
                        </h4>
                        <p className="text-xs font-semibold text-slate-600">
                          {app.companyName}
                        </p>
                      </div>

                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                        {app.status}
                      </span>
                    </div>

                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200/80 text-[11px] font-mono text-slate-600 space-y-1">
                      <div>Candidate: <span className="font-bold text-slate-900">{app.fullName}</span></div>
                      <div>Expected Comp: <span className="text-emerald-700 font-bold">{app.expectedSalary}</span></div>
                      <div className="flex items-center gap-1 text-slate-400 text-[10px] pt-1">
                        <Clock className="w-3 h-3" />
                        Submitted on {app.submittedAt}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
