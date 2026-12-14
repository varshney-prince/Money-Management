import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  ExportedProgress,
  Note,
  ProgressState,
  QuizAttempt,
} from "@/types/progress";

function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

interface ProgressStore extends ProgressState {
  markLessonStarted: (lessonId: string) => void;
  markLessonComplete: (lessonId: string) => void;
  setLessonTime: (lessonId: string, seconds: number) => void;
  toggleBookmark: (lessonId: string) => void;
  isBookmarked: (lessonId: string) => boolean;
  addNote: (note: { lessonId?: string; title: string; body: string }) => Note;
  updateNote: (id: string, patch: Partial<Pick<Note, "title" | "body">>) => void;
  deleteNote: (id: string) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, "id" | "completedAt">) => void;
  addStudySeconds: (seconds: number) => void;
  setDailyGoal: (minutes: number) => void;
  completeOnboarding: () => void;
  resetProgress: () => void;
  importProgress: (data: ExportedProgress) => void;
  getTodaySeconds: () => number;
}

const initial: ProgressState = {
  lessons: {},
  quizAttempts: [],
  bookmarks: [],
  notes: [],
  streak: { current: 0, longest: 0, lastActiveDate: null },
  studyLog: {},
  dailyGoalMinutes: 30,
  onboardingComplete: false,
};

function bumpStreak(streak: ProgressState["streak"], dateKey: string) {
  if (streak.lastActiveDate === dateKey) return streak;
  const yesterday = todayKey(new Date(Date.now() - 86_400_000));
  let current = 1;
  if (streak.lastActiveDate === yesterday) current = streak.current + 1;
  return {
    current,
    longest: Math.max(streak.longest, current),
    lastActiveDate: dateKey,
  };
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      ...initial,

      markLessonStarted: (lessonId) =>
        set((state) => {
          const existing = state.lessons[lessonId];
          if (existing && existing.status !== "not-started") return state;
          return {
            lessons: {
              ...state.lessons,
              [lessonId]: {
                status: "in-progress",
                secondsSpent: existing?.secondsSpent ?? 0,
                lastViewedAt: Date.now(),
              },
            },
          };
        }),

      markLessonComplete: (lessonId) =>
        set((state) => {
          const existing = state.lessons[lessonId];
          const dateKey = todayKey();
          return {
            lessons: {
              ...state.lessons,
              [lessonId]: {
                status: "completed",
                secondsSpent: existing?.secondsSpent ?? 0,
                lastViewedAt: Date.now(),
                completedAt: existing?.completedAt ?? Date.now(),
              },
            },
            streak: bumpStreak(state.streak, dateKey),
          };
        }),

      setLessonTime: (lessonId, seconds) =>
        set((state) => {
          const existing = state.lessons[lessonId];
          return {
            lessons: {
              ...state.lessons,
              [lessonId]: {
                status: existing?.status ?? "in-progress",
                secondsSpent: (existing?.secondsSpent ?? 0) + seconds,
                lastViewedAt: Date.now(),
                completedAt: existing?.completedAt,
              },
            },
          };
        }),

      toggleBookmark: (lessonId) =>
        set((state) => ({
          bookmarks: state.bookmarks.includes(lessonId)
            ? state.bookmarks.filter((id) => id !== lessonId)
            : [...state.bookmarks, lessonId],
        })),

      isBookmarked: (lessonId) => get().bookmarks.includes(lessonId),

      addNote: ({ lessonId, title, body }) => {
        const note: Note = {
          id: uid(),
          lessonId,
          title: title.trim() || "Untitled note",
          body,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set((state) => ({ notes: [note, ...state.notes] }));
        return note;
      },

      updateNote: (id, patch) =>
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id ? { ...note, ...patch, updatedAt: Date.now() } : note,
          ),
        })),

      deleteNote: (id) =>
        set((state) => ({ notes: state.notes.filter((note) => note.id !== id) })),

      recordQuizAttempt: (attempt) =>
        set((state) => {
          const dateKey = todayKey();
          const full: QuizAttempt = {
            ...attempt,
            id: uid(),
            completedAt: Date.now(),
          };
          return {
            quizAttempts: [full, ...state.quizAttempts].slice(0, 200),
            streak: bumpStreak(state.streak, dateKey),
          };
        }),

      addStudySeconds: (seconds) =>
        set((state) => {
          if (!Number.isFinite(seconds) || seconds <= 0) return state;
          const dateKey = todayKey();
          const rounded = Math.round(seconds);
          return {
            studyLog: {
              ...state.studyLog,
              [dateKey]: (state.studyLog[dateKey] ?? 0) + rounded,
            },
            streak: bumpStreak(state.streak, dateKey),
          };
        }),

      setDailyGoal: (minutes) =>
        set(() => ({ dailyGoalMinutes: Math.max(5, Math.round(minutes)) })),

      completeOnboarding: () => set(() => ({ onboardingComplete: true })),

      resetProgress: () => set(() => ({ ...initial })),

      importProgress: (data) =>
        set(() => ({
          ...initial,
          ...data.progress,
          notes:
            data.notes && data.notes.length
              ? data.notes
              : data.progress.notes ?? [],
        })),

      getTodaySeconds: () => {
        const key = todayKey();
        return get().studyLog[key] ?? 0;
      },
    }),
    {
      name: "money-mastery-progress-v1",
      version: 1,
      partialize: (state) => ({
        lessons: state.lessons,
        quizAttempts: state.quizAttempts,
        bookmarks: state.bookmarks,
        notes: state.notes,
        streak: state.streak,
        studyLog: state.studyLog,
        dailyGoalMinutes: state.dailyGoalMinutes,
        onboardingComplete: state.onboardingComplete,
      }),
    },
  ),
);

export function selectCompletedCount(state: ProgressState) {
  return Object.values(state.lessons).filter((l) => l.status === "completed")
    .length;
}

export function selectTopicStats(state: ProgressState) {
  const map = new Map<string, { correct: number; total: number }>();
  for (const attempt of state.quizAttempts) {
    for (const answer of attempt.answers) {
      const entry = map.get(answer.topic) ?? { correct: 0, total: 0 };
      entry.total += 1;
      if (answer.correct) entry.correct += 1;
      map.set(answer.topic, entry);
    }
  }
  return Array.from(map.entries())
    .map(([topic, s]) => ({
      topic,
      correct: s.correct,
      total: s.total,
      accuracy: s.total ? s.correct / s.total : 0,
    }))
    .sort((a, b) => a.accuracy - b.accuracy);
}
