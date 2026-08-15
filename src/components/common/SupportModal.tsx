'use client';

import React, { useState } from 'react';
import { 
  X, 
  HelpCircle, 
  MessageSquare, 
  Bug, 
  Sparkles, 
  ExternalLink, 
  CheckCircle2, 
  Send, 
  Heart,
  Globe,
  Coffee
} from 'lucide-react';
import { GithubIcon, DiscordIcon, TwitterIcon, KofiIcon } from '@/components/common/Icons';
import { useHackathon } from '@/context/HackathonContext';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, addNotification } = useHackathon();
  const [ticketType, setTicketType] = useState<'question' | 'bug' | 'feature' | 'organizer_help'>('question');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    addNotification(
      'Support Request Received',
      `Your ticket "${subject}" has been queued. Our open-source maintainers will review it shortly.`,
      'general'
    );

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setSubject('');
      setMessage('');
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-950/70 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Open Source Support & Community Hub</h3>
              <p className="text-xs text-slate-400">Get assistance, report issues, or support the project on Ko-fi</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Ko-fi Sponsorship Hero Banner */}
        <div className="px-6 py-4 bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-indigo-500/10 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-md shrink-0">
              <KofiIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Support DevsHub on Ko-fi</p>
              <p className="text-[11px] text-slate-300">Help fund open-source hosting, bounties, and server compute for everyone.</p>
            </div>
          </div>
          <a
            href="https://ko-fi.com/Q6U6253YC2"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-[#72a4f2] hover:bg-[#5b92e5] text-slate-950 font-bold text-xs shadow-lg shadow-blue-500/20 transition-all flex items-center gap-1.5 shrink-0 whitespace-nowrap hover:scale-105"
          >
            <Coffee className="w-4 h-4" />
            Support on Ko-fi
          </a>
        </div>

        {/* Quick Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-6 pb-4 border-b border-slate-800/80 bg-slate-950/40">
          <a
            href="https://github.com/Mukh74r/devshub-prod/issues/new/choose"
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 transition-all flex items-center gap-3 group"
          >
            <div className="p-2 rounded-xl bg-slate-800 text-slate-300 group-hover:text-blue-400">
              <GithubIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white flex items-center gap-1">
                GitHub Issues
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </p>
              <p className="text-[10px] text-slate-400 truncate">Bug reports & RFCs</p>
            </div>
          </a>

          <a
            href="https://discord.com"
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/40 transition-all flex items-center gap-3 group"
          >
            <div className="p-2 rounded-xl bg-slate-800 text-slate-300 group-hover:text-indigo-400">
              <DiscordIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white flex items-center gap-1">
                Discord Server
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </p>
              <p className="text-[10px] text-slate-400 truncate">Live chat & squads</p>
            </div>
          </a>

          <a
            href="https://github.com/Mukh74r/devshub-prod/discussions"
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all flex items-center gap-3 group"
          >
            <div className="p-2 rounded-xl bg-slate-800 text-slate-300 group-hover:text-emerald-400">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white flex items-center gap-1">
                Discussions
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </p>
              <p className="text-[10px] text-slate-400 truncate">Q&A & Showcases</p>
            </div>
          </a>
        </div>

        {/* In-app Support Form */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          
          {isSubmitted ? (
            <div className="p-8 text-center space-y-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
              <h4 className="text-base font-bold text-white">Support Request Submitted!</h4>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                Thank you, {currentUser.name}. Your inquiry has been dispatched to the DevsHub maintainers team.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">What do you need help with?</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'question', label: 'General Question', icon: HelpCircle },
                    { id: 'bug', label: 'Report Bug', icon: Bug },
                    { id: 'feature', label: 'Request Feature', icon: Sparkles },
                    { id: 'organizer_help', label: 'Organizer Help', icon: Heart },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isSelected = ticketType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTicketType(item.id as any)}
                        className={`p-2.5 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                          isSelected
                            ? 'bg-blue-600/20 text-blue-300 border-blue-500/50'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Subject / Summary *</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Question about setting up weighted rubric criteria"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Detailed Description *</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Please describe your question or issue in detail..."
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-800">
                <p className="text-[11px] text-slate-500">Submitting as {currentUser.email}</p>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-500/20 flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit Request
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
