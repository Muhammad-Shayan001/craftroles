import React from 'react';
import { ShieldCheck, Terminal, Heart, Rss, Github } from 'lucide-react';

interface FooterProps {
  onOpenManifesto: () => void;
  onOpenPostJob: () => void;
  onResetFilters: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenManifesto,
  onOpenPostJob,
  onResetFilters,
}) => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs mt-12 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-blue-600 text-white font-bold text-sm flex items-center justify-center font-mono">
                CR
              </div>
              <span className="text-white font-extrabold text-base tracking-tight">
                CraftRoles
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              The hand-curated niche job board for Senior, Staff, Principal, and Infrastructure Engineers. Built for speed, information density, and 100% salary transparency.
            </p>

            <div className="flex items-center gap-2 text-slate-500 font-mono text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>Zero Recruiter Spam • Verified Engineering Hiring Leads</span>
            </div>
          </div>

          {/* Col 2: Job Categories */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">
              Engineering Specialties
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={onResetFilters} className="hover:text-white transition-colors cursor-pointer">
                  Distributed Systems & Core Storage
                </button>
              </li>
              <li>
                <button onClick={onResetFilters} className="hover:text-white transition-colors cursor-pointer">
                  AI & ML Inference Platform
                </button>
              </li>
              <li>
                <button onClick={onResetFilters} className="hover:text-white transition-colors cursor-pointer">
                  Edge Routing & Kernel eBPF
                </button>
              </li>
              <li>
                <button onClick={onResetFilters} className="hover:text-white transition-colors cursor-pointer">
                  Design Systems & Web Components
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation & Legal */}
          <div className="md:col-span-4 space-y-2">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">
              Platform Links
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={onOpenManifesto} className="hover:text-white transition-colors cursor-pointer">
                  The CraftRoles Curation Manifesto
                </button>
              </li>
              <li>
                <button onClick={onOpenPostJob} className="hover:text-white transition-colors cursor-pointer">
                  Post a Vetted Role ($210k+ Minimum Base)
                </button>
              </li>
              <li>
                <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                  Back to Top of Board &rarr;
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <div>
            &copy; {new Date().getFullYear()} CraftRoles. Crafted for engineers by engineers.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5 text-slate-400" />
              v1.0.0
            </span>
            <span>•</span>
            <span>All Compensation Stated in Base + Equity</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
