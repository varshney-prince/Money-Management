import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { BookOpen, Search } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { LessonCard } from "@/components/common/lesson-card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/common/empty-state";
import { phases } from "@/content/phases";
import { allLessons, curriculumStats } from "@/content/lessons";
import { useProgressStore } from "@/stores/progress-store";

export function LessonsPage() {
  const [params, setParams] = useSearchParams();
  const phase = params.get("phase") ?? "all";
  const [query, setQuery] = useState("");
  const lessons = useProgressStore((s) => s.lessons);

  const filtered = useMemo(() => {
    let list = allLessons;
    if (phase !== "all") list = list.filter((l) => l.phaseId === phase);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.subtitle.toLowerCase().includes(q) ||
          l.tags.some((t) => t.includes(q)),
      );
    }
    return list;
  }, [phase, query]);

  const authoredCount = filtered.filter((l) => l.status === "authored").length;
  const completed = Object.values(lessons).filter((l) => l.status === "completed").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="All lessons"
        title="Curriculum library"
        description={`${curriculumStats.totalLessons} topics across 6 phases · ${curriculumStats.authoredLessons} fully authored · ${completed} completed by you.`}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={phase} onValueChange={(value) => {
          if (value === "all") setParams({});
          else setParams({ phase: value });
        }}>
          <TabsList className="h-auto flex-wrap justify-start">
            <TabsTrigger value="all">All</TabsTrigger>
            {phases.map((p) => (
              <TabsTrigger key={p.id} value={p.id}>
                Phase {p.number}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lessons…"
            className="pl-9"
            aria-label="Search lessons"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Badge variant="secondary">{authoredCount} authored</Badge>
        <Badge variant="outline">{filtered.length - authoredCount} in progress</Badge>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="Koi lesson nahi mila"
          description="Filter ya search change karein."
        />
      ) : (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} showPhase />
          ))}
        </div>
      )}
    </div>
  );
}
