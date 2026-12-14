import { Link } from "react-router-dom";
import { ArrowLeft, Bookmark } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { LessonCard } from "@/components/common/lesson-card";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { getLesson } from "@/content/lessons";
import { useProgressStore } from "@/stores/progress-store";

export function BookmarksPage() {
  const bookmarks = useProgressStore((s) => s.bookmarks);
  const lessons = bookmarks
    .map((id) => getLesson(id))
    .filter((lesson): lesson is NonNullable<typeof lesson> => Boolean(lesson));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Bookmarks"
        title="Saved for later"
        description="Jo lessons aapne bookmark kiye — quick access ke liye yahan."
      />

      {lessons.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="Abhi koi bookmark nahi"
          description="Kisi bhi lesson par bookmark button dabayein aur wo yahan aa jayega."
          action={
            <Button asChild>
              <Link to="/lessons"><ArrowLeft className="h-4 w-4" /> Browse lessons</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} showPhase />
          ))}
        </div>
      )}
    </div>
  );
}
