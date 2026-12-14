export interface LessonProgress {
  status: "not-started" | "in-progress" | "completed";
  lastViewedAt?: number;
  completedAt?: number;
  secondsSpent: number;
}

export interface QuizAnswerRecord {
  questionId: string;
  topic: string;
  correct: boolean;
  given: string;
}

export interface QuizAttempt {
  id: string;
  lessonId?: string;
  quizTitle: string;
  score: number;
  total: number;
  answers: QuizAnswerRecord[];
  completedAt: number;
}

export interface Note {
  id: string;
  lessonId?: string;
  title: string;
  body: string;
  createdAt: number;
  updatedAt: number;
}

export interface StreakState {
  current: number;
  longest: number;
  lastActiveDate: string | null;
}

export interface StudyLog {
  date: string;
  seconds: number;
}

export interface ProgressState {
  lessons: Record<string, LessonProgress>;
  quizAttempts: QuizAttempt[];
  bookmarks: string[];
  notes: Note[];
  streak: StreakState;
  studyLog: Record<string, number>;
  dailyGoalMinutes: number;
  onboardingComplete: boolean;
}

export interface AppSettings {
  theme: "light" | "dark" | "system";
  reducedMotion: boolean;
  sidebarCollapsed: boolean;
  currency: "INR";
  name: string;
}

export interface ExportedProgress {
  version: number;
  exportedAt: string;
  progress: ProgressState;
  settings: AppSettings;
  notes?: Note[];
}

export interface TopicStat {
  topic: string;
  correct: number;
  total: number;
  accuracy: number;
}
