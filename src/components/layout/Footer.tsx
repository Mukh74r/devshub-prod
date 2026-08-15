import React from 'react';
import { Trophy, Globe, Heart } from 'lucide-react';
import { GithubIcon, TwitterIcon, DiscordIcon, KofiIcon } from '@/components/common/Icons';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-md">
                <Trophy className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">Devs<span className="text-blue-400">Hub</span></span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The premier open hackathon operating system. Empowering creators, organizers, and judges to run world-class online hackathons.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://github.com/Mukh74r/devshub-prod" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a 
                href="https://discord.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                title="Discord Community"
              >
                <DiscordIcon className="w-4 h-4" />
              </a>
              <a 
                href="https://ko-fi.com/Q6U6253YC2" 
                target="_blank" 
                rel="noreferrer"
                className="px-2.5 py-1.5 rounded-lg bg-amber-400/10 border border-amber-400/30 text-amber-300 hover:bg-amber-400 hover:text-slate-950 text-xs font-bold transition-all flex items-center gap-1.5"
                title="Support on Ko-fi"
              >
                <KofiIcon className="w-3.5 h-3.5" />
                <span>Ko-fi</span>
              </a>
            </div>
          </div>

          {/* For Hackers */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">For Participants</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Explore Hackathons</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Find Teammates & Squads</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Starter Templates & Kits</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Global Leaderboard</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Submission Best Practices</a></li>
            </ul>
          </div>

          {/* For Organizers */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">For Organizers</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Host an Online Hackathon</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Rubric & Scoring Systems</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Sponsor Bounties & Tracks</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Participant Analytics</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Automated Certificate Issuance</a></li>
            </ul>
          </div>

          {/* Platform Status & Ecosystem */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Platform Health</h4>
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">System Status</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  All Systems Operational
                </span>
              </div>
              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800">
                <span className="text-slate-400">Active Builders</span>
                <span className="text-slate-200 font-semibold">12,480+ Global Devs</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Total Prizes Awarded</span>
                <span className="text-blue-400 font-semibold">$345,000+ USD</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DevsHub Platform Inc. Built with Next.js 16 & Tailwind CSS.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Crafted for hackers worldwide</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
