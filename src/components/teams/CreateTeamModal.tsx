'use client';

import React, { useState } from 'react';
import { Hackathon } from '@/types';
import { useHackathon } from '@/context/HackathonContext';
import { X, Users, Sparkles, Plus, Trash2 } from 'lucide-react';

interface CreateTeamModalProps {
  hackathon?: Hackathon | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CreateTeamModal: React.FC<CreateTeamModalProps> = ({
  hackathon,
  isOpen,
  onClose,
}) => {
  const { createTeam, hackathons } = useHackathon();
  const [selectedHackathonId, setSelectedHackathonId] = useState(hackathon?.id || hackathons[0]?.id || '');
  const [teamName, setTeamName] = useState('');
  const [tagline, setTagline] = useState('');
  const [openRoles, setOpenRoles] = useState<string[]>(['Frontend Developer', 'AI / ML Engineer']);
  const [neededSkills, setNeededSkills] = useState<string[]>(['Next.js', 'Python', 'TailwindCSS']);
  const [newRoleInput, setNewRoleInput] = useState('');
  const [newSkillInput, setNewSkillInput] = useState('');

  if (!isOpen) return null;

  const handleAddRole = () => {
    if (newRoleInput.trim() && !openRoles.includes(newRoleInput.trim())) {
      setOpenRoles([...openRoles, newRoleInput.trim()]);
      setNewRoleInput('');
    }
  };

  const handleRemoveRole = (role: string) => {
    setOpenRoles(openRoles.filter((r) => r !== role));
  };

  const handleAddSkill = () => {
    if (newSkillInput.trim() && !neededSkills.includes(newSkillInput.trim())) {
      setNeededSkills([...neededSkills, newSkillInput.trim()]);
      setNewSkillInput('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setNeededSkills(neededSkills.filter((s) => s !== skill));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim()) return;

    createTeam(selectedHackathonId, {
      name: teamName.trim(),
      tagline: tagline.trim(),
      openRoles,
      neededSkills,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 z-10 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Form a Hackathon Squad</h3>
              <p className="text-xs text-slate-400">Assemble builders and recruit specialists</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Hackathon select */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Target Hackathon</label>
            <select
              value={selectedHackathonId}
              onChange={(e) => setSelectedHackathonId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              {hackathons.map((h) => (
                <option key={h.id} value={h.id}>{h.title}</option>
              ))}
            </select>
          </div>

          {/* Squad Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Squad Name *</label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="e.g., CyberPulse Innovators"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          {/* Tagline & Goal */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Motto / What you plan to build *</label>
            <textarea
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Briefly describe your project concept and what kind of teammates you want..."
              rows={2}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          {/* Open Roles */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Roles You Are Recruiting</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newRoleInput}
                onChange={(e) => setNewRoleInput(e.target.value)}
                placeholder="e.g. UI/UX Designer"
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddRole();
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAddRole}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
              >
                Add Role
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {openRoles.map((role) => (
                <span
                  key={role}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20 text-xs font-medium"
                >
                  {role}
                  <button type="button" onClick={() => handleRemoveRole(role)}>
                    <X className="w-3 h-3 text-slate-400 hover:text-white ml-0.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Needed Skills */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Desired Tech Stack / Skills</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                placeholder="e.g. PyTorch, Rust, Solana"
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
              >
                Add Skill
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {neededSkills.map((sk) => (
                <span
                  key={sk}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono"
                >
                  #{sk}
                  <button type="button" onClick={() => handleRemoveSkill(sk)}>
                    <X className="w-3 h-3 text-slate-400 hover:text-white ml-0.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-500/25"
            >
              Create Squad & Open Recruitment
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
