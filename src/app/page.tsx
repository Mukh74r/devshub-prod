'use client';

import React, { useState } from 'react';
import { useHackathon } from '@/context/HackathonContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HackathonCard } from '@/components/hackathons/HackathonCard';
import { HackathonFilter } from '@/components/hackathons/HackathonFilter';
import { HackathonDetailView } from '@/components/hackathons/HackathonDetailView';
import { TeamFinder } from '@/components/teams/TeamFinder';
import { CreateTeamModal } from '@/components/teams/CreateTeamModal';
import { SubmissionPortal } from '@/components/submissions/SubmissionPortal';
import { ProjectDetailModal } from '@/components/submissions/ProjectDetailModal';
import { JudgingPortal } from '@/components/judging/JudgingPortal';
import { OrganizerDashboard } from '@/components/organizer/OrganizerDashboard';
import { CreateHackathonModal } from '@/components/organizer/CreateHackathonModal';
import { LeaderboardView } from '@/components/leaderboard/LeaderboardView';
import { SupportModal } from '@/components/common/SupportModal';
import { Hackathon, Submission } from '@/types';
import { 
  Trophy, 
  Sparkles, 
  Users, 
  Flame, 
  Plus, 
  ArrowRight, 
  Globe, 
  ShieldCheck, 
  Zap,
  Code2,
  Award,
  HelpCircle
} from 'lucide-react';

