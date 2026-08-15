'use client';

import React, { useState } from 'react';
import { useHackathon } from '@/context/HackathonContext';
import { Users, UserPlus, Search, Shield, Check, Plus, Code, Sparkles, ArrowRight } from 'lucide-react';
import { Team } from '@/types';

interface TeamFinderProps {
  hackathonId?: string;
  onOpenCreateTeam: () => void;
}

export const TeamFinder: React.FC<TeamFinderProps> = ({ hackathonId, onOpenCreateTeam }) => {
  const { teams, joinTeam, currentUser, hackathons } = useHackathon();
  const [selectedRoleFilter, setSelectedRoleFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [joiningTeamId, setJoiningTeamId] = useState<string | null>(null);
  const [selectedJoinRole, setSelectedJoinRole] = useState('');

  // Filter teams by hackathon if supplied
  const relevantTeams = hackathonId 
    ? teams.filter((t) => t.hackathonId === hackathonId)
    : teams;

  const filteredTeams = relevantTeams.filter((t) => {
    const matchesSearch = 
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.neededSkills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesRole = 
      selectedRoleFilter === '' ||
      t.openRoles.some((r) => r.toLowerCase().includes(selectedRoleFilter.toLowerCase()));

    return matchesSearch && matchesRole;
  });

  const handleJoinClick = (team: Team, role: string) => {
    joinTeam(team.id, role);
    setJoiningTeamId(null);
    setSelectedJoinRole('');
  };

  const ALL_ROLE_FILTERS = [
    'All Roles',
    'Frontend',
    'Backend',
    'AI / ML',
    'UI/UX Designer',
    'Smart Contract',
    'DevOps',
  ];

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-400" />
            Squad Matchmaking & Teammate Finder
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Connect with developers worldwide or invite specialists to join your squad.
          </p>
        </div>

        <button
          onClick={onOpenCreateTeam}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Form a Squad
        </button>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search teams by name, stack, or idea..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Role Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {ALL_ROLE_FILTERS.map((rf) => {
            const isSelected = selectedRoleFilter === rf || (selectedRoleFilter === '' && rf === 'All Roles');
            return (
              <button
                key={rf}
                onClick={() => setSelectedRoleFilter(rf === 'All Roles' ? '' : rf)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-300 border border-slate-800'
                }`}
              >
                {rf}
              </button>
            );
          })}
        </div>

      </div>

      {/* Teams Grid */}
      {filteredTeams.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-2xl bg-slate-900 border border-slate-800">
          <Users className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-sm font-bold text-slate-300">No teams found matching your filters</p>
          <p className="text-xs text-slate-500 mt-1 mb-4">Be the pioneer and form the first squad!</p>
          <button
            onClick={onOpenCreateTeam}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold"
          >
            Form a Squad
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeams.map((team) => {
            const isMember = team.members.some((m) => m.userId === currentUser.id);
            const parentHackathon = hackathons.find((h) => h.id === team.hackathonId);

            return (
              <div
                key={team.id}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  
                  {/* Top hackathon tag */}
                  {parentHackathon && !hackathonId && (
                    <div className="flex items-center gap-1.5 text-[11px] text-blue-400 font-semibold truncate">
                      <Sparkles className="w-3 h-3 shrink-0" />
                      <span className="truncate">{parentHackathon.title}</span>
                    </div>
                  )}

                  {/* Team Title & Tagline */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-white">{team.name}</h3>
                      {team.isLookingForMembers ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                          Recruiting
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400 shrink-0">
                          Squad Full
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {team.tagline}
                    </p>
                  </div>

                  {/* Members list */}
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Current Members</p>
                    <div className="flex flex-wrap items-center gap-2">
                      {team.members.map((m) => (
                        <div
                          key={m.userId}
                          className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300"
                        >
                          <img src={m.avatar} alt={m.name} className="w-4 h-4 rounded-full object-cover" />
                          <span className="text-[11px] font-medium">{m.name}</span>
                          {m.isLeader && <span className="text-[9px] text-amber-400 font-bold">★</span>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Needed roles & skills */}
                  {team.openRoles.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Open Roles Needed</p>
                      <div className="flex flex-wrap gap-1.5">
                        {team.openRoles.map((role, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/20"
                          >
                            + {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Skills tags */}
                  {team.neededSkills.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {team.neededSkills.map((sk, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-slate-800 text-slate-400"
                        >
                          #{sk}
                        </span>
                      ))}
                    </div>
                  )}

                </div>

                {/* Footer Join Action */}
                <div className="pt-3 border-t border-slate-800/80">
                  {isMember ? (
                    <div className="text-center py-1.5 px-3 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-semibold flex items-center justify-center gap-1.5">
                      <Check className="w-3.5 h-3.5" />
                      You are in this squad
                    </div>
                  ) : team.openRoles.length > 0 ? (
                    joiningTeamId === team.id ? (
                      <div className="space-y-2 p-2 rounded-xl bg-slate-950 border border-slate-800">
                        <label className="text-[10px] font-semibold text-slate-400">Select role you will contribute:</label>
                        <select
                          value={selectedJoinRole}
                          onChange={(e) => setSelectedJoinRole(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg p-1.5 text-xs text-white"
                        >
                          <option value="">-- Choose Role --</option>
                          {team.openRoles.map((r, i) => (
                            <option key={i} value={r}>{r}</option>
                          ))}
                        </select>
                        <div className="flex gap-2 pt-1">
                          <button
                            onClick={() => setJoiningTeamId(null)}
                            className="flex-1 py-1 rounded-lg text-xs text-slate-400 hover:text-white"
                          >
                            Cancel
                          </button>
                          <button
                            disabled={!selectedJoinRole}
                            onClick={() => handleJoinClick(team, selectedJoinRole)}
                            className="flex-1 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold"
                          >
                            Confirm Join
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setJoiningTeamId(team.id);
                          setSelectedJoinRole(team.openRoles[0] || '');
                        }}
                        className="w-full py-2 rounded-xl bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/20 hover:border-transparent text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        Join this Squad
                      </button>
                    )
                  ) : (
                    <button
                      disabled
                      className="w-full py-2 rounded-xl bg-slate-800 text-slate-500 text-xs font-medium cursor-not-allowed"
                    >
                      Team Full
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
