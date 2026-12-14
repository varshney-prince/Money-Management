import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { AppShell } from "@/components/layout/app-shell";

const DashboardPage = lazy(() =>
  import("@/features/dashboard/dashboard-page").then((m) => ({ default: m.DashboardPage })),
);
const RoadmapPage = lazy(() =>
  import("@/features/roadmap/roadmap-page").then((m) => ({ default: m.RoadmapPage })),
);
const LessonsPage = lazy(() =>
  import("@/features/lessons/lessons-page").then((m) => ({ default: m.LessonsPage })),
);
const LessonPage = lazy(() =>
  import("@/features/lessons/lesson-page").then((m) => ({ default: m.LessonPage })),
);
const CalculatorsPage = lazy(() =>
  import("@/features/calculators/calculators-page").then((m) => ({ default: m.CalculatorsPage })),
);
const CalculatorDetailPage = lazy(() =>
  import("@/features/calculators/calculator-detail-page").then((m) => ({
    default: m.CalculatorDetailPage,
  })),
);
const SimulatorPage = lazy(() =>
  import("@/features/simulator/simulator-page").then((m) => ({ default: m.SimulatorPage })),
);
const PlannerPage = lazy(() =>
  import("@/features/planner/planner-page").then((m) => ({ default: m.PlannerPage })),
);
const ComparisonPage = lazy(() =>
  import("@/features/comparison/comparison-page").then((m) => ({ default: m.ComparisonPage })),
);
const QuizzesPage = lazy(() =>
  import("@/features/quizzes/quizzes-page").then((m) => ({ default: m.QuizzesPage })),
);
const FlashcardsPage = lazy(() =>
  import("@/features/flashcards/flashcards-page").then((m) => ({ default: m.FlashcardsPage })),
);
const LibraryPage = lazy(() =>
  import("@/features/library/library-page").then((m) => ({ default: m.LibraryPage })),
);
const CommodityRatesPage = lazy(() =>
  import("@/features/commodities/commodity-rates-page").then((m) => ({
    default: m.CommodityRatesPage,
  })),
);
const NotesPage = lazy(() =>
  import("@/features/notes/notes-page").then((m) => ({ default: m.NotesPage })),
);
const BookmarksPage = lazy(() =>
  import("@/features/bookmarks/bookmarks-page").then((m) => ({ default: m.BookmarksPage })),
);
const SettingsPage = lazy(() =>
  import("@/features/settings/settings-page").then((m) => ({ default: m.SettingsPage })),
);
const NotFoundPage = lazy(() =>
  import("@/features/not-found/not-found-page").then((m) => ({ default: m.NotFoundPage })),
);

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="roadmap" element={<RoadmapPage />} />
        <Route path="lessons" element={<LessonsPage />} />
        <Route path="lessons/:lessonId" element={<LessonPage />} />
        <Route path="calculators" element={<CalculatorsPage />} />
        <Route path="calculators/:slug" element={<CalculatorDetailPage />} />
        <Route path="simulator" element={<SimulatorPage />} />
        <Route path="planner" element={<PlannerPage />} />
        <Route path="compare" element={<ComparisonPage />} />
        <Route path="quizzes" element={<QuizzesPage />} />
        <Route path="flashcards" element={<FlashcardsPage />} />
        <Route path="library" element={<LibraryPage />} />
        <Route path="commodities" element={<CommodityRatesPage />} />
        <Route path="notes" element={<NotesPage />} />
        <Route path="bookmarks" element={<BookmarksPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
