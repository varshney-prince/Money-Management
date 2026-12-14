import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, Lock } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { LessonCard } from "@/components/common/lesson-card";
import { phases } from "@/content/phases";
import { getLessonsByPhase } from "@/content/lessons";
import { useProgressStore } from "@/stores/progress-store";
import { getPhaseCompletion } from "@/lib/learning";
import { formatPctValue } from "@/lib/format";
import { cn } from "@/lib/utils";

export function RoadmapPage() {
  const progress = useProgressStore();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning roadmap"
        title="24-week journey, 6 phases"
        description="Beginner financial literacy se advanced wealth management tak. Har phase pichhle phase par build karta hai. Phases lock nahi hain — aap kahin se bhi padh sakte hain."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Total topics</p>
          <p className="mt-1 font-display text-2xl font-semibold">{phases.length} phases</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Authored now</p>
          <p className="mt-1 font-display text-2xl font-semibold text-primary">
            {phases.reduce((sum, phase) => sum + getPhaseCompletion(phase.id, progress).total, 0)} lessons
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Completed</p>
          <p className="mt-1 font-display text-2xl font-semibold text-success">
            {Object.values(progress.lessons).filter((l) => l.status === "completed").length}
          </p>
        </Card>
      </div>

      <div className="space-y-5">
        {phases.map((phase) => {
          const lessons = getLessonsByPhase(phase.id);
          const stats = getPhaseCompletion(phase.id, progress);
          const authored = lessons.filter((l) => l.status === "authored");
          return (
            <Card key={phase.id} id={phase.id} className="scroll-mt-20">
              <CardHeader className="gap-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold",
                        stats.completed === stats.total && stats.total > 0
                          ? "bg-success/15 text-success"
                          : "bg-primary/10 text-primary",
                      )}
                    >
                      {stats.completed === stats.total && stats.total > 0 ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        phase.number
                      )}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <CardTitle className="text-lg">{phase.title}</CardTitle>
                        <Badge variant="secondary" className="text-[10px]">{phase.weeks}</Badge>
                        {stats.total === 0 && (
                          <Badge variant="outline" className="text-[10px]"><Lock className="h-3 w-3" /> Authoring</Badge>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">{phase.description}</p>
                    </div>
                  </div>
                  <div className="min-w-40">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{stats.hasAuthored ? `${stats.completed}/${stats.total} complete` : "Coming soon"}</span>
                      <span>{formatPctValue(stats.percent, 0)}</span>
                    </div>
                    <Progress value={stats.percent} className="mt-1 h-1.5" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {lessons.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Lessons jald aa rahe hain.</p>
                ) : (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {lessons.map((lesson) => (
                      <LessonCard key={lesson.id} lesson={lesson} />
                    ))}
                  </div>
                )}
                {authored.length > 0 && (
                  <div className="mt-3 flex justify-end">
                    <Button asChild variant="ghost" size="sm">
                      <Link to={`/lessons?phase=${phase.id}`}>
                        <BookOpen className="h-4 w-4" /> View phase lessons <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
