'use client';

import React from 'react';
import { Submission } from '@/types';
import { useHackathon } from '@/context/HackathonContext';
import { 
  Trophy, 
  ThumbsUp, 
  ExternalLink, 
  Video, 
  Sparkles, 
  Award,
  Layers
} from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';

interface ProjectCardProps {
  submission: Submission;
  onSelect: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ submission, onSelect }) => {
  const { toggleUpvote } = useHackathon();

  const handleUpvote = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleUpvote(submission.id);
  };

  return (
    <div 
      onClick={onSelect}
      className="group rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 shadow-lg hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
    >
      {/* Cover / Preview Image */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-950">
        <img
          src={submission.coverImage || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80'}
          alt={submission.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 backdrop-blur-md">
            {submission.trackName || 'General Track'}
          </span>

          {submission.calculatedScore && submission.calculatedScore > 0 ? (
            <span className="px-2 py-0.5 rounded-lg text-xs font-black bg-amber-500/20 text-amber-300 border border-amber-500/30 backdrop-blur-md flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              {submission.calculatedScore} / 10
            </span>
          ) : null}
        </div>

        {/* Squad name badge */}
        <div className="absolute bottom-3 left-3 z-10 text-[11px] font-semibold text-slate-300 backdrop-blur-md px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800">
          By {submission.teamName}
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
            {submission.title}
          </h3>
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {submission.tagline}
          </p>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1 pt-1">
            {submission.techStack.slice(0, 4).map((tech, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-950 text-slate-400 border border-slate-800"
              >
                {tech}
              </span>
            ))}
            {submission.techStack.length > 4 && (
              <span className="text-[10px] text-slate-500 self-center">
                +{submission.techStack.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
          
          {/* Upvote Button */}
          <button
            onClick={handleUpvote}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              submission.hasUpvoted
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
            }`}
          >
            <ThumbsUp className={`w-3.5 h-3.5 ${submission.hasUpvoted ? 'fill-current' : ''}`} />
            <span>{submission.upvotes}</span>
          </button>

          {/* Quick External Links */}
          <div className="flex items-center gap-2">
            {submission.githubUrl && (
              <a
                href={submission.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
                title="View GitHub Code"
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </a>
            )}
            {submission.demoUrl && (
              <a
                href={submission.demoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
                title="Open Live Demo"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
