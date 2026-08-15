'use client';

import React, { useState } from 'react';
import { useHackathon } from '@/context/HackathonContext';
import { X, Plus, Trophy, Calendar, Sparkles, Layers, DollarSign, Trash2 } from 'lucide-react';
import { Track, Prize, RubricCriteria, TimelineMilestone } from '@/types';

interface CreateHackathonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateHackathonModal: React.FC<CreateHackathonModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addHackathon, currentUser } = useHackathon();
  const [currentStep, setCurrentStep] = useState(1);

  // Form Fields
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [bannerImage, setBannerImage] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80');
  const [logoImage, setLogoImage] = useState('https://images.unsplash.com/photo-1677442136019-21780efad99a?w=200&auto=format&fit=crop&q=80');
  const [mode, setMode] = useState<'online' | 'hybrid' | 'in-person'>('online');
  
  const [startDate, setStartDate] = useState('2026-09-01T00:00:00Z');
  const [endDate, setEndDate] = useState('2026-09-20T23:59:59Z');
  const [submissionDeadline, setSubmissionDeadline] = useState('2026-09-18T23:59:59Z');
  const [totalPrizePool, setTotalPrizePool] = useState(50000);
  const [currency, setCurrency] = useState('USD');
  const [tagsInput, setTagsInput] = useState('AI Agents, TypeScript, Next.js, Python');

  // Tracks
  const [tracks, setTracks] = useState<Track[]>([
    {
      id: 't-1',
      name: 'Developer Productivity & Tooling',
      description: 'Agents assisting software development, testing, and debugging workflows.',
      iconName: 'Code2',
      prizePool: 25000,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      id: 't-2',
      name: 'Enterprise Automation & Knowledge Graph',
      description: 'Multi-agent coordination for enterprise databases and document reasoning.',
      iconName: 'Sparkles',
      prizePool: 25000,
      color: 'from-emerald-500 to-teal-600'
    }
  ]);

  // Prizes
  const [prizes, setPrizes] = useState<Prize[]>([
    {
      id: 'p-1',
      title: 'Grand Champion — Best Overall',
      amount: 30000,
      currency: 'USD',
      type: 'grand',
      description: 'Overall most impactful and technically impressive system.'
    },
    {
      id: 'p-2',
      title: 'First Runner-Up',
      amount: 20000,
      currency: 'USD',
      type: 'runner_up',
      description: 'Second place overall project.'
    }
  ]);

  if (!isOpen) return null;

  const handleTitleChange = (val: string) => {
    setTitle(val);
    setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagsInput.split(',').map((t) => t.trim()).filter(Boolean);

    addHackathon({
      title: title.trim(),
      slug: slug || `hack-${Date.now()}`,
      tagline: tagline.trim(),
      description: description.trim(),
      bannerImage,
      logoImage,
      organizer: {
        id: currentUser.id,
        name: `${currentUser.name} Foundation`,
        logo: currentUser.avatar,
        verified: true,
      },
      mode,
      startDate,
      endDate,
      submissionDeadline,
      status: 'registration_open',
      totalPrizePool: Number(totalPrizePool),
      currency,
      tracks,
      prizes,
      timeline: [
        {
          id: 'm-1',
          title: 'Registrations Open',
          date: 'Sep 1, 2026',
          description: 'Sign up and start assembling your squad.',
          completed: true,
          active: true,
        },
        {
          id: 'm-2',
          title: 'Submission Deadline',
          date: 'Sep 18, 2026',
          description: 'Hard deadline for all code and video demos.',
          completed: false,
          active: false,
        }
      ],
      judges: [],
      rubric: [
        { id: 'r-1', name: 'Innovation & Novelty', description: 'Originality of solution', weight: 30, maxScore: 10 },
        { id: 'r-2', name: 'Technical Execution', description: 'Code architecture and stability', weight: 40, maxScore: 10 },
        { id: 'r-3', name: 'User Experience', description: 'Design polish and ease of use', weight: 30, maxScore: 10 },
      ],
      sponsors: [],
      faqs: [
        { question: 'Who is eligible to participate?', answer: 'Anyone worldwide! Registration is 100% free.' }
      ],
      rules: ['All code must be created during the hackathon period.'],
      requirements: ['Public GitHub repository with README and demo video.'],
      starterKits: [],
      featured: true,
      tags,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-950/70 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Host an Online Hackathon</h3>
              <p className="text-xs text-slate-400">Configure tracks, prize pools, and launch for global devs</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Hackathon Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. NextGen Autonomous Agents World Hackathon"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Tagline / Mission (1-2 sentences) *</label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="e.g. Build collaborative multi-agent swarms with real-world enterprise utility."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Full Description & Problem Statement</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed description of hackathon themes, challenge prompts, sponsor perks, and expectations..."
              rows={4}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Total Prize Pool ($ USD) *</label>
              <input
                type="number"
                value={totalPrizePool}
                onChange={(e) => setTotalPrizePool(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Tags (Comma-separated)</label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="AI, Web3, Python, Next.js"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Banner Image URL</label>
              <input
                type="url"
                value={bannerImage}
                onChange={(e) => setBannerImage(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Logo URL</label>
              <input
                type="url"
                value={logoImage}
                onChange={(e) => setLogoImage(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
              />
            </div>
          </div>

          {/* Action buttons */}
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
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-500/25 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Publish Online Hackathon
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
