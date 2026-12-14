import type { Lesson, PhaseId } from "@/types/content";
import type { ProgressState } from "@/types/progress";
import { getAuthoredLessons, getLessonsByPhase } from "@/content/lessons";
import { phases } from "@/content/phases";

export function getNextLesson(progress: ProgressState): Lesson | undefined {
  const authored = getAuthoredLessons();
  const inProgress = authored.find(
    (lesson) => progress.lessons[lesson.id]?.status === "in-progress",
  );
  if (inProgress) return inProgress;
  const notCompleted = authored.find(
    (lesson) => progress.lessons[lesson.id]?.status !== "completed",
  );
  return notCompleted ?? authored[0];
}

export function getCompletedAuthored(progress: ProgressState) {
  return getAuthoredLessons().filter(
    (lesson) => progress.lessons[lesson.id]?.status === "completed",
  );
}

export function getCourseCompletion(progress: ProgressState) {
  const authored = getAuthoredLessons();
  const completed = getCompletedAuthored(progress).length;
  return {
    completed,
    total: authored.length,
    percent: authored.length ? (completed / authored.length) * 100 : 0,
  };
}

export function getPhaseCompletion(
  phaseId: PhaseId,
  progress: ProgressState,
) {
  const lessons = getLessonsByPhase(phaseId).filter((l) => l.status === "authored");
  const completed = lessons.filter(
    (l) => progress.lessons[l.id]?.status === "completed",
  ).length;
  return {
    completed,
    total: lessons.length,
    percent: lessons.length ? (completed / lessons.length) * 100 : 0,
    hasAuthored: lessons.length > 0,
  };
}

export function getPhaseLessonCounts(phaseId: PhaseId) {
  const lessons = getLessonsByPhase(phaseId);
  return {
    total: lessons.length,
    authored: lessons.filter((l) => l.status === "authored").length,
  };
}

export function getLastStudiedLesson(progress: ProgressState): Lesson | undefined {
  const entries = Object.entries(progress.lessons)
    .filter(([, value]) => value.lastViewedAt)
    .sort((a, b) => (b[1].lastViewedAt ?? 0) - (a[1].lastViewedAt ?? 0));
  if (!entries.length) return undefined;
  const authored = getAuthoredLessons();
  return authored.find((l) => l.id === entries[0][0]);
}

export function getOverallPhaseStats(progress: ProgressState) {
  return phases.map((phase) => ({
    phase,
    ...getPhaseCompletion(phase.id, progress),
  }));
}
