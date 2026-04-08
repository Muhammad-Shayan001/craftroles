import React, { useState } from 'react';
import { Job, Department, SeniorityLevel, WorkMode, Region } from '../types';
import { X, Plus, ShieldCheck, DollarSign, Building2, CheckCircle2 } from 'lucide-react';

interface PostJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddJob: (job: Job) => void;
}

export const PostJobModal: React.FC<PostJobModalProps> = ({
  isOpen,
  onClose,
  onAddJob,
}) => {
  const [title, setTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [department, setDepartment] = useState<Department>('Systems & Infra');
  const [seniority, setSeniority] = useState<SeniorityLevel>('Staff');
  const [workMode, setWorkMode] = useState<WorkMode>('Remote-First');
  const [region, setRegion] = useState<Region>('Worldwide');
  const [salaryMin, setSalaryMin] = useState<number>(210);
  const [salaryMax, setSalaryMax] = useState<number>(280);
  const [equityRange, setEquityRange] = useState('0.10% - 0.25%');
  const [tagsInput, setTagsInput] = useState('Rust, Raft, Distributed Systems');
  const [summary, setSummary] = useState('');
  const [hiringManagerName, setHiringManagerName] = useState('');
  const [hiringManagerRole, setHiringManagerRole] = useState('Director of Infrastructure');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !companyName.trim() || salaryMin <= 0 || salaryMax < salaryMin) {
      alert('Please fill out all required fields and ensure a valid base salary range.');
      return;
    }

    const initials = companyName
      .split(' ')
      .map((w) => w[0])
      .join('')
      .substring(0, 3)
      .toUpperCase() || 'CR';

    const tagList = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const newJob: Job = {
      id: `job-custom-${Date.now()}`,
      title: title.trim(),
      department,
      seniority,
      workMode,
      location: `${region} (Remote)`,
      region,
      salaryMin: Number(salaryMin),
      salaryMax: Number(salaryMax),
      equityRange: equityRange.trim(),
      bonusRange: '15% target bonus',
      tags: tagList.length > 0 ? tagList : ['Rust', 'Distributed Systems'],
      postedAt: 'Just now',
      postedTimestamp: Date.now(),
      isFeatured: true,
      featuredBadge: 'Newly Vetted',
      company: {
        id: `comp-${Date.now()}`,
        name: companyName.trim(),
        logoBgColor: 'bg-blue-600',
        logoInitials: initials,
        website: companyWebsite.trim() || 'https://craftroles.dev',
        headline: 'Vetted High Growth Engineering Team',
        size: '100-500 employees',
        stage: 'Series B / Growth',
        location: region,
        about: `${companyName.trim()} is building high throughput infrastructure.`,
        techStackSummary: tagList,
        engineeringCulture: ['Mandatory salary transparency', 'Async RFCs', 'Zero recruiter noise'],
      },
      summary: summary.trim() || 'Build scalable infrastructure alongside staff engineers.',
      responsibilities: [
        'Architect high throughput backend pipelines with strict latency SLAs.',
        'Lead cross-functional architecture RFCs and system design reviews.',
        'Mentor senior engineers and foster robust automated testing.'
      ],
      requirements: [
        '5+ years experience building production distributed systems.',
        'Deep expertise in low level performance profiling and lock contention.',
        'Strong async technical communication skills.'
      ],
      niceToHaves: ['Open source system contributions.'],
      teamInfo: {
        teamSize: '6-10 Systems Engineers',
        onCallRotation: 'Follow-the-sun rotation',
        reportTo: hiringManagerRole
      },
      interviewProcess: [
        'Intro Call with Engineering Director',
        'System Architecture Review',
        'Code Walkthrough & Team Fit'
      ],
      hiringManager: {
        name: hiringManagerName.trim() || 'Engineering Lead',
        role: hiringManagerRole.trim(),
        note: 'We enforce mandatory salary transparency and review applications within 48 hours.',
        avatarInitials: initials.slice(0, 2),
        avatarColor: 'bg-blue-700'
      },
      screeningQuestions: [
        'Describe a complex performance bottleneck you solved in production.'
      ]
    };

    onAddJob(newJob);
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div 
        className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
              +
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base">
                Post a Staff Engineering Position
              </h3>
              <p className="text-xs text-slate-400">
                CraftRoles Standard: Mandatory salary transparency & verified engineering contacts
              </p>
            </div>
          </div>

          <button
            onClick={handleResetAndClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        {isSubmitted ? (
          <div className="p-8 text-center space-y-4 my-auto">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-xl font-extrabold text-slate-900">
              Role Verified & Live on CraftRoles Board!
            </h3>

            <p className="text-slate-600 text-sm max-w-md mx-auto">
              Your listing for <strong>{title}</strong> at <strong>{companyName}</strong> is now live in our active job table.
            </p>

            <button
              onClick={handleResetAndClose}
              className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors cursor-pointer"
            >
              View Listing on Board
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-sm">
            
            <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-xs text-blue-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                <strong>Zero Recruiter Noise:</strong> All listings require explicit base salary ranges ($k/yr) and direct contact credentials.
              </span>
            </div>

            {/* Title & Company Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Position Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Staff Systems Engineer (Core Kernel)"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Company Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Supabase, Stripe, Anthropic"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
                />
              </div>
            </div>

            {/* Department, Seniority, WorkMode */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Domain</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value as Department)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800"
                >
                  <option value="Systems & Infra">Systems & Infra</option>
                  <option value="AI & ML Platform">AI & ML Platform</option>
                  <option value="Backend & Distributed">Backend & Distributed</option>
                  <option value="Frontend & Design Systems">Frontend & Design Systems</option>
                  <option value="Security & DevOps">Security & DevOps</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Seniority</label>
                <select
                  value={seniority}
                  onChange={(e) => setSeniority(e.target.value as SeniorityLevel)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800"
                >
                  <option value="Senior">Senior</option>
                  <option value="Staff">Staff</option>
                  <option value="Principal">Principal</option>
                  <option value="Engineering Lead">Engineering Lead</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Work Mode</label>
                <select
                  value={workMode}
                  onChange={(e) => setWorkMode(e.target.value as WorkMode)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800"
                >
                  <option value="Remote-First">Remote-First</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-Site">On-Site</option>
                </select>
              </div>
            </div>

            {/* Mandatory Base Salary ($k USD) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1">
                  Min Base Salary ($k/yr) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  min={100}
                  max={600}
                  value={salaryMin}
                  onChange={(e) => setSalaryMin(Number(e.target.value))}
                  className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-mono font-bold text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1">
                  Max Base Salary ($k/yr) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  min={salaryMin}
                  max={800}
                  value={salaryMax}
                  onChange={(e) => setSalaryMax(Number(e.target.value))}
                  className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-mono font-bold text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1">
                  Equity Band
                </label>
                <input
                  type="text"
                  value={equityRange}
                  onChange={(e) => setEquityRange(e.target.value)}
                  placeholder="e.g. 0.15% - 0.30%"
                  className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-mono text-xs text-slate-900"
                />
              </div>
            </div>

            {/* Tech Tags */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Primary Tech Stack (Comma separated)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Rust, eBPF, Raft, Linux Kernel"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 font-mono"
              />
            </div>

            {/* Summary */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Role Overview & System Challenges
              </label>
              <textarea
                rows={3}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Describe the technical problems, system throughput targets, and team responsibilities..."
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 outline-hidden"
              />
            </div>

            {/* Hiring Manager Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hiring Contact Name
                </label>
                <input
                  type="text"
                  value={hiringManagerName}
                  onChange={(e) => setHiringManagerName(e.target.value)}
                  placeholder="e.g. Dr. Sarah Lin"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hiring Contact Title
                </label>
                <input
                  type="text"
                  value={hiringManagerRole}
                  onChange={(e) => setHiringManagerRole(e.target.value)}
                  placeholder="e.g. Head of Infrastructure"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-lg shadow-md transition-colors cursor-pointer"
              >
                Publish Live Role
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
