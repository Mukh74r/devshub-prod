'use client';

import React, { useState } from 'react';
import { useHackathon } from '@/context/HackathonContext';
import { Hackathon, Submission, HackathonStatus, Announcement } from '@/types';
import { 
  LayoutDashboard, 
  Users, 
  Trophy, 
  Award, 
  Plus, 
  Radio, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Eye, 
  TrendingUp, 
  Download,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';

interface OrganizerDashboardProps {
  onOpenCreateHackathon: () => void;
  onSelectProject?: (sub: Submission) => void;
}

export const OrganizerDashboard: React.FC<OrganizerDashboardProps> = ({
  onOpenCreateHackathon,
  onSelectProject,
}) => {
  const { 
    hackathons, 
    submissions, 
    currentUser, 
    teams, 
    updateSubmission, 
    updateHackathon,
    addAnnouncement
  } = useHackathon();

  const [selectedHackathonId, setSelectedHackathonId] = useState<string>(hackathons[0]?.id || '');
  const [submissionFilterStatus, setSubmissionFilterStatus] = useState<string>('all');
  
  // Announcement Broadcast State
  const [isAnnounceModalOpen, setIsAnnounceModalOpen] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annCategory, setAnnCategory] = useState<'general' | 'deadline' | 'workshop' | 'winner'>('general');

  const activeHackathon = hackathons.find((h) => h.id === selectedHackathonId) || hackathons[0];
  const hackathonSubmissions = submissions.filter((s) => s.hackathonId === selectedHackathonId);
  const hackathonTeams = teams.filter((t) => t.hackathonId === selectedHackathonId);

  // Platform metrics
  const totalBuilders = hackathons.reduce((acc, h) => acc + h.participantsCount, 0);
  const totalSubmissions = submissions.length;
  const totalPrizePool = hackathons.reduce((acc, h) => acc + h.totalPrizePool, 0);

  const filteredSubmissions = hackathonSubmissions.filter((s) => {
    if (submissionFilterStatus === 'all') return true;
    return s.status === submissionFilterStatus;
  });

  const handleStatusChange = (subId: string, newStatus: Submission['status']) => {
    updateSubmission(subId, { status: newStatus });
  };

  const handleHackathonStatusChange = (newStatus: HackathonStatus) => {
    if (activeHackathon) {
      updateHackathon(activeHackathon.id, { status: newStatus });
    }
  };

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim() || !activeHackathon) return;

    addAnnouncement(activeHackathon.id, annTitle.trim(), annContent.trim(), annCategory);
    setAnnTitle('');
    setAnnContent('');
    setIsAnnounceModalOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner / Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
              Organizer Command Center
            </span>
            <span className="text-xs text-slate-400">Managing as {currentUser.name}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <LayoutDashboard className="w-6 h-6 text-blue-400" />
            Hackathon Organization & Control Suite
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Live telemetry, participant rosters, submissions management, and judge coordination.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAnnounceModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Radio className="w-4 h-4 text-blue-400" />
            Broadcast Alert
          </button>

          <button
            onClick={onOpenCreateHackathon}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Host Hackathon
          </button>
        </div>
      </div>

      {/* Global Telemetry Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Registered</span>
            <Users className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-2xl font-extrabold text-white">{totalBuilders.toLocaleString()}</p>
          <p className="text-[10px] text-emerald-400 font-medium">+14% vs last week</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Submitted Projects</span>
            <Trophy className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-extrabold text-white">{totalSubmissions}</p>
          <p className="text-[10px] text-blue-400 font-medium">84 verified in review</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active Prize Pool</span>
            <Sparkles className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-400">${totalPrizePool.toLocaleString()} USD</p>
          <p className="text-[10px] text-slate-500 font-medium">Guaranteed sponsor escrows</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Squads Formed</span>
            <TrendingUp className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-extrabold text-white">{teams.length}</p>
          <p className="text-[10px] text-purple-400 font-medium">Global matchmaking live</p>
        </div>

      </div>

      {/* Selected Hackathon Manager Card */}
      {activeHackathon && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">Active Management View</span>
              <h2 className="text-xl font-bold text-white mt-0.5">{activeHackathon.title}</h2>
              <p className="text-xs text-slate-400">Status: <strong className="text-white capitalize">{activeHackathon.status.replace('_', ' ')}</strong></p>
            </div>

            {/* Switch Hackathon & Quick Stage Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedHackathonId}
                onChange={(e) => setSelectedHackathonId(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-blue-500"
              >
                {hackathons.map((h) => (
                  <option key={h.id} value={h.id}>{h.title}</option>
                ))}
              </select>

              <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 p-1 rounded-xl">
                {(['registration_open', 'active', 'judging', 'ended'] as HackathonStatus[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleHackathonStatusChange(st)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-colors ${
                      activeHackathon.status === st
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {st.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Submissions Management Table */}
          <div className="space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white">Submitted Projects Roster ({hackathonSubmissions.length})</h3>
                <p className="text-xs text-slate-400">Review project artifacts, assign statuses, and crown winners</p>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 p-1 rounded-xl">
                {['all', 'submitted', 'under_review', 'finalist', 'winner'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setSubmissionFilterStatus(st)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition-colors ${
                      submissionFilterStatus === st
                        ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {st.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {filteredSubmissions.length === 0 ? (
              <div className="p-8 text-center bg-slate-950 rounded-2xl border border-slate-800 text-slate-500 text-xs">
                No submissions found matching the selected filter.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
                    <tr>
                      <th className="p-3.5">Project</th>
                      <th className="p-3.5">Track</th>
                      <th className="p-3.5">Judge Score</th>
                      <th className="p-3.5">Upvotes</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredSubmissions.map((sub) => (
                      <tr key={sub.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={sub.coverImage || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=100&auto=format&fit=crop&q=80'}
                              alt={sub.title}
                              className="w-9 h-9 rounded-lg object-cover bg-slate-950"
                            />
                            <div>
                              <p className="font-bold text-white">{sub.title}</p>
                              <p className="text-[11px] text-slate-400">By {sub.teamName}</p>
                            </div>
                          </div>
                        </td>

                        <td className="p-3.5">
                          <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 font-medium">
                            {sub.trackName}
                          </span>
                        </td>

                        <td className="p-3.5 font-bold">
                          {sub.calculatedScore ? (
                            <span className="text-amber-400">{sub.calculatedScore} / 10</span>
                          ) : (
                            <span className="text-slate-500 font-normal">Pending</span>
                          )}
                        </td>

                        <td className="p-3.5 font-semibold text-slate-200">
                          {sub.upvotes}
                        </td>

                        <td className="p-3.5">
                          <select
                            value={sub.status}
                            onChange={(e) => handleStatusChange(sub.id, e.target.value as Submission['status'])}
                            className="bg-slate-950 border border-slate-800 text-xs rounded-lg px-2 py-1 text-slate-200 focus:outline-none focus:border-blue-500"
                          >
                            <option value="submitted">Submitted</option>
                            <option value="under_review">Under Review</option>
                            <option value="finalist">Finalist</option>
                            <option value="winner">Winner 🏆</option>
                          </select>
                        </td>

                        <td className="p-3.5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {sub.githubUrl && (
                              <a
                                href={sub.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
                                title="View GitHub"
                              >
                                <GithubIcon className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {onSelectProject && (
                              <button
                                onClick={() => onSelectProject(sub)}
                                className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
                                title="Inspect Details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>

        </div>
      )}

      {/* Broadcast Announcement Modal */}
      {isAnnounceModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setIsAnnounceModalOpen(false)}
          />

          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 z-10 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Radio className="w-4 h-4 text-blue-400" />
                Broadcast Hackathon Alert
              </h3>
              <button onClick={() => setIsAnnounceModalOpen(false)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <form onSubmit={handleSendBroadcast} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Announcement Title *</label>
                <input
                  type="text"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g., Final 2 Hours: Testing Checklist & Live Stream Link"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                <select
                  value={annCategory}
                  onChange={(e) => setAnnCategory(e.target.value as Announcement['category'])}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                >
                  <option value="general">General Broadcast</option>
                  <option value="deadline">Deadline Reminder</option>
                  <option value="workshop">Workshop / Live AMA</option>
                  <option value="winner">Winner Announcement</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Message Content *</label>
                <textarea
                  value={annContent}
                  onChange={(e) => setAnnContent(e.target.value)}
                  placeholder="Write clear notice for all enrolled participants..."
                  rows={4}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAnnounceModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold"
                >
                  Send Announcement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
