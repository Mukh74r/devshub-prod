'use client';

import React, { useState, useEffect } from 'react';
import { Hackathon, Submission, Team, Announcement } from '@/types';
import { useHackathon } from '@/context/HackathonContext';
import { 
  Trophy, 
  Calendar, 
  Clock, 
  Users, 
  ShieldCheck, 
  Sparkles, 
  ArrowLeft, 
  ExternalLink, 
  Share2, 
  CheckCircle2, 
  Bookmark, 
  Plus, 
  Send, 
  Radio, 
  Layers, 
  FileText, 
  HelpCircle, 
  Code2, 
  Award, 
  Flame, 
  Download, 
  Eye, 
  Check, 
  Zap,
  Globe
} from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';
import { formatPrizeAmount } from '@/lib/utils';
import { TeamFinder } from '@/components/teams/TeamFinder';
import { ProjectCard } from '@/components/submissions/ProjectCard';

interface HackathonDetailViewProps {
  hackathon: Hackathon;
  onBack: () => void;
  onOpenSubmitModal: (hackathon: Hackathon) => void;
  onOpenCreateTeamModal: (hackathon: Hackathon) => void;
  onSelectProject: (submission: Submission) => void;
}

export const HackathonDetailView: React.FC<HackathonDetailViewProps> = ({
  hackathon,
  onBack,
  onOpenSubmitModal,
  onOpenCreateTeamModal,
  onSelectProject,
}) => {
  const { 
    registerForHackathon, 
    isRegistered, 
    toggleBookmark, 
    isBookmarked, 
    getSubmissionsForHackathon, 
    getAnnouncementsForHackathon,
    currentUser,
    addAnnouncement,
  } = useHackathon();

  const [activeTab, setActiveTab] = useState<'overview' | 'prizes' | 'timeline' | 'teams' | 'submissions' | 'rubric' | 'announcements' | 'rules'>('overview');
  const [copied, setCopied] = useState(false);
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementContent, setAnnouncementContent] = useState('');
  const [announcementCategory, setAnnouncementCategory] = useState<Announcement['category']>('general');
  const [showAnnounceForm, setShowAnnounceForm] = useState(false);

  const registered = isRegistered(hackathon.id);
  const bookmarked = isBookmarked(hackathon.id);
  const submissions = getSubmissionsForHackathon(hackathon.id);
  const announcements = getAnnouncementsForHackathon(hackathon.id);

  // Calculate live countdown
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const deadline = new Date(hackathon.submissionDeadline).getTime();
      const now = new Date().getTime();
      const diff = deadline - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [hackathon.submissionDeadline]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementTitle.trim() || !announcementContent.trim()) return;
    addAnnouncement(hackathon.id, announcementTitle, announcementContent, announcementCategory);
    setAnnouncementTitle('');
    setAnnouncementContent('');
    setShowAnnounceForm(false);
  };

  const formattedPrize = formatPrizeAmount(hackathon.totalPrizePool, hackathon.currency);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Back Navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 text-xs font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Hackathons
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => toggleBookmark(hackathon.id)}
            className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              bookmarked
                ? 'bg-blue-600/20 text-blue-400 border-blue-500/40'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Bookmark className="w-4 h-4 fill-current" />
            <span className="hidden sm:inline">{bookmarked ? 'Saved' : 'Save'}</span>
          </button>

          <button
            onClick={handleShare}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{copied ? 'Link Copied' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Hero Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800/80 shadow-2xl">
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={hackathon.bannerImage}
            alt={hackathon.title}
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />

          {/* Organizer Logo & Title */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-6 z-10">
            <div className="flex items-start gap-4">
              <img
                src={hackathon.logoImage}
                alt={hackathon.title}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-slate-900 bg-slate-900 shadow-xl"
              />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-blue-400">{hackathon.organizer.name}</span>
                  {hackathon.organizer.verified && (
                    <ShieldCheck className="w-4 h-4 text-blue-400" />
                  )}
                  <span className="text-slate-600">•</span>
                  <span className="text-xs text-slate-400 capitalize">{hackathon.mode}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                  {hackathon.title}
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1 line-clamp-2">
                  {hackathon.tagline}
                </p>
              </div>
            </div>

            {/* Prize & CTA buttons */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md">
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Prize Pool</p>
                <p className="text-xl sm:text-2xl font-black text-amber-400">{formattedPrize}</p>
              </div>

              {!registered ? (
                <button
                  onClick={() => registerForHackathon(hackathon.id)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-blue-500/25 transition-all hover:scale-105 flex items-center gap-2"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  Register Now
                </button>
              ) : (
                <button
                  onClick={() => onOpenSubmitModal(hackathon)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-xl shadow-emerald-500/25 transition-all hover:scale-105 flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Project
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Live Countdown & Stats Strip */}
        <div className="px-6 py-4 bg-slate-900/90 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4">
          
          {/* Deadline Countdown */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              Submission Deadline
            </p>
            <div className="flex items-center gap-1 text-sm font-bold text-white">
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-blue-300">{timeLeft.days}d</span>:
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-blue-300">{timeLeft.hours}h</span>:
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-blue-300">{timeLeft.minutes}m</span>:
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-blue-300">{timeLeft.seconds}s</span>
            </div>
          </div>

          {/* Participants */}
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-slate-500" />
              Registered Builders
            </p>
            <p className="text-base font-bold text-white">{hackathon.participantsCount.toLocaleString()}</p>
          </div>

          {/* Submissions */}
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              Submitted Projects
            </p>
            <p className="text-base font-bold text-white">{submissions.length}</p>
          </div>

          {/* Registration Status */}
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Your Status</p>
            {registered ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Registered & Ready
              </span>
            ) : (
              <span className="text-xs font-medium text-slate-400">Not Registered</span>
            )}
          </div>

        </div>

      </div>

      {/* Interactive Tabs Header */}
      <div className="border-b border-slate-800 overflow-x-auto scrollbar-none">
        <nav className="flex space-x-2">
          {[
            { id: 'overview', label: 'Overview', icon: FileText },
            { id: 'prizes', label: 'Prizes & Tracks', icon: Trophy },
            { id: 'timeline', label: 'Schedule & Timeline', icon: Calendar },
            { id: 'teams', label: 'Find Teammates', icon: Users, count: hackathon.teamsCount },
            { id: 'submissions', label: 'Project Showcase', icon: Award, count: submissions.length },
            { id: 'rubric', label: 'Judging Rubric', icon: Code2 },
            { id: 'announcements', label: 'Announcements', icon: Radio, count: announcements.length },
            { id: 'rules', label: 'Rules & FAQs', icon: HelpCircle },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'overview' | 'prizes' | 'timeline' | 'teams' | 'submissions' | 'rubric' | 'announcements' | 'rules')}
                className={`py-3 px-4 text-xs font-semibold border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {tab.count !== undefined && tab.count > 0 && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${isSelected ? 'bg-blue-500/20 text-blue-300' : 'bg-slate-800 text-slate-400'}`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content Container */}
      <div className="space-y-8">

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Main Content */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* About Section */}
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                  About the Hackathon
                </h2>
                <div className="text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                  {hackathon.description}
                </div>
              </div>

              {/* Tracks Highlights */}
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-blue-400" />
                  Hackathon Tracks
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {hackathon.tracks.map((track) => (
                    <div
                      key={track.id}
                      className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">{track.name}</span>
                        <span className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-300 text-xs font-bold">
                          ${track.prizePool.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{track.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Starter Kits & Boilerplates */}
              {hackathon.starterKits && hackathon.starterKits.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-emerald-400" />
                    Starter Kits & Code Templates
                  </h2>
                  <div className="space-y-3">
                    {hackathon.starterKits.map((kit, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4 hover:border-slate-700 transition-colors"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-bold text-white">{kit.title}</h4>
                            <div className="flex gap-1">
                              {kit.tags.map((t, i) => (
                                <span key={i} className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 font-mono">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{kit.description}</p>
                        </div>
                        <a
                          href={kit.url}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 shrink-0"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          Clone Repo
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sponsors Section */}
              {hackathon.sponsors && hackathon.sponsors.length > 0 && (
                <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                  <h2 className="text-lg font-bold text-white">Event Partners & API Sponsors</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 items-center">
                    {hackathon.sponsors.map((sp, idx) => (
                      <a
                        key={idx}
                        href={sp.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 flex flex-col items-center justify-center gap-1.5 transition-all"
                      >
                        <span className="text-xs font-bold text-slate-200">{sp.name}</span>
                        <span className="text-[10px] text-blue-400 font-medium">{sp.tier}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              
              {/* Quick Action Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Join this Hackathon</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Participation is 100% free. Create your squad or build solo, submit your repository, and compete for ${hackathon.totalPrizePool.toLocaleString()} in prizes.
                </p>

                <div className="space-y-2.5 pt-2">
                  {!registered ? (
                    <button
                      onClick={() => registerForHackathon(hackathon.id)}
                      className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
                    >
                      <Zap className="w-4 h-4 fill-current" />
                      Register Now (Free)
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => onOpenSubmitModal(hackathon)}
                        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        Submit Project Now
                      </button>
                      <button
                        onClick={() => onOpenCreateTeamModal(hackathon)}
                        className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center justify-center gap-2"
                      >
                        <Users className="w-4 h-4" />
                        Create a Squad
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Judges Preview */}
              {hackathon.judges && hackathon.judges.length > 0 && (
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Judging Panel</h3>
                  <div className="space-y-3">
                    {hackathon.judges.map((judge) => (
                      <div key={judge.id} className="flex items-center gap-3">
                        <img
                          src={judge.avatar}
                          alt={judge.name}
                          className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-700"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-white truncate">{judge.name}</p>
                          <p className="text-[11px] text-slate-400 truncate">{judge.title} • {judge.company}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Requirements checklist */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Submission Requirements</h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  {hackathon.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: PRIZES & TRACKS */}
        {activeTab === 'prizes' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Prize Pool & Bounties</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Total of ${hackathon.totalPrizePool.toLocaleString()} USD distributed across categories.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {hackathon.prizes.map((prize) => (
                <div
                  key={prize.id}
                  className={`p-6 rounded-2xl border transition-all relative overflow-hidden flex flex-col justify-between ${
                    prize.type === 'grand'
                      ? 'bg-gradient-to-b from-amber-500/10 to-slate-900 border-amber-500/40 shadow-xl shadow-amber-500/5'
                      : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  {prize.type === 'grand' && (
                    <div className="absolute -right-8 -top-8 w-24 h-24 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
                  )}

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        prize.type === 'grand'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-blue-500/10 text-blue-400'
                      }`}>
                        {prize.type.replace('_', ' ')}
                      </span>
                      {prize.sponsor && (
                        <span className="text-[11px] text-slate-400 font-medium">Bounty by {prize.sponsor}</span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-white">{prize.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{prize.description}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800 flex items-baseline justify-between">
                    <span className="text-xs text-slate-500">Reward</span>
                    <span className="text-2xl font-black text-amber-400">
                      ${prize.amount.toLocaleString()} <span className="text-xs font-semibold text-slate-400">{prize.currency}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: TIMELINE & SCHEDULE */}
        {activeTab === 'timeline' && (
          <div className="max-w-3xl space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">Milestone Schedule</h2>
              <p className="text-xs text-slate-400 mt-1">
                Keep track of key dates, mentorship sessions, and the hard submission stop.
              </p>
            </div>

            <div className="relative pl-6 border-l-2 border-slate-800 space-y-8">
              {hackathon.timeline.map((item, idx) => (
                <div key={item.id} className="relative group">
                  {/* Status Indicator Dot */}
                  <div
                    className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 ${
                      item.completed
                        ? 'bg-emerald-500 border-emerald-400'
                        : item.active
                        ? 'bg-blue-500 border-blue-400 animate-ping'
                        : 'bg-slate-900 border-slate-700'
                    }`}
                  />
                  {item.active && (
                    <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-blue-500 border-2 border-blue-400" />
                  )}

                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm font-bold text-white">{item.title}</h4>
                      <div className="flex items-center gap-2 text-xs font-semibold text-blue-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.date} {item.time && `• ${item.time}`}</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: TEAMMATE FINDER */}
        {activeTab === 'teams' && (
          <TeamFinder
            hackathonId={hackathon.id}
            onOpenCreateTeam={() => onOpenCreateTeamModal(hackathon)}
          />
        )}

        {/* TAB 5: SUBMISSIONS & PROJECT GALLERY */}
        {activeTab === 'submissions' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Project Showcase Gallery</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Discover {submissions.length} submitted projects. Vote for your community favorite!
                </p>
              </div>

              {registered && (
                <button
                  onClick={() => onOpenSubmitModal(hackathon)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Submit Your Project
                </button>
              )}
            </div>

            {submissions.length === 0 ? (
              <div className="text-center py-16 p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <Trophy className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <p className="text-sm font-bold text-slate-300">No submissions uploaded yet</p>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Be the first squad to submit your project to this hackathon!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {submissions.map((sub) => (
                  <ProjectCard
                    key={sub.id}
                    submission={sub}
                    onSelect={() => onSelectProject(sub)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: JUDGING RUBRIC */}
        {activeTab === 'rubric' && (
          <div className="max-w-4xl space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">Evaluation Standards & Scoring Rubric</h2>
              <p className="text-xs text-slate-400 mt-1">
                Submissions are evaluated on a 10-point scale across 5 weighted criteria by industry judges.
              </p>
            </div>

            <div className="space-y-4">
              {hackathon.rubric.map((crit) => (
                <div
                  key={crit.id}
                  className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white">{crit.name}</h4>
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-xs font-bold">
                        {crit.weight}% Weight
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{crit.description}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-slate-500">Max Score:</span>
                    <span className="px-3 py-1 rounded-lg bg-slate-800 text-white font-bold text-xs">
                      {crit.maxScore} pts
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: ANNOUNCEMENTS */}
        {activeTab === 'announcements' && (
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Organizer Broadcasts</h2>
                <p className="text-xs text-slate-400 mt-1">Official updates and notices for all participants.</p>
              </div>

              {currentUser.role === 'organizer' && (
                <button
                  onClick={() => setShowAnnounceForm(!showAnnounceForm)}
                  className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Radio className="w-3.5 h-3.5" />
                  Post Broadcast
                </button>
              )}
            </div>

            {/* Organizer Post Announcement Form */}
            {showAnnounceForm && (
              <form onSubmit={handlePostAnnouncement} className="p-5 rounded-2xl bg-slate-900 border border-blue-500/30 space-y-3">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Broadcast Live Announcement</h3>
                <input
                  type="text"
                  value={announcementTitle}
                  onChange={(e) => setAnnouncementTitle(e.target.value)}
                  placeholder="Announcement title..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
                <textarea
                  value={announcementContent}
                  onChange={(e) => setAnnouncementContent(e.target.value)}
                  placeholder="Detailed message for all builders..."
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
                <div className="flex items-center justify-between">
                  <select
                    value={announcementCategory}
                    onChange={(e) => setAnnouncementCategory(e.target.value as Announcement['category'])}
                    className="bg-slate-950 border border-slate-800 text-xs rounded-xl px-3 py-1.5 text-slate-300"
                  >
                    <option value="general">General Update</option>
                    <option value="deadline">Deadline Alert</option>
                    <option value="workshop">Workshop & AMA</option>
                    <option value="winner">Winner Announcement</option>
                  </select>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAnnounceForm(false)}
                      className="px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold"
                    >
                      Send Broadcast
                    </button>
                  </div>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  className={`p-5 rounded-2xl border space-y-3 ${
                    ann.isPinned
                      ? 'bg-gradient-to-r from-blue-900/20 to-slate-900 border-blue-500/40 shadow-md'
                      : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img src={ann.authorAvatar} alt={ann.authorName} className="w-7 h-7 rounded-lg object-cover" />
                      <div>
                        <span className="text-xs font-bold text-white">{ann.authorName}</span>
                        <span className="text-[10px] text-slate-500 ml-2">
                          {new Date(ann.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                    </div>
                    {ann.isPinned && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        Pinned Notice
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white">{ann.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">{ann.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: RULES & FAQS */}
        {activeTab === 'rules' && (
          <div className="max-w-4xl space-y-8">
            {/* Rules */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white">Eligibility & Code of Conduct</h3>
              <ul className="space-y-2.5 text-xs text-slate-300 list-disc list-inside leading-relaxed">
                {((hackathon.rules && hackathon.rules.length > 0) ? hackathon.rules : [
                  'All code and project logic must be created during the official hackathon timeline.',
                  'Squads must consist of 1 to 4 participants.',
                  'Submissions must include a working code repository link and a demo walkthrough video or link.',
                  'Harassment, offensive materials, or intellectual property plagiarism results in immediate disqualification.',
                  'Decisions made by the official judging panel are final and binding.'
                ]).map((rule, idx) => (
                  <li key={idx} className="pl-1">{rule}</li>
                ))}
              </ul>
            </div>

            {/* FAQs */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white">Frequently Asked Questions</h3>
              <div className="space-y-3">
                {((hackathon.faqs && hackathon.faqs.length > 0) ? hackathon.faqs : [
                  {
                    question: 'Who can register and participate in this hackathon?',
                    answer: 'Participation is 100% free and open to developers, designers, and students worldwide.'
                  },
                  {
                    question: 'Can I participate solo or do I need a squad?',
                    answer: 'You can participate solo or collaborate with a team of up to 4 members. Use the "Find Teammates" tab to discover teammates.'
                  },
                  {
                    question: 'What are the required deliverables?',
                    answer: 'A public GitHub/GitLab repository, an elevator pitch with architectural summary, and a live demo or video walkthrough.'
                  },
                  {
                    question: 'When will prizes be distributed?',
                    answer: 'Winners will be officially announced after judge evaluations are finalized, and prize payouts are handled directly by the organizers and sponsor foundations.'
                  }
                ]).map((faq, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-blue-400" />
                      {faq.question}
                    </h4>
                    <p className="text-xs text-slate-400 pl-6 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
