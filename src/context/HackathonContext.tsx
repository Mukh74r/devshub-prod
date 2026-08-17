'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  Hackathon, 
  User, 
  Team, 
  Submission, 
  Announcement, 
  NotificationItem, 
  JudgeScore
} from '@/types';
import { 
  INITIAL_USERS, 
  INITIAL_HACKATHONS, 
  INITIAL_TEAMS, 
  INITIAL_SUBMISSIONS, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_NOTIFICATIONS 
} from '@/lib/data';

interface HackathonContextType {
  currentUser: User;
  users: User[];
  setCurrentUserById: (userId: string) => void;
  hackathons: Hackathon[];
  getHackathonBySlug: (slug: string) => Hackathon | undefined;
  getHackathonById: (id: string) => Hackathon | undefined;
  addHackathon: (hackathon: Omit<Hackathon, 'id' | 'participantsCount' | 'teamsCount' | 'submissionsCount'>) => Hackathon;
  updateHackathon: (id: string, updates: Partial<Hackathon>) => void;
  
  teams: Team[];
  getTeamsForHackathon: (hackathonId: string) => Team[];
  createTeam: (hackathonId: string, teamData: { name: string; tagline: string; openRoles: string[]; neededSkills: string[] }) => Team;
  joinTeam: (teamId: string, roleName: string) => void;
  
  submissions: Submission[];
  getSubmissionsForHackathon: (hackathonId: string) => Submission[];
  getSubmissionById: (id: string) => Submission | undefined;
  submitProject: (submissionData: Omit<Submission, 'id' | 'upvotes' | 'submittedAt' | 'hasUpvoted' | 'judgeScores'>) => Submission;
  updateSubmission: (id: string, updates: Partial<Submission>) => void;
  toggleUpvote: (submissionId: string) => void;
  submitJudgeScore: (submissionId: string, scoreData: { criteriaScores: { criteriaId: string; score: number }[]; comments: string }) => void;
  
  announcements: Announcement[];
  getAnnouncementsForHackathon: (hackathonId: string) => Announcement[];
  addAnnouncement: (hackathonId: string, title: string, content: string, category: Announcement['category'], isPinned?: boolean) => void;
  
  registeredHackathons: string[];
  registerForHackathon: (hackathonId: string) => void;
  isRegistered: (hackathonId: string) => boolean;
  
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (title: string, message: string, type: NotificationItem['type'], link?: string) => void;
  
  bookmarkedHackathons: string[];
  toggleBookmark: (hackathonId: string) => void;
  isBookmarked: (hackathonId: string) => boolean;
}

