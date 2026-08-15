'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useHackathon } from '@/context/HackathonContext';
import { 
  Trophy, 
  Search, 
  Bell, 
  Plus, 
  Users, 
  Award, 
  LayoutDashboard, 
  Sparkles,
  ChevronDown,
  Check,
  Compass,
  Code2,
  ShieldAlert,
  HelpCircle
} from 'lucide-react';
import NotificationDrawer from './NotificationDrawer';

interface NavbarProps {
  onOpenCreateHackathon?: () => void;
  onOpenSupport?: () => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  activeView?: string;
  setActiveView?: (view: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCreateHackathon,
  onOpenSupport,
  searchQuery = '',
  onSearchChange,
  activeView = 'explore',
  setActiveView
}) => {
  const { currentUser, users, setCurrentUserById, notifications } = useHackathon();
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isNotifDrawerOpen, setIsNotifDrawerOpen] = useState(false);

  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setActiveView?.('explore')}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-sky-400 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-lg text-white tracking-tight">Devs<span className="text-blue-400">Hub</span></span>
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">PROD</span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium">Global Hackathon Platform</p>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              <button
                onClick={() => setActiveView?.('explore')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  activeView === 'explore' 
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/20' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Compass className="w-4 h-4" />
                Explore
              </button>

              <button
                onClick={() => setActiveView?.('teams')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  activeView === 'teams' 
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/20' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Users className="w-4 h-4" />
                Matchmaking
              </button>

              <button
                onClick={() => setActiveView?.('leaderboard')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  activeView === 'leaderboard' 
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/20' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Award className="w-4 h-4" />
                Leaderboard
              </button>

              <button
                onClick={() => setActiveView?.('organizer')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  activeView === 'organizer' 
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/20' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Organizer Hub
              </button>

              <button
                onClick={() => setActiveView?.('judging')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  activeView === 'judging' 
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/20' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Code2 className="w-4 h-4" />
                Judging Portal
              </button>
            </nav>
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-3">
            
            {/* Search Input */}
            {onSearchChange && (
              <div className="relative hidden lg:block w-52">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search hackathons..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>
            )}

            {/* Host Hackathon Button */}
            <button
              onClick={onOpenCreateHackathon}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all hover:scale-102"
            >
              <Plus className="w-4 h-4" />
              Host Hackathon
            </button>

            {/* Support / Help Button */}
            {onOpenSupport && (
              <button
                onClick={onOpenSupport}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors"
                title="Open Source Support & Help Hub"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            )}

            {/* Notification Bell */}
            <button
              onClick={() => setIsNotifDrawerOpen(true)}
              className="relative p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-500 ring-2 ring-slate-950 animate-pulse" />
              )}
            </button>

            {/* Role & Persona Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-slate-700"
                />
                <div className="hidden sm:block text-left text-xs">
                  <p className="font-semibold text-slate-200 leading-tight">{currentUser.name}</p>
                  <p className="text-[10px] text-blue-400 capitalize font-medium">{currentUser.role}</p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1" />
              </button>

              {/* Role Dropdown */}
              {isRoleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 border-b border-slate-800 mb-1">
                    <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Switch Persona & Role</p>
                    <p className="text-xs text-slate-500">Test organizer, judge, or hacker view instantly</p>
                  </div>
                  <div className="space-y-1">
                    {users.map((user) => {
                      const isSelected = user.id === currentUser.id;
                      return (
                        <button
                          key={user.id}
                          onClick={() => {
                            setCurrentUserById(user.id);
                            setIsRoleDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors ${
                            isSelected ? 'bg-blue-600/15 border border-blue-500/30' : 'hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-md object-cover" />
                            <div>
                              <p className={`text-xs font-semibold ${isSelected ? 'text-blue-300' : 'text-slate-200'}`}>
                                {user.name}
                              </p>
                              <p className="text-[10px] text-slate-400 capitalize font-medium">{user.role}</p>
                            </div>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-blue-400" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* Slide-out Notifications Drawer */}
      <NotificationDrawer 
        isOpen={isNotifDrawerOpen} 
        onClose={() => setIsNotifDrawerOpen(false)} 
      />
    </>
  );
};
