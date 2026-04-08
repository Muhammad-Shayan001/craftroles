import React from 'react';
import { ShieldCheck, CheckCircle2, Lock, Sparkles, Terminal, FileCode2, Users2, DollarSign } from 'lucide-react';

interface BrandStorySectionProps {
  onClose?: () => void;
}

export const BrandStorySection: React.FC<BrandStorySectionProps> = () => {
  return (
    <section id="manifesto" className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-6 sm:p-8 md:p-10 my-10 shadow-xl overflow-hidden relative">
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        
        {/* Header Title */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-semibold">
            <Terminal className="w-3.5 h-3.5" />
            <span>THE CRAFTROLES MANIFESTO</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Why High-Impact Engineers Deserve a Board Free of AI Noise & Recruiter Spam
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
            CraftRoles was created by former Staff and Principal Infrastructure Engineers who grew tired of generic job aggregators filled with fake listings, missing salary bands, and recruiters who couldn't explain the difference between Raft and Redis.
          </p>
        </div>

        {/* 5-Point Standard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2">
            <div className="flex items-center gap-2 font-bold text-blue-400 text-sm">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span>100% Mandatory Compensation</span>
            </div>
            <p className="text-slate-300 text-xs leading-normal">
              Every single listing must state explicit base salary bands ($k/yr USD or local equivalent) and equity grants upfront. We reject any post that says &ldquo;Competitive Salary&rdquo;.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2">
            <div className="flex items-center gap-2 font-bold text-blue-400 text-sm">
              <Users2 className="w-4 h-4 text-blue-400" />
              <span>Direct Engineering Contacts</span>
            </div>
            <p className="text-slate-300 text-xs leading-normal">
              Listings include quotes and profiles from the actual hiring managers or engineering leads. You apply directly to the engineering team—never a third-party agency scraper.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2">
            <div className="flex items-center gap-2 font-bold text-blue-400 text-sm">
              <FileCode2 className="w-4 h-4 text-purple-400" />
              <span>Information-Dense Architectural Specs</span>
            </div>
            <p className="text-slate-300 text-xs leading-normal">
              We detail the real tech stack (e.g. eBPF, Raft, RocksDB, vLLM), on-call rotation expectations, team headcount, and the transparent step-by-step interview loop.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2">
            <div className="flex items-center gap-2 font-bold text-blue-400 text-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Zero Candidate Data Reselling</span>
            </div>
            <p className="text-slate-300 text-xs leading-normal">
              Your resume and contact information are encrypted and sent strictly to the hiring team of the position you selected. We never sell or distribute candidate databases.
            </p>
          </div>
        </div>

        {/* Verification Guarantee */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Hand-Vetted Listings • Updated Daily</span>
          </div>

          <div>
            Guaranteed Feedback Window: &lt; 5 Business Days
          </div>
        </div>

      </div>
    </section>
  );
};
