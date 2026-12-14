import type { AppSettings, ExportedProgress, ProgressState } from "@/types/progress";
import { useProgressStore } from "@/stores/progress-store";
import { useSettingsStore } from "@/stores/settings-store";

export const EXPORT_VERSION = 1;

export function buildExportData(): ExportedProgress {
  const progress = useProgressStore.getState();
  const settings = useSettingsStore.getState();
  const progressSnapshot: ProgressState = {
    lessons: progress.lessons,
    quizAttempts: progress.quizAttempts,
    bookmarks: progress.bookmarks,
    notes: progress.notes,
    streak: progress.streak,
    studyLog: progress.studyLog,
    dailyGoalMinutes: progress.dailyGoalMinutes,
    onboardingComplete: progress.onboardingComplete,
  };
  const settingsSnapshot: AppSettings = {
    theme: settings.theme,
    reducedMotion: settings.reducedMotion,
    sidebarCollapsed: settings.sidebarCollapsed,
    currency: settings.currency,
    name: settings.name,
  };
  return {
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    progress: progressSnapshot,
    settings: settingsSnapshot,
    notes: progress.notes,
  };
}

export function downloadProgress() {
  const data = buildExportData();
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `money-mastery-progress-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function isValidProgressImport(value: unknown): value is ExportedProgress {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  if (typeof record.version !== "number") return false;
  const progress = record.progress as Record<string, unknown> | undefined;
  if (!progress || typeof progress !== "object") return false;
  if (typeof progress.lessons !== "object") return false;
  if (!Array.isArray(progress.quizAttempts)) return false;
  if (!Array.isArray(progress.bookmarks)) return false;
  return true;
}

export async function importProgressFromFile(file: File): Promise<ExportedProgress> {
  const text = await file.text();
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("File valid JSON nahi hai.");
  }
  if (!isValidProgressImport(parsed)) {
    throw new Error("Ye Money Mastery progress file nahi lagti.");
  }
  useProgressStore.getState().importProgress(parsed);
  if (parsed.settings) {
    useSettingsStore.getState().importSettings(parsed.settings);
  }
  return parsed;
}
