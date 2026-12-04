import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ALL_TOPICS, CURRICULUM_DAYS, WEEKS_META } from '../data/curriculum';
import { REAL_WORLD_PROJECTS } from '../data/projects/projectsData';
import { PRACTICAL_EXERCISES } from '../data/exercises/exercisesData';
import { loadFromStorage, removeFromStorage, saveToStorage } from '../utils/storage';

const AppContext = createContext(null);

const TODAY_ISO = new Date().toISOString().slice(0, 10);

const DEFAULT_SETTINGS = {
  learningMode: 'Beginner', // 'Beginner' | 'Intermediate' | 'Advanced'
  theme: 'dark', // 'dark' | 'light'
  editorFontSize: 14,
  autoRun: true,
};

const DEFAULT_PLAYGROUND = {
  projectId: null,
  title: 'Day 1 Sandbox',
  mode: 'js',
  html: `<h1>CodeMaster Academy</h1>\n<p id="status">Edit JS, HTML, or CSS and click Run.</p>`,
  css: `body {\n  font-family: Inter, sans-serif;\n  padding: 20px;\n  background: #0b1020;\n  color: #f8fafc;\n}\nh1 { color: #8b5cf6; }`,
  js: `const day = 1;\nconst topic = "JavaScript Fundamentals";\nconsole.log(\`Day \${day}: \${topic}\`);`,
};

