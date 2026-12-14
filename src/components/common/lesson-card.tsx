import { Link } from "react-router-dom";
import { CheckCircle2, Circle, Clock, Loader2 } from "lucide-react";
import type { Lesson } from "@/types/content";
import { Badge } from "@/components/ui/badge";
import { useProgressStore } from "@/stores/progress-store";

export function LessonCard({ lesson, showPhase = false }: { lesson: Lesson; showPhase?: boolean }) {
  const progress = useProgressStore((s) => s.lessons[lesson.id]);
  const status = progress?.status ?? "not-started";
  const outline = lesson.status === "outline";

  return (
    <Link
      to={`/lessons/${lesson.id}`}
      className="group flex items-start gap-3 rounded-xl border border-border bg-card p-3.5 transition-colors hover:border-primary/40 hover:bg-primary/[0.03]"
    >
      <div className="pt-0.5">
        {outline ? (
          <Circle className="h-5 w-5 text-muted-foreground/50" aria-hidden />
        ) : status === "completed" ? (
          <CheckCircle2 className="h-5 w-5 text-success" aria-hidden />
        ) : status === "in-progress" ? (
          <Loader2 className="h-5 w-5 text-primary" aria-hidden />
        ) : (
          <Circle className="h-5 w-5 text-muted-foreground/60" aria-hidden />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-muted-foreground">
            {String(lesson.order).padStart(2, "0")}
          </span>
          <p className="truncate font-medium leading-snug group-hover:text-primary">{lesson.title}</p>
        </div>
        <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{lesson.subtitle}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <Clock className="h-3 w-3" /> {lesson.durationMin} min
          </span>
          {showPhase && <Badge variant="outline" className="text-[10px]">{lesson.level}</Badge>}
          {outline ? (
            <Badge variant="warning" className="text-[10px]">In progress</Badge>
          ) : status === "completed" ? (
            <Badge variant="success" className="text-[10px]">Completed</Badge>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