export default function HomePage() {
  const { 
    hackathons, 
    bookmarkedHackathons,
    submissions,
    teams,
  } = useHackathon();

  // Navigation and active view state
  const [activeView, setActiveView] = useState<string>('explore'); // 'explore', 'detail', 'teams', 'leaderboard', 'organizer', 'judging'
  const [selectedHackathon, setSelectedHackathon] = useState<Hackathon | null>(null);
  
  // Search and Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedTag, setSelectedTag] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  // Modals state
  const [isCreateHackathonOpen, setIsCreateHackathonOpen] = useState(false);
  const [isCreateTeamOpen, setIsCreateTeamOpen] = useState(false);
  const [isSubmissionPortalOpen, setIsSubmissionPortalOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [activeSubmissionDetail, setActiveSubmissionDetail] = useState<Submission | null>(null);
  const [targetHackathonForModal, setTargetHackathonForModal] = useState<Hackathon | null>(null);

  // Filter hackathons
  const filteredHackathons = hackathons
    .filter((h) => {
      // Search filter
      const matchesSearch = 
        h.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      // Status filter
      const matchesStatus = selectedStatus === 'all' || h.status === selectedStatus;

      // Tag filter
      const matchesTag = selectedTag === '' || h.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase());

      // Bookmark filter
      const matchesBookmark = !onlyBookmarked || bookmarkedHackathons.includes(h.id);

      return matchesSearch && matchesStatus && matchesTag && matchesBookmark;
    })
    .sort((a, b) => {
      if (sortBy === 'prize-high') return b.totalPrizePool - a.totalPrizePool;
      if (sortBy === 'participants') return b.participantsCount - a.participantsCount;
      if (sortBy === 'deadline') return new Date(a.submissionDeadline).getTime() - new Date(b.submissionDeadline).getTime();
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });

  const handleSelectHackathon = (hackathon: Hackathon) => {
    setSelectedHackathon(hackathon);
    setActiveView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSubmitModal = (hackathon: Hackathon) => {
    setTargetHackathonForModal(hackathon);
    setIsSubmissionPortalOpen(true);
  };

  const handleOpenCreateTeamModal = (hackathon: Hackathon) => {
    setTargetHackathonForModal(hackathon);
    setIsCreateTeamOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#080c14] text-slate-100 selection:bg-blue-500 selection:text-white">
      
      {/* Top Main Navigation */}
      <Navbar
        onOpenCreateHackathon={() => setIsCreateHackathonOpen(true)}
        onOpenSupport={() => setIsSupportModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeView={activeView}
        setActiveView={(v) => {
          setActiveView(v);
          if (v !== 'detail') setSelectedHackathon(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* VIEW 1: EXPLORE / DISCOVERY HUB */}
        {activeView === 'explore' && (
          <div className="space-y-12 animate-in fade-in duration-300">
            
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-blue-950/40 via-slate-900/60 to-slate-950 border border-slate-800/80 p-8 sm:p-12 shadow-2xl">
              <div className="max-w-3xl space-y-6">
                
                {/* Live Pill Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                  <span>The Premier Online Hackathon Platform</span>
                </div>

                {/* Main Headline */}
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                  Build the Future. <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                    Compete Globally. Win Big.
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  Discover online hackathons across AI, Web3, FinTech, and Open Source. 
                  Form squads with global developers, submit projects, and get evaluated by top industry judges.
                </p>

                {/* Hero CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      const featuredH = hackathons.find((h) => h.featured) || hackathons[0];
                      if (featuredH) handleSelectHackathon(featuredH);
                    }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-bold shadow-xl shadow-blue-500/25 transition-all hover:scale-105 flex items-center gap-2"
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    Explore Featured Hackathon
                  </button>

                  <button
                    onClick={() => setIsCreateHackathonOpen(true)}
                    className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Host Your Hackathon
                  </button>
                </div>

                {/* Mini Platform Stats */}
                <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-8 text-xs text-slate-400">
                  <div>
                    <span className="text-base font-extrabold text-white">12,400+</span> Builders Worldwide
                  </div>
                  <div>
                    <span className="text-base font-extrabold text-amber-400">$345,000+</span> Total Prizes
                  </div>
                  <div>
                    <span className="text-base font-extrabold text-emerald-400">100%</span> Open & Online
                  </div>
                </div>

              </div>
            </div>

            {/* Hackathon Discovery & Filter Bar */}
            <div className="space-y-6">
              <HackathonFilter
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
                selectedTag={selectedTag}
                onTagChange={setSelectedTag}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onlyBookmarked={onlyBookmarked}
                onToggleOnlyBookmarked={() => setOnlyBookmarked(!onlyBookmarked)}
                totalCount={filteredHackathons.length}
              />

              {/* Hackathons Grid */}
              {filteredHackathons.length === 0 ? (
                <div className="text-center py-20 p-8 rounded-3xl bg-slate-900 border border-slate-800">
                  <Trophy className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <p className="text-base font-bold text-white">No hackathons match your search</p>
                  <p className="text-xs text-slate-400 mt-1 mb-4">Try clearing filters or search for another keyword.</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedStatus('all');
                      setSelectedTag('');
                      setOnlyBookmarked(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredHackathons.map((hackathon) => (
                    <HackathonCard
                      key={hackathon.id}
                      hackathon={hackathon}
                      onSelect={handleSelectHackathon}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* VIEW 2: HACKATHON DETAIL HUB */}
        {activeView === 'detail' && selectedHackathon && (
          <HackathonDetailView
            hackathon={selectedHackathon}
            onBack={() => {
              setSelectedHackathon(null);
              setActiveView('explore');
            }}
            onOpenSubmitModal={handleOpenSubmitModal}
            onOpenCreateTeamModal={handleOpenCreateTeamModal}
            onSelectProject={(sub) => setActiveSubmissionDetail(sub)}
          />
        )}

        {/* VIEW 3: MATCHMAKING / SQUAD FINDER */}
        {activeView === 'teams' && (
          <TeamFinder
            onOpenCreateTeam={() => {
              setTargetHackathonForModal(hackathons[0]);
              setIsCreateTeamOpen(true);
            }}
          />
        )}

        {/* VIEW 4: LEADERBOARD & RANKINGS */}
        {activeView === 'leaderboard' && (
          <LeaderboardView
            onSelectProject={(sub) => setActiveSubmissionDetail(sub)}
          />
        )}

        {/* VIEW 5: ORGANIZER DASHBOARD */}
        {activeView === 'organizer' && (
          <OrganizerDashboard
            onOpenCreateHackathon={() => setIsCreateHackathonOpen(true)}
            onSelectProject={(sub) => setActiveSubmissionDetail(sub)}
          />
        )}

        {/* VIEW 6: JUDGING PORTAL */}
        {activeView === 'judging' && (
          <JudgingPortal
            onSelectProject={(sub) => setActiveSubmissionDetail(sub)}
          />
        )}

      </main>

      {/* MODALS */}

      {/* Create Hackathon Modal */}
      <CreateHackathonModal
        isOpen={isCreateHackathonOpen}
        onClose={() => setIsCreateHackathonOpen(false)}
      />

      {/* Create Team Modal */}
      <CreateTeamModal
        hackathon={targetHackathonForModal}
        isOpen={isCreateTeamOpen}
        onClose={() => setIsCreateTeamOpen(false)}
      />

      {/* Submission Portal Modal */}
      <SubmissionPortal
        hackathon={targetHackathonForModal}
        isOpen={isSubmissionPortalOpen}
        onClose={() => setIsSubmissionPortalOpen(false)}
        onSuccess={(newSub) => {
          setIsSubmissionPortalOpen(false);
          setActiveSubmissionDetail(newSub);
        }}
      />

      {/* Project Detail Inspection Modal */}
      <ProjectDetailModal
        submission={activeSubmissionDetail}
        isOpen={!!activeSubmissionDetail}
        onClose={() => setActiveSubmissionDetail(null)}
        onOpenJudging={(sub) => {
          setActiveSubmissionDetail(null);
          setActiveView('judging');
        }}
      />

      {/* Open Source Support & Community Modal */}
      <SupportModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
      />

      {/* Floating Support Button */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setIsSupportModalOpen(true)}
          className="group px-4 py-2.5 rounded-full bg-slate-900/90 hover:bg-blue-600 border border-slate-700/80 hover:border-blue-500 text-slate-300 hover:text-white text-xs font-bold shadow-2xl backdrop-blur-md transition-all flex items-center gap-2 hover:scale-105"
        >
          <HelpCircle className="w-4 h-4 text-blue-400 group-hover:text-white" />
          <span>Support & Help</span>
        </button>
      </div>

      {/* Global Footer */}
      <Footer />

    </div>
  );
}
