import type { Lesson, PhaseId } from "@/types/content";
import { phases } from "@/content/phases";
import { phase1a } from "./phase1a";
import { phase1b } from "./phase1b";
import { phase1c } from "./phase1c";
import {
  phase2Outline,
  phase3Outline,
  phase4Outline,
  phase5Outline,
  phase6Outline,
} from "./outline";

const phaseOrder: PhaseId[] = [
  "phase-1",
  "phase-2",
  "phase-3",
  "phase-4",
  "phase-5",
  "phase-6",
];

export const allLessons: Lesson[] = [
  ...phase1a,
  ...phase1b,
  ...phase1c,
  ...phase2Outline,
  ...phase3Outline,
  ...phase4Outline,
  ...phase5Outline,
  ...phase6Outline,
].sort((a, b) => {
  const phaseDiff =
    phaseOrder.indexOf(a.phaseId) - phaseOrder.indexOf(b.phaseId);
  if (phaseDiff !== 0) return phaseDiff;
  return a.order - b.order;
});

export function getLesson(id: string): Lesson | undefined {
  return allLessons.find((lesson) => lesson.id === id);
}

export function getLessonsByPhase(phaseId: PhaseId): Lesson[] {
  return allLessons.filter((lesson) => lesson.phaseId === phaseId);
}

export function getAuthoredLessons(): Lesson[] {
  return allLessons.filter((lesson) => lesson.status === "authored");
}

export function getAdjacentLessons(id: string): {
  prev?: Lesson;
  next?: Lesson;
} {
  const authored = getAuthoredLessons();
  const index = authored.findIndex((lesson) => lesson.id === id);
  if (index === -1) return {};
  return {
    prev: index > 0 ? authored[index - 1] : undefined,
    next: index < authored.length - 1 ? authored[index + 1] : undefined,
  };
}

export function getPhaseProgressCounts() {
  return phases.map((phase) => {
    const lessons = getLessonsByPhase(phase.id);
    const authored = lessons.filter((l) => l.status === "authored").length;
    return {
      phase,
      total: lessons.length,
      authored,
      outline: lessons.length - authored,
    };
  });
}

export const curriculumStats = {
  totalLessons: allLessons.length,
  authoredLessons: getAuthoredLessons().length,
  outlineLessons: allLessons.length - getAuthoredLessons().length,
  totalQuizzes: allLessons.reduce((sum, l) => sum + l.quiz.length, 0),
  estimatedMinutes: allLessons.reduce((sum, l) => sum + l.durationMin, 0),
};
