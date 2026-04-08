import React, { useState } from 'react';
import { Job, JobApplication } from '../types';
import { X, CheckCircle2, Upload, FileText, Send, Lock, Sparkles, Building2 } from 'lucide-react';

interface ApplyModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmitApplication: (app: JobApplication) => void;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({
  job,
  isOpen,
  onClose,
  onSubmitApplication,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [expectedSalary, setExpectedSalary] = useState('');
  const [resumeFileName, setResumeFileName] = useState<string | undefined>();
  const [screeningAnswers, setScreeningAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen || !job) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFileName(e.target.files[0].name);
    }
  };

  const handleScreeningAnswerChange = (idx: number, answer: string) => {
    setScreeningAnswers((prev) => ({ ...prev, [idx]: answer }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !linkedinUrl.trim()) {
      setErrorMsg('Please complete your full name, email, and LinkedIn profile link.');
      return;
    }

    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      companyName: job.company.name,
      fullName: fullName.trim(),
      email: email.trim(),
      linkedinUrl: linkedinUrl.trim(),
      githubUrl: githubUrl.trim(),
      expectedSalary: expectedSalary.trim() || `$${job.salaryMin}k - $${job.salaryMax}k USD`,
      resumeFileName: resumeFileName || 'Candidate_Resume_CV.pdf',
      screeningAnswers,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Submitted',
    };

    onSubmitApplication(newApp);
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setErrorMsg('');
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
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${job.company.logoBgColor} text-white font-bold text-sm flex items-center justify-center font-mono uppercase`}>
              {job.company.logoInitials}
            </div>
            <div>
              <div className="text-xs text-blue-400 font-semibold uppercase tracking-wider">
                1-Click Direct Application
              </div>
              <h3 className="font-bold text-white text-base leading-snug">
                {job.title}
              </h3>
              <p className="text-xs text-slate-400">
                {job.company.name} • Mandatory Salary: <span className="font-mono text-emerald-400">${job.salaryMin}k - ${job.salaryMax}k</span>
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
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-xl font-extrabold text-slate-900">
              Application Delivered Direct to Hiring Team!
            </h3>

            <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
              Your application for <strong>{job.title}</strong> at <strong>{job.company.name}</strong> was submitted directly to <span className="font-semibold">{job.hiringManager.name} ({job.hiringManager.role})</span>.
            </p>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 text-left max-w-md mx-auto space-y-1 font-mono">
              <div>• Application ID: <span className="font-bold text-blue-600">APP-{Date.now().toString().slice(-6)}</span></div>
              <div>• Candidate: {fullName}</div>
              <div>• Direct Contact: {email}</div>
              <div>• Status: <span className="text-emerald-600 font-bold">Under Review (Guaranteed Response &lt; 5 Business Days)</span></div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleResetAndClose}
                className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Done & Return to Jobs
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-sm">
            {errorMsg && (
              <div className="p-3 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            {/* Candidate Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Alex Rivera"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.rivera@engineering.com"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  LinkedIn Profile <span className="text-rose-500">*</span>
                </label>
                <input
                  type="url"
                  required
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/alexrivera"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  GitHub / Technical Portfolio URL
                </label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/alexrivera"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
                />
              </div>
            </div>

            {/* Expected Compensation */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Expected Base Compensation & Availability
              </label>
              <input
                type="text"
                value={expectedSalary}
                onChange={(e) => setExpectedSalary(e.target.value)}
                placeholder={`Target: $${job.salaryMin}k - $${job.salaryMax}k USD | Available in 3 weeks`}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
              />
            </div>

            {/* Resume File Upload */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Resume / CV Document (PDF or TXT)
              </label>
              <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50 hover:bg-slate-100/60 p-4 rounded-xl text-center transition-all cursor-pointer relative">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <div className="flex flex-col items-center justify-center gap-1.5 text-slate-600">
                  <Upload className="w-5 h-5 text-blue-600" />
                  <span className="text-xs font-semibold text-slate-800">
                    {resumeFileName ? `Attached: ${resumeFileName}` : 'Click to select or drag & drop resume file'}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">PDF, DOCX up to 10MB</span>
                </div>
              </div>
            </div>

            {/* Role-Specific Screening Questions */}
            {job.screeningQuestions && job.screeningQuestions.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Technical Screening Questions
                </h4>
                {job.screeningQuestions.map((q, idx) => (
                  <div key={idx} className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-800">
                      Q{idx + 1}: {q}
                    </label>
                    <textarea
                      rows={2}
                      value={screeningAnswers[idx] || ''}
                      onChange={(e) => handleScreeningAnswerChange(idx, e.target.value)}
                      placeholder="Provide a brief technical answer or relevant experience summary..."
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Submit Action */}
            <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span>Encrypted & sent directly to engineering team.</span>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-lg shadow-md transition-colors cursor-pointer flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Direct Application</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
