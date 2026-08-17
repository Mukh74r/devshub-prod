'use client';

import React, { useState } from 'react';
import { Submission, Hackathon } from '@/types';
import { useHackathon } from '@/context/HackathonContext';
import { 
  X, 
  ThumbsUp, 
  ExternalLink, 
  Video, 
  Award, 
  Sparkles, 
  Code2, 
  MessageSquare, 
  CheckCircle2, 
  Share2, 
  Check, 
  ShieldCheck,
  Send
} from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';

interface ProjectDetailModalProps {
  submission: Submission | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenJudging?: (sub: Submission) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  submission,
  isOpen,
  onClose,
  onOpenJudging,
}) => {
  const { toggleUpvote, currentUser, hackathons } = useHackathon();
  const [copied, setCopied] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<{ id: string; user: string; avatar: string; text: string; time: string }[]>([
    {
      id: 'c-1',
      user: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
      text: 'Huge fan of this architecture! The synthetic test generation sandbox is exceptionally well executed.',
      time: '2 hours ago'
    }
  ]);

  if (!isOpen || !submission) return null;

  const parentHackathon = hackathons.find((h) => h.id === submission.hackathonId);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setComments([
      ...comments,
      {
        id: `c-${Date.now()}`,
        user: currentUser.name,
        avatar: currentUser.avatar,
        text: commentText.trim(),
        time: 'Just now'
      }
    ]);
    setCommentText('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Cover Header */}
        <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-slate-950 shrink-0">
          <img
            src={submission.coverImage || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&auto=format&fit=crop&q=80'}
            alt={submission.title}
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

          {/* Close & Share Top Buttons */}
          <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 hover:text-white backdrop-blur-md transition-colors"
              title="Share link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 hover:text-white backdrop-blur-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Title & Squad on Banner */}
          <div className="absolute bottom-6 left-6 right-6 z-10 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40 backdrop-blur-md">
                {submission.trackName || 'General Track'}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-950/80 text-slate-300 border border-slate-800 backdrop-blur-md">
                Squad: {submission.teamName}
              </span>
              {submission.calculatedScore ? (
                <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  Score: {submission.calculatedScore} / 10
                </span>
              ) : null}
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-tight">
              {submission.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl line-clamp-2">
              {submission.tagline}
            </p>
          </div>
        </div>

        {/* Action Link Bar */}
        <div className="px-6 py-4 bg-slate-950/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          
          <div className="flex items-center gap-3">
            {/* Upvote Button */}
            <button
              onClick={() => toggleUpvote(submission.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                submission.hasUpvoted
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <ThumbsUp className={`w-4 h-4 ${submission.hasUpvoted ? 'fill-current' : ''}`} />
              <span>Upvote ({submission.upvotes})</span>
            </button>

            {currentUser.role === 'judge' && onOpenJudging && (
              <button
                onClick={() => onOpenJudging(submission)}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-purple-500/20"
              >
                <Award className="w-4 h-4" />
                Score as Judge
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {submission.githubUrl && (
              <a
                href={submission.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub Repository
              </a>
            )}

            {submission.demoUrl && (
              <a
                href={submission.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-blue-600/15 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/30 hover:border-transparent text-xs font-bold flex items-center gap-2 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                Launch Live Demo
              </a>
            )}
          </div>

        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Tech Stack Pills */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Tech Stack & APIs</h4>
            <div className="flex flex-wrap gap-2">
              {submission.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-950 border border-slate-800 text-blue-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Product Story Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {submission.whatItDoes && (
              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  What It Does
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {submission.whatItDoes}
                </p>
              </div>
            )}

            {submission.howWeBuiltIt && (
              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-emerald-400" />
                  How We Built It
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {submission.howWeBuiltIt}
                </p>
              </div>
            )}

            {submission.challenges && (
              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                <h3 className="text-sm font-bold text-white">Challenges We Encountered</h3>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {submission.challenges}
                </p>
              </div>
            )}

            {submission.accomplishments && (
              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                <h3 className="text-sm font-bold text-white">Accomplishments We Are Proud Of</h3>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {submission.accomplishments}
                </p>
              </div>
            )}

          </div>

          {/* Judge Evaluation Review Section */}
          {submission.judgeScores && submission.judgeScores.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                Judge Panel Evaluation & Rubric Scores
              </h3>
              <div className="space-y-3">
                {submission.judgeScores.map((js, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-950 border border-amber-500/30 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{js.judgeName}</span>
                        <span className="text-[10px] text-slate-500">(Verified Judge)</span>
                      </div>
                      <span className="text-xs font-black text-amber-400">
                        Evaluated on {new Date(js.submittedAt).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                      {js.criteriaScores.map((cs, i) => (
                        <div key={i} className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-center">
                          <p className="text-[10px] text-slate-400 truncate">{cs.criteriaId.replace('rubric-', '')}</p>
                          <p className="text-sm font-bold text-white">{cs.score}/10</p>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs text-slate-300 italic bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                      &ldquo;{js.comments}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Community Discussion & Comments */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-400" />
              Community Discussion ({comments.length})
            </h3>

            {/* Comment Form */}
            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Leave feedback or ask the makers a question..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                Post
              </button>
            </form>

            <div className="space-y-3 pt-2">
              {comments.map((cm) => (
                <div key={cm.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src={cm.avatar} alt={cm.user} className="w-5 h-5 rounded-full object-cover" />
                      <span className="text-xs font-bold text-white">{cm.user}</span>
                    </div>
                    <span className="text-[10px] text-slate-500">{cm.time}</span>
                  </div>
                  <p className="text-xs text-slate-300 pl-7">{cm.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