const HackathonContext = createContext<HackathonContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USERS: 'devshub_users_v1',
  CURRENT_USER_ID: 'devshub_current_user_id_v1',
  HACKATHONS: 'devshub_hackathons_v1',
  TEAMS: 'devshub_teams_v1',
  SUBMISSIONS: 'devshub_submissions_v1',
  ANNOUNCEMENTS: 'devshub_announcements_v1',
  NOTIFICATIONS: 'devshub_notifications_v1',
  REGISTERED: 'devshub_registered_v1',
  BOOKMARKS: 'devshub_bookmarks_v1',
};

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export const HackathonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [users] = useState<User[]>(INITIAL_USERS);
  const [currentUserId, setCurrentUserId] = useState<string>('user-1');
  const [hackathons, setHackathons] = useState<Hackathon[]>(INITIAL_HACKATHONS);
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [submissions, setSubmissions] = useState<Submission[]>(INITIAL_SUBMISSIONS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [registeredHackathons, setRegisteredHackathons] = useState<string[]>(['hack-agentic-ai-2026']);
  const [bookmarkedHackathons, setBookmarkedHackathons] = useState<string[]>(['hack-agentic-ai-2026', 'hack-web3-sovereign-2026']);

  // Load state from localStorage asynchronously to prevent cascading renders
  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      if (!active) return;
      try {
        const storedUserId = localStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID);
        if (storedUserId) setCurrentUserId(storedUserId);

        const storedHackathons = localStorage.getItem(STORAGE_KEYS.HACKATHONS);
        if (storedHackathons) setHackathons(JSON.parse(storedHackathons));

        const storedTeams = localStorage.getItem(STORAGE_KEYS.TEAMS);
        if (storedTeams) setTeams(JSON.parse(storedTeams));

        const storedSubmissions = localStorage.getItem(STORAGE_KEYS.SUBMISSIONS);
        if (storedSubmissions) setSubmissions(JSON.parse(storedSubmissions));

        const storedAnnouncements = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
        if (storedAnnouncements) setAnnouncements(JSON.parse(storedAnnouncements));

        const storedNotifications = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
        if (storedNotifications) setNotifications(JSON.parse(storedNotifications));

        const storedRegistered = localStorage.getItem(STORAGE_KEYS.REGISTERED);
        if (storedRegistered) setRegisteredHackathons(JSON.parse(storedRegistered));

        const storedBookmarks = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
        if (storedBookmarks) setBookmarkedHackathons(JSON.parse(storedBookmarks));
      } catch (e) {
        console.warn('Could not hydrate storage state', e);
      } finally {
        setIsHydrated(true);
      }
    }, 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  // Sync to localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, currentUserId);
      localStorage.setItem(STORAGE_KEYS.HACKATHONS, JSON.stringify(hackathons));
      localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));
      localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(submissions));
      localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
      localStorage.setItem(STORAGE_KEYS.REGISTERED, JSON.stringify(registeredHackathons));
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarkedHackathons));
    } catch (e) {
      console.warn('Could not persist state', e);
    }
  }, [
    isHydrated,
    currentUserId,
    hackathons,
    teams,
    submissions,
    announcements,
    notifications,
    registeredHackathons,
    bookmarkedHackathons
  ]);

  const currentUser = users.find((u) => u.id === currentUserId) || users[0];

  const addNotification = useCallback((
    title: string,
    message: string,
    type: NotificationItem['type'],
    link?: string
  ) => {
    const newNotif: NotificationItem = {
      id: generateId('notif'),
      title,
      message,
      timestamp: 'Just now',
      read: false,
      type,
      link,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const setCurrentUserById = useCallback((userId: string) => {
    const target = users.find((u) => u.id === userId);
    if (target) {
      setCurrentUserId(userId);
      addNotification('Role Switched', `Switched active profile to ${target.name} (${target.role.toUpperCase()})`, 'general');
    }
  }, [addNotification, users]);

  const getHackathonBySlug = (slug: string) => {
    return hackathons.find((h) => h.slug === slug || h.id === slug);
  };

  const getHackathonById = (id: string) => {
    return hackathons.find((h) => h.id === id);
  };

  const addHackathon = useCallback((data: Omit<Hackathon, 'id' | 'participantsCount' | 'teamsCount' | 'submissionsCount'>): Hackathon => {
    const id = generateId('hack');
    const newHackathon: Hackathon = {
      ...data,
      id,
      participantsCount: 1,
      teamsCount: 0,
      submissionsCount: 0,
    };
    setHackathons((prev) => [newHackathon, ...prev]);
    addNotification('Hackathon Published', `"${newHackathon.title}" is now live and accepting registrations!`, 'announcement');
    return newHackathon;
  }, [addNotification]);

  const updateHackathon = useCallback((id: string, updates: Partial<Hackathon>) => {
    setHackathons((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...updates } : h))
    );
  }, []);

  const getTeamsForHackathon = useCallback((hackathonId: string) => {
    return teams.filter((t) => t.hackathonId === hackathonId);
  }, [teams]);

  const createTeam = useCallback((
    hackathonId: string,
    teamData: { name: string; tagline: string; openRoles: string[]; neededSkills: string[] }
  ): Team => {
    const newTeam: Team = {
      id: generateId('team'),
      hackathonId,
      name: teamData.name,
      tagline: teamData.tagline,
      leaderId: currentUser.id,
      members: [
        {
          userId: currentUser.id,
          name: currentUser.name,
          avatar: currentUser.avatar,
          role: 'Team Lead',
          isLeader: true,
        },
      ],
      openRoles: teamData.openRoles,
      neededSkills: teamData.neededSkills,
      isLookingForMembers: teamData.openRoles.length > 0,
      createdAt: new Date().toISOString(),
    };

    setTeams((prev) => [newTeam, ...prev]);
    setHackathons((prev) =>
      prev.map((h) =>
        h.id === hackathonId ? { ...h, teamsCount: h.teamsCount + 1 } : h
      )
    );
    addNotification('Team Created', `Team "${newTeam.name}" was formed successfully.`, 'team');
    return newTeam;
  }, [addNotification, currentUser.avatar, currentUser.id, currentUser.name]);

  const joinTeam = useCallback((teamId: string, roleName: string) => {
    setTeams((prev) =>
      prev.map((team) => {
        if (team.id === teamId) {
          const alreadyMember = team.members.some((m) => m.userId === currentUser.id);
          if (alreadyMember) return team;

          const updatedMembers = [
            ...team.members,
            {
              userId: currentUser.id,
              name: currentUser.name,
              avatar: currentUser.avatar,
              role: roleName,
            },
          ];
          const remainingRoles = team.openRoles.filter((r) => r !== roleName);
          return {
            ...team,
            members: updatedMembers,
            openRoles: remainingRoles,
            isLookingForMembers: remainingRoles.length > 0,
          };
        }
        return team;
      })
    );
    addNotification('Joined Team', `You have successfully joined the team!`, 'team');
  }, [addNotification, currentUser.avatar, currentUser.id, currentUser.name]);

  const getSubmissionsForHackathon = useCallback((hackathonId: string) => {
    return submissions.filter((s) => s.hackathonId === hackathonId);
  }, [submissions]);

  const getSubmissionById = useCallback((id: string) => {
    return submissions.find((s) => s.id === id);
  }, [submissions]);

  const submitProject = useCallback((
    submissionData: Omit<Submission, 'id' | 'upvotes' | 'submittedAt' | 'hasUpvoted' | 'judgeScores'>
  ): Submission => {
    const id = generateId('sub');
    const newSubmission: Submission = {
      ...submissionData,
      id,
      upvotes: 1,
      hasUpvoted: true,
      submittedAt: new Date().toISOString(),
      judgeScores: [],
      calculatedScore: 0,
    };

    setSubmissions((prev) => {
      const existingIdx = prev.findIndex((s) => s.id === submissionData.teamId || (s.hackathonId === submissionData.hackathonId && s.teamId === submissionData.teamId));
      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx] = { ...copy[existingIdx], ...newSubmission, id: copy[existingIdx].id };
        return copy;
      }
      return [newSubmission, ...prev];
    });

    setHackathons((prev) =>
      prev.map((h) =>
        h.id === submissionData.hackathonId
          ? { ...h, submissionsCount: h.submissionsCount + 1 }
          : h
      )
    );

    addNotification(
      'Project Submitted! 🚀',
      `"${newSubmission.title}" has been submitted to the hackathon. Good luck!`,
      'submission'
    );
    return newSubmission;
  }, [addNotification]);

  const updateSubmission = useCallback((id: string, updates: Partial<Submission>) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  }, []);

  const toggleUpvote = useCallback((submissionId: string) => {
    setSubmissions((prev) =>
      prev.map((s) => {
        if (s.id === submissionId) {
          const isUpvoted = s.hasUpvoted;
          return {
            ...s,
            upvotes: isUpvoted ? s.upvotes - 1 : s.upvotes + 1,
            hasUpvoted: !isUpvoted,
          };
        }
        return s;
      })
    );
  }, []);

  const submitJudgeScore = useCallback((
    submissionId: string,
    scoreData: { criteriaScores: { criteriaId: string; score: number }[]; comments: string }
  ) => {
    const targetSubmission = submissions.find((s) => s.id === submissionId);
    if (!targetSubmission) return;

    const targetHackathon = hackathons.find((h) => h.id === targetSubmission.hackathonId);
    const rubric = targetHackathon?.rubric || [];

    const newJudgeScore: JudgeScore = {
      judgeId: currentUser.id,
      judgeName: currentUser.name,
      criteriaScores: scoreData.criteriaScores,
      comments: scoreData.comments,
      submittedAt: new Date().toISOString(),
    };

    setSubmissions((prev) =>
      prev.map((s) => {
        if (s.id === submissionId) {
          const existingScores = s.judgeScores || [];
          const filtered = existingScores.filter((js) => js.judgeId !== currentUser.id);
          const allScores = [...filtered, newJudgeScore];

          // Calculate weighted average score
          let totalWeight = 0;
          let weightedSum = 0;

          if (rubric.length > 0) {
            allScores.forEach((judge) => {
              judge.criteriaScores.forEach((cs) => {
                const crit = rubric.find((r) => r.id === cs.criteriaId);
                const weight = crit ? crit.weight : 20;
                weightedSum += cs.score * weight;
                totalWeight += weight;
              });
            });
          }

          const avgScore = totalWeight > 0 ? Number((weightedSum / totalWeight).toFixed(1)) : 8.5;

          return {
            ...s,
            judgeScores: allScores,
            calculatedScore: avgScore,
            status: 'under_review',
          };
        }
        return s;
      })
    );

    addNotification(
      'Score Recorded',
      `Your evaluation for "${targetSubmission.title}" has been saved.`,
      'judging'
    );
  }, [addNotification, currentUser.id, currentUser.name, hackathons, submissions]);

  const getAnnouncementsForHackathon = useCallback((hackathonId: string) => {
    return announcements.filter((a) => a.hackathonId === hackathonId);
  }, [announcements]);

  const addAnnouncement = useCallback((
    hackathonId: string,
    title: string,
    content: string,
    category: Announcement['category'],
    isPinned: boolean = false
  ) => {
    const newAnn: Announcement = {
      id: generateId('ann'),
      hackathonId,
      title,
      content,
      publishedAt: new Date().toISOString(),
      authorName: `${currentUser.name} (Organizer)`,
      authorAvatar: currentUser.avatar,
      isPinned,
      category,
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
    addNotification('New Announcement Broadcasted', title, 'announcement');
  }, [addNotification, currentUser.avatar, currentUser.name]);

  const registerForHackathon = useCallback((hackathonId: string) => {
    setRegisteredHackathons((prev) => {
      if (prev.includes(hackathonId)) return prev;
      return [...prev, hackathonId];
    });
    setHackathons((prev) =>
      prev.map((h) =>
        h.id === hackathonId ? { ...h, participantsCount: h.participantsCount + 1 } : h
      )
    );
    addNotification(
      'Registration Confirmed! 🎉',
      'You are registered for this hackathon. Check out the starter kits and find your squad!',
      'general'
    );
  }, [addNotification]);
  const isRegistered = useCallback((hackathonId: string) => registeredHackathons.includes(hackathonId), [registeredHackathons]);

  const toggleBookmark = useCallback((hackathonId: string) => {
    setBookmarkedHackathons((prev) =>
      prev.includes(hackathonId)
        ? prev.filter((id) => id !== hackathonId)
        : [...prev, hackathonId]
    );
  }, []);

  const isBookmarked = useCallback((hackathonId: string) => bookmarkedHackathons.includes(hackathonId), [bookmarkedHackathons]);

  return (
    <HackathonContext.Provider
      value={{
        currentUser,
        users,
        setCurrentUserById,
        hackathons,
        getHackathonBySlug,
        getHackathonById,
        addHackathon,
        updateHackathon,
        teams,
        getTeamsForHackathon,
        createTeam,
        joinTeam,
        submissions,
        getSubmissionsForHackathon,
        getSubmissionById,
        submitProject,
        updateSubmission,
        toggleUpvote,
        submitJudgeScore,
        announcements,
        getAnnouncementsForHackathon,
        addAnnouncement,
        registeredHackathons,
        registerForHackathon,
        isRegistered,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        addNotification,
        bookmarkedHackathons,
        toggleBookmark,
        isBookmarked,
      }}
    >
      {children}
    </HackathonContext.Provider>
  );
};

export const useHackathon = () => {
  const context = useContext(HackathonContext);
  if (!context) {
    throw new Error('useHackathon must be used within a HackathonProvider');
  }
  return context;
};
