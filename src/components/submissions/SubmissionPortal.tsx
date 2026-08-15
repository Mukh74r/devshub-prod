'use client';

import React, { useState } from 'react';
import { Hackathon, Submission } from '@/types';
import { useHackathon } from '@/context/HackathonContext';
import confetti from 'canvas-confetti';
import { 
  X, 
  Send, 
  Sparkles, 
  ExternalLink, 
  Video, 
  Layers, 
  Code2, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Trophy,
  AlertCircle
} from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';

interface SubmissionPortalProps {
  hackathon?: Hackathon | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (submission: Submission) => void;
}

export const SubmissionPortal: React.FC<SubmissionPortalProps> = ({
  hackathon,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { hackathons, currentUser, teams, submitProject } = useHackathon();
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedHackathonId, setSelectedHackathonId] = useState(hackathon?.id || hackathons[0]?.id || '');
  
  const activeHackathon = hackathons.find((h) => h.id === selectedHackathonId) || hackathons[0];
  const userTeams = teams.filter((t) => t.hackathonId === selectedHackathonId && t.members.some((m) => m.userId === currentUser.id));
  
  const [teamName, setTeamName] = useState(userTeams[0]?.name || `${currentUser.name}'s Solo Lab`);
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [selectedTrackId, setSelectedTrackId] = useState(activeHackathon?.tracks[0]?.id || '');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&auto=format&fit=crop&q=80');
  
  // Story details
  const [inspiration, setInspiration] = useState('');
  const [whatItDoes, setWhatItDoes] = useState('');
  const [howWeBuiltIt, setHowWeBuiltIt] = useState('');
  const [challenges, setChallenges] = useState('');
  const [accomplishments, setAccomplishments] = useState('');
  
  // Tech stack
  const [techStackInput, setTechStackInput] = useState('');
  const [techStack, setTechStack] = useState<string[]>(['Next.js', 'TypeScript', 'TailwindCSS', 'Python']);
  
  // Links
  const [githubUrl, setGithubUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  
  // Prize opt-ins
  const [optedInPrizes, setOptedInPrizes] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleAddTech = () => {
    if (techStackInput.trim() && !techStack.includes(techStackInput.trim())) {
      setTechStack([...techStack, techStackInput.trim()]);
      setTechStackInput('');
    }
  };

  const handleRemoveTech = (item: string) => {
    setTechStack(techStack.filter((t) => t !== item));
  };

  const handleTogglePrize = (prizeId: string) => {
    setOptedInPrizes((prev) =>
      prev.includes(prizeId) ? prev.filter((id) => id !== prizeId) : [...prev, prizeId]
    );
  };

  const validateStep1 = () => {
    if (!title.trim() || !tagline.trim()) {
      setErrorMsg('Please enter both project title and tagline.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const validateStep2 = () => {
    if (!whatItDoes.trim() || !howWeBuiltIt.trim()) {
      setErrorMsg('Please provide a brief description of what the project does and how you built it.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const validateStep3 = () => {
    if (!githubUrl.trim()) {
      setErrorMsg('GitHub repository URL is required for code verification.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubUrl.trim()) {
      setErrorMsg('GitHub repository URL is required.');
      return;
    }

    setIsSubmitting(true);

    const fullDescription = `### What it does\n${whatItDoes}\n\n### How we built it\n${howWeBuiltIt}\n\n### Challenges we ran into\n${challenges || 'N/A'}\n\n### Accomplishments we are proud of\n${accomplishments || 'N/A'}`;
    const trackObj = activeHackathon?.tracks.find((t) => t.id === selectedTrackId);

    const newSub = submitProject({
      hackathonId: selectedHackathonId,
      teamId: `team-${Date.now()}`,
      teamName: teamName || `${currentUser.name}'s Squad`,
      title: title.trim(),
      tagline: tagline.trim(),
      description: fullDescription,
      inspiration,
      whatItDoes,
      howWeBuiltIt,
      challenges,
      accomplishments,
      techStack,
      trackId: selectedTrackId,
      trackName: trackObj?.name || 'Open Track',
      optedInPrizes,
      coverImage,
      demoUrl: demoUrl.trim() || undefined,
      githubUrl: githubUrl.trim(),
      videoUrl: videoUrl.trim() || undefined,
      screenshots: [coverImage],
      status: 'submitted',
    });

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'],
      });
    } catch (err) {
      // Confetti fallback
    }

    setIsSubmitting(false);
    onSuccess(newSub);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header with Step Indicator */}
        <div className="p-6 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Project Submission Portal</h3>
              <p className="text-xs text-slate-400">Submit your code, demo, and story for judging</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar Steps */}
        <div className="px-6 py-3 bg-slate-950/30 border-b border-slate-800/80 flex items-center justify-between gap-2">
          {[
            { step: 1, label: 'Overview' },
            { step: 2, label: 'Product Story' },
            { step: 3, label: 'Demo & Code' },
            { step: 4, label: 'Prizes & Review' },
          ].map((s) => (
            <div
              key={s.step}
              className={`flex-1 flex items-center gap-2 text-xs font-semibold pb-1 border-b-2 transition-colors ${
                currentStep === s.step
                  ? 'border-blue-500 text-blue-400'
                  : currentStep > s.step
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-slate-500'
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                currentStep > s.step ? 'bg-emerald-500/20 text-emerald-400' : currentStep === s.step ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-500'
              }`}>
                {currentStep > s.step ? '✓' : s.step}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* STEP 1: IDENTITY */}
          {currentStep === 1 && (
            <div className="space-y-4">
              
              {/* Target Hackathon */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Hackathon</label>
                <select
                  value={selectedHackathonId}
                  onChange={(e) => {
                    setSelectedHackathonId(e.target.value);
                    const newH = hackathons.find((h) => h.id === e.target.value);
                    if (newH?.tracks[0]) setSelectedTrackId(newH.tracks[0].id);
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                >
                  {hackathons.map((h) => (
                    <option key={h.id} value={h.id}>{h.title}</option>
                  ))}
                </select>
              </div>

              {/* Team Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Squad / Creator Name *</label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="e.g. Neural Forge Core"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              {/* Project Title */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Project Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Sentinels: Autonomous Codebase Security Agent"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              {/* Tagline */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Short Elevator Pitch / Tagline (1 sentence) *</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. Autonomous AI swarm that scans GitHub repos, synthesizes tests, and patches CVE vulnerabilities."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              {/* Track Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Primary Competition Track *</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeHackathon.tracks.map((tr) => (
                    <div
                      key={tr.id}
                      onClick={() => setSelectedTrackId(tr.id)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        selectedTrackId === tr.id
                          ? 'bg-blue-600/15 border-blue-500 text-blue-300'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <p className="text-xs font-bold">{tr.name}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{tr.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cover Image URL */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Project Cover Image URL</label>
                <input
                  type="url"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

            </div>
          )}

          {/* STEP 2: STORY */}
          {currentStep === 2 && (
            <div className="space-y-4">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">What It Does *</label>
                <textarea
                  value={whatItDoes}
                  onChange={(e) => setWhatItDoes(e.target.value)}
                  placeholder="Explain the core functionality, key features, and user workflow..."
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">How We Built It & Architecture *</label>
                <textarea
                  value={howWeBuiltIt}
                  onChange={(e) => setHowWeBuiltIt(e.target.value)}
                  placeholder="Describe your tech stack, APIs, algorithms, model routing, or database architecture..."
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Challenges & Technical Hurdles</label>
                <textarea
                  value={challenges}
                  onChange={(e) => setChallenges(e.target.value)}
                  placeholder="What difficulties did you encounter and how did you overcome them?"
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Tech Stack Pills */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Tech Stack & Tools Used</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={techStackInput}
                    onChange={(e) => setTechStackInput(e.target.value)}
                    placeholder="e.g. LangChain, Groq, Pinecone"
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTech();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddTech}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
                  >
                    Add Tag
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {techStack.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20 text-xs font-mono"
                    >
                      {item}
                      <button type="button" onClick={() => handleRemoveTech(item)}>
                        <X className="w-3 h-3 text-slate-400 hover:text-white" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* STEP 3: LINKS & PROOF OF WORK */}
          {currentStep === 3 && (
            <div className="space-y-4">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                  <GithubIcon className="w-4 h-4 text-slate-400" />
                  GitHub Repository URL *
                </label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/your-team/awesome-project"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                  required
                />
                <p className="text-[11px] text-slate-500 mt-1">Repository must contain open source code or inspectable README.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                  <ExternalLink className="w-4 h-4 text-blue-400" />
                  Live Web Demo URL (Vercel / Netlify / Render)
                </label>
                <input
                  type="url"
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                  placeholder="https://your-hackathon-demo.vercel.app"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-rose-400" />
                  Demo Video Link (YouTube / Loom / Vimeo)
                </label>
                <input
                  type="url"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=... or https://loom.com/share/..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

            </div>
          )}

          {/* STEP 4: PRIZES & REVIEW */}
          {currentStep === 4 && (
            <div className="space-y-4">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Opt-in to Specific Bounties & Partner Prizes</label>
                <div className="space-y-2">
                  {activeHackathon.prizes.map((pz) => {
                    const isSelected = optedInPrizes.includes(pz.id);
                    return (
                      <div
                        key={pz.id}
                        onClick={() => handleTogglePrize(pz.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between gap-3 transition-all ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold text-white">{pz.title}</p>
                          <p className="text-[11px] text-slate-400">{pz.description}</p>
                        </div>
                        <span className="text-xs font-bold text-amber-400 shrink-0">
                          ${pz.amount.toLocaleString()} {pz.currency}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Summary recap */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Submission Summary</h4>
                <p className="text-xs text-slate-300"><strong className="text-white">Project:</strong> {title}</p>
                <p className="text-xs text-slate-300"><strong className="text-white">GitHub:</strong> {githubUrl}</p>
                <p className="text-xs text-slate-300"><strong className="text-white">Stack:</strong> {techStack.join(', ')}</p>
              </div>

            </div>
          )}

        </div>

        {/* Footer Navigation Buttons */}
        <div className="p-6 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => {
                setErrorMsg('');
                setCurrentStep(currentStep - 1);
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>
          ) : (
            <div />
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={() => {
                if (currentStep === 1 && !validateStep1()) return;
                if (currentStep === 2 && !validateStep2()) return;
                if (currentStep === 3 && !validateStep3()) return;
                setCurrentStep(currentStep + 1);
              }}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-500/20 flex items-center gap-1.5"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinalSubmit}
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-xl shadow-emerald-500/25 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Submit Project for Judging
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
