'use client';

import React, { useState } from 'react';
import { useHackathon } from '@/context/HackathonContext';
import { Submission, Hackathon } from '@/types';
import { 
  Trophy, 
  Award, 
  Crown, 
  Medal, 
  ExternalLink, 
  ThumbsUp, 
  Eye, 
  Sparkles, 
  Flame,
  CheckCircle2
} from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';

interface LeaderboardViewProps {
  onSelectProject?: (sub: Submission) => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ onSelectProject }) => {
  const { hackathons, submissions, users } = useHackathon();
  const [selectedHackathonId, setSelectedHackathonId] = useState<string>(hackathons[0]?.id || '');
  const [selectedViewTab, setSelectedViewTab] = useState<'hackathon' | 'global_devs'>('hackathon');

  const activeHackathon = hackathons.find((h) => h.id === selectedHackathonId) || hackathons[0];
  
  // Sort submissions for this hackathon by score or upvotes
  const hackathonSubmissions = submissions
    .filter((s) => s.hackathonId === selectedHackathonId)
    .sort((a, b) => {
      const scoreA = a.calculatedScore || 0;
      const scoreB = b.calculatedScore || 0;
      if (scoreB !== scoreA) return scoreB - scoreA;
      return b.upvotes - a.upvotes;
    });

  const firstPlace = hackathonSubmissions[0];
  const secondPlace = hackathonSubmissions[1];
  const thirdPlace = hackathonSubmissions[2];
  const remainingPlaces = hackathonSubmissions.slice(3);

  // Global top builders
  const topBuilders = [...users].sort((a, b) => (b.winsCount * 10 + b.hackathonsCount) - (a.winsCount * 10 + a.hackathonsCount));

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Official Rankings & Hall of Fame
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Trophy className="w-6 h-6 text-amber-400" />
            Hackathon Arena Leaderboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Verified scores, judge rankings, and global builder reputation scores.
          </p>
        </div>

        {/* Tab & Hackathon Dropdown */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl">
            <button
              onClick={() => setSelectedViewTab('hackathon')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedViewTab === 'hackathon'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Hackathon Standings
            </button>
            <button
              onClick={() => setSelectedViewTab('global_devs')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedViewTab === 'global_devs'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Global Hall of Fame
            </button>
          </div>

          {selectedViewTab === 'hackathon' && (
            <select
              value={selectedHackathonId}
              onChange={(e) => setSelectedHackathonId(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs font-semibold text-white focus:outline-none focus:border-amber-500"
            >
              {hackathons.map((h) => (
                <option key={h.id} value={h.id}>{h.title}</option>
              ))}
            </select>
          )}
        </div>
      </div>

      {selectedViewTab === 'hackathon' ? (
        <div className="space-y-10">
          
          {/* Top 3 Podium Cards */}
          {hackathonSubmissions.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end pt-4">
              
              {/* 2ND PLACE PODIUM */}
              {secondPlace && (
                <div className="order-2 md:order-1 p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex flex-col items-center text-center space-y-3 relative shadow-xl">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-300 flex items-center justify-center font-black text-lg border border-slate-700 shadow-md">
                    <Medal className="w-6 h-6 text-slate-300" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300 uppercase">
                    2nd Place • Runner-Up
                  </span>
                  
                  <img
                    src={secondPlace.coverImage || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=200&auto=format&fit=crop&q=80'}
                    alt={secondPlace.title}
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-700"
                  />

                  <div>
                    <h3 className="text-sm font-bold text-white line-clamp-1">{secondPlace.title}</h3>
                    <p className="text-xs text-slate-400">By {secondPlace.teamName}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="px-3 py-1 rounded-xl bg-amber-500/10 text-amber-300 font-black text-sm">
                      {secondPlace.calculatedScore || 9.1} / 10
                    </span>
                    <span className="text-xs font-bold text-emerald-400">$15,000 USD</span>
                  </div>

                  {onSelectProject && (
                    <button
                      onClick={() => onSelectProject(secondPlace)}
                      className="w-full py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold"
                    >
                      Inspect Project
                    </button>
                  )}
                </div>
              )}

              {/* 1ST PLACE CHAMPION PODIUM */}
              {firstPlace && (
                <div className="order-1 md:order-2 p-8 rounded-3xl bg-gradient-to-b from-amber-500/15 via-slate-900 to-slate-950 border border-amber-500/40 hover:border-amber-500/60 transition-all flex flex-col items-center text-center space-y-4 relative shadow-2xl scale-105 z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 flex items-center justify-center font-black text-xl shadow-lg shadow-amber-500/25">
                    <Crown className="w-8 h-8 fill-current text-slate-950" />
                  </div>
                  
                  <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-500/20 text-amber-300 uppercase tracking-wider border border-amber-500/30">
                    🏆 Grand Champion
                  </span>

                  <img
                    src={firstPlace.coverImage || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=200&auto=format&fit=crop&q=80'}
                    alt={firstPlace.title}
                    className="w-20 h-20 rounded-2xl object-cover ring-4 ring-amber-500/30 shadow-lg"
                  />

                  <div>
                    <h3 className="text-base font-bold text-white line-clamp-1">{firstPlace.title}</h3>
                    <p className="text-xs text-slate-400">By {firstPlace.teamName}</p>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <span className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-black text-base shadow-md">
                      {firstPlace.calculatedScore || 9.5} / 10
                    </span>
                    <span className="text-sm font-black text-amber-400">$30,000 USD</span>
                  </div>

                  {onSelectProject && (
                    <button
                      onClick={() => onSelectProject(firstPlace)}
                      className="w-full py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 text-xs font-bold shadow-md shadow-amber-500/20"
                    >
                      Inspect Champion Project
                    </button>
                  )}
                </div>
              )}

              {/* 3RD PLACE PODIUM */}
              {thirdPlace && (
                <div className="order-3 p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex flex-col items-center text-center space-y-3 relative shadow-xl">
                  <div className="w-12 h-12 rounded-2xl bg-amber-900/40 text-amber-600 flex items-center justify-center font-black text-lg border border-amber-700/50 shadow-md">
                    <Medal className="w-6 h-6 text-amber-600" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-900/30 text-amber-500 uppercase">
                    3rd Place • Finalist
                  </span>

                  <img
                    src={thirdPlace.coverImage || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=200&auto=format&fit=crop&q=80'}
                    alt={thirdPlace.title}
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-700"
                  />

                  <div>
                    <h3 className="text-sm font-bold text-white line-clamp-1">{thirdPlace.title}</h3>
                    <p className="text-xs text-slate-400">By {thirdPlace.teamName}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="px-3 py-1 rounded-xl bg-amber-500/10 text-amber-300 font-black text-sm">
                      {thirdPlace.calculatedScore || 8.8} / 10
                    </span>
                    <span className="text-xs font-bold text-emerald-400">$10,000 USD</span>
                  </div>

                  {onSelectProject && (
                    <button
                      onClick={() => onSelectProject(thirdPlace)}
                      className="w-full py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold"
                    >
                      Inspect Project
                    </button>
                  )}
                </div>
              )}

            </div>
          )}

          {/* Full Ranked Table */}
          <div className="rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">Full Leaderboard & Results</h3>
                <p className="text-xs text-slate-400">All submissions ranked by judge scores and community endorsements</p>
              </div>
            </div>

            {hackathonSubmissions.length === 0 ? (
              <div className="p-12 text-center text-slate-500 text-xs">
                No submissions ranked yet for this hackathon.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
                    <tr>
                      <th className="p-3.5 w-12 text-center">Rank</th>
                      <th className="p-3.5">Project Title</th>
                      <th className="p-3.5">Track</th>
                      <th className="p-3.5">Score</th>
                      <th className="p-3.5">Upvotes</th>
                      <th className="p-3.5 text-right">Links</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {hackathonSubmissions.map((sub, idx) => (
                      <tr key={sub.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-3.5 text-center font-black">
                          {idx === 0 ? (
                            <span className="text-amber-400">🥇 1</span>
                          ) : idx === 1 ? (
                            <span className="text-slate-300">🥈 2</span>
                          ) : idx === 2 ? (
                            <span className="text-amber-600">🥉 3</span>
                          ) : (
                            <span className="text-slate-500">#{idx + 1}</span>
                          )}
                        </td>

                        <td className="p-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={sub.coverImage || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=100&auto=format&fit=crop&q=80'}
                              alt={sub.title}
                              className="w-8 h-8 rounded-lg object-cover bg-slate-950"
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

                        <td className="p-3.5 font-bold text-amber-400">
                          {sub.calculatedScore ? `${sub.calculatedScore} / 10` : 'Pending'}
                        </td>

                        <td className="p-3.5 font-medium text-slate-300">
                          {sub.upvotes} votes
                        </td>

                        <td className="p-3.5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {sub.githubUrl && (
                              <a
                                href={sub.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
                              >
                                <GithubIcon className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {onSelectProject && (
                              <button
                                onClick={() => onSelectProject(sub)}
                                className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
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
      ) : (
        /* GLOBAL HALL OF FAME */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topBuilders.map((builder, idx) => (
            <div
              key={builder.id}
              className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 transition-all flex items-start gap-4"
            >
              <img
                src={builder.avatar}
                alt={builder.name}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-slate-700 shrink-0"
              />
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white truncate">{builder.name}</h3>
                  <span className="text-xs font-black text-amber-400">#{idx + 1}</span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{builder.headline}</p>
                <div className="flex items-center gap-3 pt-2 text-[11px] text-slate-400">
                  <span>🏆 <strong>{builder.winsCount}</strong> Wins</span>
                  <span>⚔️ <strong>{builder.hackathonsCount}</strong> Hackathons</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
