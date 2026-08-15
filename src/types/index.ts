export type HackathonStatus = 'upcoming' | 'registration_open' | 'active' | 'judging' | 'ended';

export type UserRole = 'participant' | 'organizer' | 'judge';

export interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
  role: UserRole;
  headline: string;
  skills: string[];
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  location: string;
  hackathonsCount: number;
  winsCount: number;
}

export interface Prize {
  id: string;
  title: string;
  amount: number;
  currency: string;
  type: 'grand' | 'runner_up' | 'track' | 'special' | 'community';
  description: string;
  sponsor?: string;
  sponsorLogo?: string;
  winnerTeamId?: string;
}

export interface Track {
  id: string;
  name: string;
  description: string;
  iconName: string;
  prizePool: number;
  color: string;
}

export interface TimelineMilestone {
  id: string;
  title: string;
  date: string;
  time?: string;
  description: string;
  completed: boolean;
  active: boolean;
}

export interface Judge {
  id: string;
  name: string;
  avatar: string;
  title: string;
  company: string;
  bio: string;
  socialLink?: string;
}

export interface Sponsor {
  name: string;
  logo: string;
  tier: 'Platinum' | 'Gold' | 'Silver' | 'Community';
  url: string;
}

export interface FAQ {
  question: string;
  answer: string;
  category?: string;
}

export interface Announcement {
  id: string;
  hackathonId: string;
  title: string;
  content: string;
  publishedAt: string;
  authorName: string;
  authorAvatar: string;
  isPinned?: boolean;
  category: 'general' | 'deadline' | 'workshop' | 'winner';
}

export interface TeamMember {
  userId: string;
  name: string;
  avatar: string;
  role: string;
  isLeader?: boolean;
}

export interface Team {
  id: string;
  hackathonId: string;
  name: string;
  tagline: string;
  leaderId: string;
  members: TeamMember[];
  openRoles: string[];
  neededSkills: string[];
  isLookingForMembers: boolean;
  submissionId?: string;
  createdAt: string;
}

export interface RubricCriteria {
  id: string;
  name: string;
  description: string;
  weight: number; // 0 to 100%
  maxScore: number; // usually 10
}

export interface JudgeScore {
  judgeId: string;
  judgeName: string;
  criteriaScores: {
    criteriaId: string;
    score: number; // 0 to maxScore
  }[];
  comments: string;
  submittedAt: string;
}

export interface Submission {
  id: string;
  hackathonId: string;
  teamId: string;
  teamName: string;
  title: string;
  tagline: string;
  description: string;
  inspiration?: string;
  whatItDoes?: string;
  howWeBuiltIt?: string;
  challenges?: string;
  accomplishments?: string;
  whatWeLearned?: string;
  whatsNext?: string;
  techStack: string[];
  trackId: string;
  trackName: string;
  optedInPrizes: string[];
  logoUrl?: string;
  coverImage?: string;
  demoUrl?: string;
  githubUrl: string;
  videoUrl?: string;
  screenshots: string[];
  upvotes: number;
  hasUpvoted?: boolean;
  submittedAt: string;
  status: 'draft' | 'submitted' | 'under_review' | 'winner' | 'finalist';
  judgeScores?: JudgeScore[];
  calculatedScore?: number;
  rank?: number;
}

export interface Hackathon {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  bannerImage: string;
  logoImage: string;
  organizer: {
    id: string;
    name: string;
    logo: string;
    verified: boolean;
  };
  mode: 'online' | 'hybrid' | 'in-person';
  location?: string;
  startDate: string;
  endDate: string;
  submissionDeadline: string;
  status: HackathonStatus;
  totalPrizePool: number;
  currency: string;
  tracks: Track[];
  prizes: Prize[];
  timeline: TimelineMilestone[];
  judges: Judge[];
  rubric: RubricCriteria[];
  sponsors: Sponsor[];
  faqs: FAQ[];
  rules: string[];
  requirements: string[];
  starterKits: {
    title: string;
    url: string;
    description: string;
    tags: string[];
  }[];
  participantsCount: number;
  teamsCount: number;
  submissionsCount: number;
  featured?: boolean;
  tags: string[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  link?: string;
  type: 'team' | 'submission' | 'announcement' | 'judging' | 'general';
}
