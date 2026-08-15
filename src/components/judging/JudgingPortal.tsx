'use client';

import React, { useState } from 'react';
import { useHackathon } from '@/context/HackathonContext';
import { Submission, Hackathon, RubricCriteria } from '@/types';
import { 
  Award, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  Sliders, 
  Sparkles, 
  Send, 
  Eye, 
  ChevronRight, 
  AlertCircle,
  Trophy
} from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';

interface JudgingPortalProps {
  onSelectProject?: (submission: Submission) => void;
}

export const JudgingPortal: React.FC<JudgingPortalProps> = ({ onSelectProject }) => {
  const { 
    hackathons, 
    submissions, 
    currentUser, 
    submitJudgeScore 
  } = useHackathon();

  const [selectedHackathonId, setSelectedHackathonId] = useState(hackathons[0]?.id || '');
  const [activeSubmissionToScore, setActiveSubmissionToScore] = useState<Submission | null>(null);
  
  const activeHackathon = hackathons.find((h) => h.id === selectedHackathonId) || hackathons[0];
  const hackathonSubmissions = submissions.filter((s) => s.hackathonId === selectedHackathonId);
  const rubric = activeHackathon?.rubric || [];

  // Form score state
  const [scores, setScores] = useState<Record<string, number>>({});
  const [comments, setComments] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenScoreModal = (sub: Submission) => {
    setActiveSubmissionToScore(sub);
    const existingScore = sub.judgeScores?.find((js) => js.judgeId === currentUser.id);
    
    if (existingScore) {
      const initial: Record<string, number> = {};
      existingScore.criteriaScores.forEach((cs) => {
        initial[cs.criteriaId] = cs.score;
      });
      setScores(initial);
      setComments(existingScore.comments || '');
    } else {
      // Default to 8/10
      const initial: Record<string, number> = {};
      rubric.forEach((r) => {
        initial[r.id] = 8;
      });
      setScores(initial);
      setComments('');
    }
  };

  const handleScoreChange = (criteriaId: string, val: number) => {
    setScores((prev) => ({ ...prev, [criteriaId]: val }));
  };

  // Compute live weighted average score
  let totalWeight = 0;
  let weightedSum = 0;
  rubric.forEach((r) => {
    const val = scores[r.id] !== undefined ? scores[r.id] : 8;
    weightedSum += val * r.weight;
    totalWeight += r.weight;
  });
  const currentWeightedTotal = totalWeight > 0 ? (weightedSum / totalWeight).toFixed(1) : '8.0';

  const handleSaveEvaluation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSubmissionToScore) return;

    setIsSubmitting(true);
    const criteriaScores = rubric.map((r) => ({
      criteriaId: r.id,
      score: scores[r.id] !== undefined ? scores[r.id] : 8,
    }));

    submitJudgeScore(activeSubmissionToScore.id, {
      criteriaScores,
      comments: comments.trim() || 'Strong execution and impressive architectural approach.',
    });

    setIsSubmitting(false);
    setActiveSubmissionToScore(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Judge Workspace
            </span>
            <span className="text-xs text-slate-400">Logged in as {currentUser.name}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Award className="w-6 h-6 text-purple-400" />
            Judging & Rubric Evaluation Portal
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Evaluate submitted projects on code quality, innovation, feasibility, and design polish.
          </p>
        </div>

        {/* Hackathon Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Hackathon:</span>
          <select
            value={selectedHackathonId}
            onChange={(e) => setSelectedHackathonId(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs font-semibold text-white focus:outline-none focus:border-purple-500"
          >
            {hackathons.map((h) => (
              <option key={h.id} value={h.id}>{h.title}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Assigned Submissions</p>
          <p className="text-2xl font-extrabold text-white">{hackathonSubmissions.length}</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Evaluated by You</p>
          <p className="text-2xl font-extrabold text-emerald-400">
            {hackathonSubmissions.filter((s) => s.judgeScores?.some((js) => js.judgeId === currentUser.id)).length}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active Criteria</p>
          <p className="text-2xl font-extrabold text-purple-400">{rubric.length} Dimensions</p>
        </div>
      </div>

      {/* Submissions Queue Table */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-base font-bold text-white">Submissions Evaluation Queue</h3>
          <span className="text-xs text-slate-400">Select any project to evaluate</span>
        </div>

        {hackathonSubmissions.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-xs">No submissions ready for review in this hackathon yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800">
            {hackathonSubmissions.map((sub) => {
              const myScore = sub.judgeScores?.find((js) => js.judgeId === currentUser.id);
              const isEvaluated = !!myScore;

              return (
                <div
                  key={sub.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={sub.coverImage || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=200&auto=format&fit=crop&q=80'}
                      alt={sub.title}
                      className="w-16 h-16 rounded-xl object-cover ring-1 ring-slate-800 bg-slate-950 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-400">
                          {sub.trackName}
                        </span>
                        <span className="text-xs text-slate-400">Squad: {sub.teamName}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white line-clamp-1">{sub.title}</h4>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{sub.tagline}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                    {/* Status badge */}
                    {isEvaluated ? (
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Score: {sub.calculatedScore}/10
                        </span>
                      </div>
                    ) : (
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
                        Pending Evaluation
                      </span>
                    )}

                    {onSelectProject && (
                      <button
                        onClick={() => onSelectProject(sub)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                        title="Inspect Project Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      onClick={() => handleOpenScoreModal(sub)}
                      className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md shadow-purple-500/20 transition-all flex items-center gap-1.5"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      {isEvaluated ? 'Edit Score' : 'Evaluate'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive Rubric Scoring Modal */}
      {activeSubmissionToScore && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
            onClick={() => setActiveSubmissionToScore(null)}
          />

          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-800 bg-slate-950/70 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Scoring Rubric</span>
                <h3 className="text-base font-bold text-white">{activeSubmissionToScore.title}</h3>
                <p className="text-xs text-slate-400">Squad: {activeSubmissionToScore.teamName}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-500 font-bold uppercase">Weighted Score</p>
                <p className="text-2xl font-black text-amber-400">{currentWeightedTotal} / 10</p>
              </div>
            </div>

            {/* Quick Link bar */}
            <div className="px-6 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center gap-4 text-xs">
              {activeSubmissionToScore.githubUrl && (
                <a
                  href={activeSubmissionToScore.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-white flex items-center gap-1 font-mono"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  Inspect Code Repo
                </a>
              )}
              {activeSubmissionToScore.demoUrl && (
                <a
                  href={activeSubmissionToScore.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Test Live Demo
                </a>
              )}
            </div>

            {/* Form Sliders */}
            <form onSubmit={handleSaveEvaluation} className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-5">
                {rubric.map((crit) => {
                  const val = scores[crit.id] !== undefined ? scores[crit.id] : 8;
                  return (
                    <div key={crit.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-white">{crit.name}</span>
                          <span className="text-[10px] text-purple-400 font-semibold ml-2">({crit.weight}% weight)</span>
                        </div>
                        <span className="text-sm font-black text-amber-400">{val} / 10</span>
                      </div>
                      <p className="text-[11px] text-slate-400">{crit.description}</p>
                      
                      <div className="flex items-center gap-3 pt-1">
                        <input
                          type="range"
                          min="1"
                          max="10"
                          step="0.5"
                          value={val}
                          onChange={(e) => handleScoreChange(crit.id, parseFloat(e.target.value))}
                          className="flex-1 accent-purple-500 cursor-pointer"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Written Feedback */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Written Feedback & Technical Notes
                </label>
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Provide constructive feedback for the hacker team and notes for organizers..."
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveSubmissionToScore(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-purple-500/25 flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Save & Publish Evaluation
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
