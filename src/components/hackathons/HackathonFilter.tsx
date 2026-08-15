'use client';

import React from 'react';
import { Search, Filter, Bookmark, Sparkles, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { HackathonStatus } from '@/types';

interface HackathonFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedTag: string;
  onTagChange: (tag: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  onlyBookmarked: boolean;
  onToggleOnlyBookmarked: () => void;
  totalCount: number;
}

const STATUS_OPTIONS = [
  { id: 'all', label: 'All Hackathons' },
  { id: 'active', label: '⚡ Hacking Live' },
  { id: 'registration_open', label: '📝 Registration Open' },
  { id: 'upcoming', label: '⏳ Upcoming' },
  { id: 'ended', label: '🏁 Past Winners' },
];

const TAG_OPTIONS = [
  'All Tracks',
  'AI Agents',
  'LLMs',
  'Solidity',
  'Web3',
  'ClimateTech',
  'FinTech',
  'Next.js',
  'Python',
];

export const HackathonFilter: React.FC<HackathonFilterProps> = ({
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  selectedTag,
  onTagChange,
  sortBy,
  onSortChange,
  onlyBookmarked,
  onToggleOnlyBookmarked,
  totalCount,
}) => {
  return (
    <div className="space-y-4">
      
      {/* Top Filter Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        
        {/* Status Pill Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
          {STATUS_OPTIONS.map((opt) => {
            const isSelected = selectedStatus === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => onStatusChange(opt.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Right Sort & Bookmark Controls */}
        <div className="flex items-center gap-2 self-end lg:self-auto">
          
          {/* Bookmark filter toggle */}
          <button
            onClick={onToggleOnlyBookmarked}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-colors ${
              onlyBookmarked
                ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 fill-current" />
            <span>Saved</span>
          </button>

          {/* Sort Dropdown */}
          <div className="relative flex items-center">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-1.5 appearance-none pr-7 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="featured">✨ Featured & Trending</option>
              <option value="prize-high">💰 Highest Prize Pool</option>
              <option value="deadline">⏰ Closing Soon</option>
              <option value="participants">👥 Most Builders</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 pointer-events-none" />
          </div>

        </div>

      </div>

      {/* Secondary Search & Track Tag Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
        
        {/* Search Box */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by topic, tech, or title..."
            className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Track Tag Badges */}
        <div className="w-full sm:w-auto flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <span className="text-[11px] font-medium text-slate-500 mr-1 hidden md:inline">Track:</span>
          {TAG_OPTIONS.map((tag) => {
            const isSelected = selectedTag === tag || (selectedTag === '' && tag === 'All Tracks');
            return (
              <button
                key={tag}
                onClick={() => onTagChange(tag === 'All Tracks' ? '' : tag)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-slate-800 text-blue-400 border border-blue-500/30'
                    : 'bg-slate-900/60 text-slate-400 hover:text-slate-300 border border-slate-800/80'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

      </div>

      {/* Results summary count */}
      <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
        <span>Showing <strong className="text-slate-200">{totalCount}</strong> online hackathon{totalCount === 1 ? '' : 's'}</span>
      </div>

    </div>
  );
};
