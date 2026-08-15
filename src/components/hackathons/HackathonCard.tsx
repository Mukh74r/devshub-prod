'use client';

import React from 'react';
import { Hackathon } from '@/types';
import { useHackathon } from '@/context/HackathonContext';
import { 
  Trophy, 
  Users, 
  Clock, 
  CheckCircle2, 
  Bookmark, 
  ArrowUpRight, 
  Calendar, 
  Sparkles, 
  Layers,
  ShieldCheck
} from 'lucide-react';

import { formatPrizeAmount } from '@/lib/utils';

interface HackathonCardProps {
  hackathon: Hackathon;
  onSelect: (hackathon: Hackathon) => void;
}

export const HackathonCard: React.FC<HackathonCardProps> = ({ hackathon, onSelect }) => {
  const { toggleBookmark, isBookmarked, isRegistered } = useHackathon();
  const bookmarked = isBookmarked(hackathon.id);
  const registered = isRegistered(hackathon.id);

  const getStatusBadge = (status: Hackathon['status']) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Hacking Live
          </span>
        );
      case 'registration_open':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            Registration Open
          </span>
        );
      case 'judging':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            In Judging
          </span>
        );
      case 'upcoming':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            Coming Soon
          </span>
        );
      case 'ended':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-400 border border-slate-700">
            Ended
          </span>
        );
    }
  };

  const formattedPrize = formatPrizeAmount(hackathon.totalPrizePool, hackathon.currency);

  const formattedDate = new Date(hackathon.submissionDeadline).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="group relative rounded-2xl bg-slate-900/90 border border-slate-800/80 hover:border-blue-500/40 shadow-lg hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col overflow-hidden">
      
      {/* Banner image with overlay */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-950">
        <img
          src={hackathon.bannerImage}
          alt={hackathon.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
          <div className="flex items-center gap-2">
            {getStatusBadge(hackathon.status)}
            {hackathon.featured && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border border-amber-500/30">
                <Sparkles className="w-3 h-3" />
                Featured
              </span>
            )}
          </div>

          {/* Bookmark Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleBookmark(hackathon.id);
            }}
            className={`p-2 rounded-xl backdrop-blur-md transition-colors ${
              bookmarked
                ? 'bg-blue-600 text-white'
                : 'bg-slate-950/60 text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
            title={bookmarked ? 'Remove bookmark' : 'Bookmark hackathon'}
          >
            <Bookmark className="w-4 h-4 fill-current" />
          </button>
        </div>

        {/* Prize Pool Floating Badge */}
        <div className="absolute bottom-3 right-3 z-10 px-3 py-1.5 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-700/60 shadow-md">
          <div className="flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-bold text-white tracking-tight">{formattedPrize}</span>
            <span className="text-[10px] text-slate-400 uppercase font-medium">Pool</span>
          </div>
        </div>

        {/* Organizer mini info */}
        <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2">
          <img
            src={hackathon.logoImage}
            alt={hackathon.title}
            className="w-10 h-10 rounded-xl object-cover ring-2 ring-slate-800 bg-slate-900 shadow-md"
          />
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Organizer Title */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-1">
            <span>{hackathon.organizer.name}</span>
            {hackathon.organizer.verified && (
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            )}
          </div>

          {/* Hackathon Title */}
          <h3 
            onClick={() => onSelect(hackathon)}
            className="text-base font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1 cursor-pointer"
          >
            {hackathon.title}
          </h3>

          {/* Tagline */}
          <p className="text-xs text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
            {hackathon.tagline}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {hackathon.tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-800/80 text-slate-300 border border-slate-700/50"
              >
                {tag}
              </span>
            ))}
            {hackathon.tags.length > 3 && (
              <span className="px-1.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-800/50 text-slate-500">
                +{hackathon.tags.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Meta Stats & Footer Actions */}
        <div className="pt-3 border-t border-slate-800/80 space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-slate-500" />
              <span>{hackathon.participantsCount.toLocaleString()} Builders</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>Due {formattedDate}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            {registered ? (
              <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Registered
              </span>
            ) : (
              <span className="text-[11px] text-slate-500">
                {hackathon.mode === 'online' ? '🌐 100% Online' : '📍 Hybrid Event'}
              </span>
            )}

            <button
              onClick={() => onSelect(hackathon)}
              className="px-3.5 py-1.5 rounded-lg bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/20 hover:border-transparent text-xs font-semibold transition-all flex items-center gap-1"
            >
              View Hub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