function computeStreakDays(dates = []) {
  if (!dates.length) return 0;
  const set = new Set(dates);
  let streak = 0;
  const cursor = new Date();
  while (true) {
    const iso = cursor.toISOString().slice(0, 10);
    if (set.has(iso)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else if (streak === 0) {
      // Allow yesterday if learner hasn't completed an item today yet
      cursor.setDate(cursor.getDate() - 1);
      const yIso = cursor.toISOString().slice(0, 10);
      if (set.has(yIso)) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    } else {
      break;
    }
  }
  return streak;
}

export function AppProvider({ children }) {
  const [settings, setSettings] = useState(() => loadFromStorage('settings_v2', DEFAULT_SETTINGS));
  const [currentDay, setCurrentDay] = useState(() => loadFromStorage('current_day_v2', 1));
  const [lastVisitedTopic, setLastVisitedTopic] = useState(() =>
    loadFromStorage('last_topic_v2', { dayNumber: 1, topicId: 'd1-what-is-js', title: 'What is JavaScript?' })
  );
  const [topicProgress, setTopicProgress] = useState(() => loadFromStorage('topic_progress_v2', {}));
  const [completedExercises, setCompletedExercises] = useState(() =>
    loadFromStorage('completed_exercises_v2', [])
  );
  const [solvedChallenges, setSolvedChallenges] = useState(() =>
    loadFromStorage('solved_challenges_v2', [])
  );
  const [quizResults, setQuizResults] = useState(() => loadFromStorage('quiz_results_v2', {}));
  const [projectMilestones, setProjectMilestones] = useState(() =>
    loadFromStorage('project_milestones_v2', {})
  );
  const [completedProjects, setCompletedProjects] = useState(() =>
    loadFromStorage('completed_projects_v2', [])
  );
  const [bookmarks, setBookmarks] = useState(() => loadFromStorage('bookmarks_v2', []));
  const [notes, setNotes] = useState(() => loadFromStorage('notes_v2', {}));
  const [savedProjects, setSavedProjects] = useState(() => loadFromStorage('saved_snippets_v2', []));
  const [playgroundDraft, setPlaygroundDraft] = useState(() =>
    loadFromStorage('playground_draft_v2', DEFAULT_PLAYGROUND)
  );
  const [activityDates, setActivityDates] = useState(() =>
    loadFromStorage('activity_dates_v2', [TODAY_ISO])
  );
  const [recentActivity, setRecentActivity] = useState(() =>
    loadFromStorage('recent_activity_v2', [])
  );
  const [interviewReviewed, setInterviewReviewed] = useState(() =>
    loadFromStorage('interview_reviewed_v2', [])
  );
  const [toasts, setToasts] = useState([]);

  useEffect(() => saveToStorage('settings_v2', settings), [settings]);
  useEffect(() => {
    const activeTheme = settings.theme || 'dark';
    document.documentElement.setAttribute('data-theme', activeTheme);
    document.documentElement.classList.toggle('dark', activeTheme === 'dark');
    document.documentElement.classList.toggle('light', activeTheme === 'light');
  }, [settings.theme]);
  useEffect(() => saveToStorage('current_day_v2', currentDay), [currentDay]);
  useEffect(() => saveToStorage('last_topic_v2', lastVisitedTopic), [lastVisitedTopic]);
  useEffect(() => saveToStorage('topic_progress_v2', topicProgress), [topicProgress]);
  useEffect(() => saveToStorage('completed_exercises_v2', completedExercises), [completedExercises]);
  useEffect(() => saveToStorage('solved_challenges_v2', solvedChallenges), [solvedChallenges]);
  useEffect(() => saveToStorage('quiz_results_v2', quizResults), [quizResults]);
  useEffect(() => saveToStorage('project_milestones_v2', projectMilestones), [projectMilestones]);
  useEffect(() => saveToStorage('completed_projects_v2', completedProjects), [completedProjects]);
  useEffect(() => saveToStorage('bookmarks_v2', bookmarks), [bookmarks]);
  useEffect(() => saveToStorage('notes_v2', notes), [notes]);
  useEffect(() => saveToStorage('saved_snippets_v2', savedProjects), [savedProjects]);
  useEffect(() => saveToStorage('playground_draft_v2', playgroundDraft), [playgroundDraft]);
  useEffect(() => saveToStorage('activity_dates_v2', activityDates), [activityDates]);
  useEffect(() => saveToStorage('recent_activity_v2', recentActivity), [recentActivity]);
  useEffect(() => saveToStorage('interview_reviewed_v2', interviewReviewed), [interviewReviewed]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback((title, message = '', type = 'success') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const recordDailyActivity = useCallback((type, label) => {
    const today = new Date().toISOString().slice(0, 10);
    setActivityDates((prev) => (prev.includes(today) ? prev : [...prev, today]));
    setRecentActivity((prev) => [
      { id: `act_${Date.now()}`, type, label, date: today, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ...prev.slice(0, 24),
    ]);
  }, []);

  const setLearningMode = useCallback(
    (mode) => {
      setSettings((prev) => ({ ...prev, learningMode: mode }));
      notify('Learning Mode Updated', `Switched to ${mode} Mode (progress preserved).`, 'info');
    },
    [notify]
  );

  const toggleTheme = useCallback(() => {
    setSettings((prev) => {
      const next = (prev.theme || 'dark') === 'dark' ? 'light' : 'dark';
      return { ...prev, theme: next };
    });
  }, []);

  const updateSettings = useCallback(
    (updates) => {
      setSettings((prev) => ({ ...prev, ...updates }));
      notify('Settings Saved', 'Preferences saved locally in this browser.');
    },
    [notify]
  );

  const markTopicVisited = useCallback((dayNumber, topic) => {
    setCurrentDay(Number(dayNumber));
    if (topic) {
      setLastVisitedTopic({ dayNumber: Number(dayNumber), topicId: topic.id, title: topic.title });
    }
  }, []);

  const updateTopicStep = useCallback(
    (topicId, topicTitle, field, value = true) => {
      setTopicProgress((prev) => {
        const current = prev[topicId] || {
          theoryStatus: false,
          exerciseStatus: false,
          realWorldStatus: false,
          quizScore: null,
          completedAt: null,
        };
        const updated = { ...current, [field]: value };
        const isFullyDone = updated.theoryStatus && (updated.quizScore === null || updated.quizScore >= 100);
        if (isFullyDone && !updated.completedAt) {
          updated.completedAt = new Date().toISOString();
        }
        return { ...prev, [topicId]: updated };
      });
      if (value) {
        recordDailyActivity('topic', `Progressed "${topicTitle}" (${field.replace('Status', '')})`);
      }
    },
    [recordDailyActivity]
  );

  const toggleTopicComplete = useCallback(
    (topicId, topicTitle) => {
      setTopicProgress((prev) => {
        const cur = prev[topicId] || {};
        const alreadyDone = Boolean(cur.theoryStatus && cur.completedAt);
        if (alreadyDone) {
          const next = { ...prev };
          delete next[topicId];
          return next;
        }
        recordDailyActivity('topic', `Completed topic "${topicTitle}"`);
        notify('Topic Completed', `"${topicTitle}" marked complete.`);
        return {
          ...prev,
          [topicId]: {
            theoryStatus: true,
            exerciseStatus: true,
            realWorldStatus: true,
            quizScore: cur.quizScore ?? 100,
            completedAt: new Date().toISOString(),
          },
        };
      });
    },
    [notify, recordDailyActivity]
  );

  const markExerciseComplete = useCallback(
    (exerciseId, title) => {
      setCompletedExercises((prev) => {
        if (prev.includes(exerciseId)) return prev;
        recordDailyActivity('exercise', `Solved exercise "${title}"`);
        notify('Exercise Passed!', `All test cases passed for "${title}".`);
        return [...prev, exerciseId];
      });
    },
    [notify, recordDailyActivity]
  );

  const markChallengeSolved = useCallback(
    (challengeId, title, points) => {
      setSolvedChallenges((prev) => {
        if (prev.includes(challengeId)) return prev;
        recordDailyActivity('challenge', `Solved challenge "${title}" (+${points} XP)`);
        notify('Challenge Passed!', `"${title}" solved (+${points} XP).`);
        return [...prev, challengeId];
      });
    },
    [notify, recordDailyActivity]
  );

  const saveQuizResult = useCallback(
    (quizId, title, scorePct, totalQuestions) => {
      setQuizResults((prev) => ({
        ...prev,
        [quizId]: { score: scorePct, total: totalQuestions, completedAt: new Date().toISOString() },
      }));
      recordDailyActivity('quiz', `Scored ${scorePct}% on "${title}"`);
      notify('Quiz Graded', `You scored ${scorePct}% on ${title}.`);
    },
    [notify, recordDailyActivity]
  );

  const toggleProjectMilestone = useCallback(
    (projectId, milestoneText) => {
      setProjectMilestones((prev) => {
        const current = prev[projectId] || [];
        const exists = current.includes(milestoneText);
        const nextList = exists
          ? current.filter((m) => m !== milestoneText)
          : [...current, milestoneText];
        if (!exists) {
          recordDailyActivity('project', `Completed milestone: ${milestoneText}`);
        }
        return { ...prev, [projectId]: nextList };
      });
    },
    [recordDailyActivity]
  );

  const toggleProjectComplete = useCallback(
    (projectId, projectTitle) => {
      setCompletedProjects((prev) => {
        const exists = prev.includes(projectId);
        const next = exists ? prev.filter((id) => id !== projectId) : [...prev, projectId];
        if (!exists) {
          recordDailyActivity('project', `Completed project "${projectTitle}"`);
          notify('Project Completed!', `"${projectTitle}" marked complete.`);
        }
        return next;
      });
    },
    [notify, recordDailyActivity]
  );

  const toggleBookmark = useCallback(
    (topicId, topicTitle) => {
      setBookmarks((prev) => {
        const exists = prev.includes(topicId);
        const next = exists ? prev.filter((id) => id !== topicId) : [...prev, topicId];
        notify(
          exists ? 'Bookmark Removed' : 'Topic Bookmarked',
          topicTitle || topicId,
          'info'
        );
        return next;
      });
    },
    [notify]
  );

  const saveNote = useCallback(
    (key, content) => {
      setNotes((prev) => ({
        ...prev,
        [key]: { content, updatedAt: new Date().toISOString() },
      }));
      notify('Note Saved', 'Stored locally in your browser.');
    },
    [notify]
  );

  const toggleInterviewReviewed = useCallback((qId) => {
    setInterviewReviewed((prev) =>
      prev.includes(qId) ? prev.filter((x) => x !== qId) : [...prev, qId]
    );
  }, []);

  const savePlaygroundProject = useCallback(
    ({ id, title, html, css, js, mode }) => {
      const cleanTitle = (title || 'Untitled Snippet').trim();
      let savedId = id;
      const updatedAt = new Date().toLocaleString();
      setSavedProjects((prev) => {
        if (id && prev.some((p) => p.id === id)) {
          return prev.map((p) =>
            p.id === id ? { ...p, title: cleanTitle, html, css, js, mode, updatedAt } : p
          );
        }
        savedId = `snip_${Date.now()}`;
        return [{ id: savedId, title: cleanTitle, html, css, js, mode, updatedAt }, ...prev];
      });
      setPlaygroundDraft({ projectId: savedId, title: cleanTitle, html, css, js, mode });
      recordDailyActivity('playground', `Saved Playground snippet "${cleanTitle}"`);
      notify('Snippet Saved', `"${cleanTitle}" stored locally.`);
      return savedId;
    },
    [notify, recordDailyActivity]
  );

  const deleteSavedProject = useCallback(
    (id) => {
      setSavedProjects((prev) => prev.filter((p) => p.id !== id));
      notify('Snippet Removed', 'Deleted from local saved snippets.', 'info');
    },
    [notify]
  );

  const loadIntoPlayground = useCallback((payload) => {
    setPlaygroundDraft({
      projectId: payload.projectId || null,
      title: payload.title || 'Playground Sandbox',
      mode: payload.mode || 'js',
      html: payload.html ?? '',
      css: payload.css ?? '',
      js: payload.js ?? '',
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    const keys = [
      'current_day_v2',
      'last_topic_v2',
      'topic_progress_v2',
      'completed_exercises_v2',
      'solved_challenges_v2',
      'quiz_results_v2',
      'project_milestones_v2',
      'completed_projects_v2',
      'bookmarks_v2',
      'notes_v2',
      'saved_snippets_v2',
      'activity_dates_v2',
      'recent_activity_v2',
      'interview_reviewed_v2',
    ];
    keys.forEach(removeFromStorage);
    setCurrentDay(1);
    setLastVisitedTopic({ dayNumber: 1, topicId: 'd1-what-is-js', title: 'What is JavaScript?' });
    setTopicProgress({});
    setCompletedExercises([]);
    setSolvedChallenges([]);
    setQuizResults({});
    setProjectMilestones({});
    setCompletedProjects([]);
    setBookmarks([]);
    setNotes({});
    setSavedProjects([]);
    setActivityDates([]);
    setRecentActivity([]);
    setInterviewReviewed([]);
    notify('Progress Reset', 'All locally stored progress has been cleared.', 'info');
  }, [notify]);

  // Derived analytics strictly computed from stored local data
  const completedTopicIds = useMemo(
    () =>
      Object.entries(topicProgress)
        .filter(([, v]) => v?.theoryStatus)
        .map(([k]) => k),
    [topicProgress]
  );

  const completedDaysCount = useMemo(() => {
    return CURRICULUM_DAYS.filter((day) =>
      day.topics.length > 0 && day.topics.every((t) => completedTopicIds.includes(t.id))
    ).length;
  }, [completedTopicIds]);

  const weekProgress = useMemo(() => {
    return WEEKS_META.map((w) => {
      const topics = ALL_TOPICS.filter((t) => t.week === w.week);
      const done = topics.filter((t) => completedTopicIds.includes(t.id)).length;
      return {
        week: `Week ${w.week}`,
        title: w.title,
        total: topics.length,
        completed: done,
        percent: topics.length ? Math.round((done / topics.length) * 100) : 0,
      };
    });
  }, [completedTopicIds]);

  const averageQuizScore = useMemo(() => {
    const vals = Object.values(quizResults).map((r) => r.score);
    if (!vals.length) return 0;
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  }, [quizResults]);

  const streakDays = useMemo(() => computeStreakDays(activityDates), [activityDates]);

  const overallPercent = useMemo(() => {
    if (!ALL_TOPICS.length) return 0;
    return Math.round((completedTopicIds.length / ALL_TOPICS.length) * 100);
  }, [completedTopicIds]);

  const value = {
    settings,
    theme: settings.theme || 'dark',
    toggleTheme,
    learningMode: settings.learningMode,
    setLearningMode,
    updateSettings,
    currentDay,
    lastVisitedTopic,
    markTopicVisited,
    topicProgress,
    completedTopicIds,
    toggleTopicComplete,
    updateTopicStep,
    completedExercises,
    markExerciseComplete,
    solvedChallenges,
    markChallengeSolved,
    quizResults,
    saveQuizResult,
    averageQuizScore,
    projectMilestones,
    toggleProjectMilestone,
    completedProjects,
    toggleProjectComplete,
    bookmarks,
    toggleBookmark,
    notes,
    saveNote,
    interviewReviewed,
    toggleInterviewReviewed,
    savedProjects,
    savePlaygroundProject,
    deleteSavedProject,
    playgroundDraft,
    setPlaygroundDraft,
    loadIntoPlayground,
    activityDates,
    recentActivity,
    streakDays,
    completedDaysCount,
    weekProgress,
    overallPercent,
    totalTopicsCount: ALL_TOPICS.length,
    totalExercisesCount: PRACTICAL_EXERCISES.length,
    totalProjectsCount: REAL_WORLD_PROJECTS.length,
    resetAllProgress,
    toasts,
    dismissToast,
    notify,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
