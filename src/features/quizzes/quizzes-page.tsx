import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ClipboardCheck, Play, Trophy } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/common/empty-state";
import { getAuthoredLessons } from "@/content/lessons";
import { useProgressStore, selectTopicStats } from "@/stores/progress-store";
import { formatPctValue } from "@/lib/format";
import { cn } from "@/lib/utils";

export function QuizzesPage() {
  const attempts = useProgressStore((s) => s.quizAttempts);
  const progress = useProgressStore();

  const quizzes = useMemo(
    () => getAuthoredLessons().filter((lesson) => lesson.quiz.length > 0),
    [],
  );

  const bestByLesson = useMemo(() => {
    const map = new Map<string, { score: number; total: number }>();
    for (const attempt of attempts) {
      if (!attempt.lessonId) continue;
      const pct = attempt.total ? attempt.score / attempt.total : 0;
      const existing = map.get(attempt.lessonId);
      if (!existing || pct > existing.score / existing.total) {
        map.set(attempt.lessonId, { score: attempt.score, total: attempt.total });
      }
    }
    return map;
  }, [attempts]);

  const attemptedCount = quizzes.filter((q) => bestByLesson.has(q.id)).length;
  const totalQuestions = quizzes.reduce((sum, q) => sum + q.quiz.length, 0);
  const avgBest = attemptedCount
    ? quizzes.reduce((sum, q) => {
        const best = bestByLesson.get(q.id);
        return sum + (best ? best.score / best.total : 0);
      }, 0) / attemptedCount
    : 0;
  const weakTopics = selectTopicStats(progress).filter((t) => t.total > 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Quizzes"
        title="Test karein, yaad rakhein"
        description={`${quizzes.length} quizzes · ${totalQuestions} questions. Har quiz 70%+ score par strong maana jaata hai. Weak topics dashboard par track hote hain.`}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Quizzes attempted</p>
          <p className="mt-1 font-display text-2xl font-semibold">{attemptedCount}/{quizzes.length}</p>
          <Progress value={(attemptedCount / Math.max(1, quizzes.length)) * 100} className="mt-2 h-1.5" />
        </Card>
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Average best score</p>
          <p className={cn("mt-1 font-display text-2xl font-semibold", avgBest >= 0.7 ? "text-success" : "text-warning")}>
            {attemptedCount ? formatPctValue(avgBest * 100, 0) : "—"}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Total attempts</p>
          <p className="mt-1 font-display text-2xl font-semibold">{attempts.length}</p>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-2 lg:col-span-2">
          {quizzes.length === 0 ? (
            <EmptyState icon={ClipboardCheck} title="Abhi koi quiz nahi" description="Authored lessons ke saath quizzes publish honge." />
          ) : (
            quizzes.map((lesson) => {
              const best = bestByLesson.get(lesson.id);
              const pct = best ? (best.score / best.total) * 100 : 0;
              return (
                <Card key={lesson.id} className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{lesson.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {lesson.quiz.length} questions · {lesson.level}
                        {best ? ` · Best ${best.score}/${best.total}` : " · Not attempted"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {best && (
                        <Badge variant={pct >= 70 ? "success" : pct >= 40 ? "warning" : "destructive"}>
                          <Trophy className="h-3 w-3" /> {formatPctValue(pct, 0)}
                        </Badge>
                      )}
                      <Button asChild size="sm" variant={best ? "outline" : "default"}>
                        <Link to={`/lessons/${lesson.id}#quiz`}>
                          <Play className="h-3.5 w-3.5" /> {best ? "Retake" : "Start"}
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })
          )}
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-base">Topic accuracy</CardTitle>
          </CardHeader>
          <CardContent>
            {weakTopics.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Quiz attempt karne ke baad topic-wise accuracy yahan dikhegi.
              </p>
            ) : (
              <ul className="space-y-3">
                {weakTopics.map((t) => (
                  <li key={t.topic}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5">
                        {t.accuracy >= 0.75 && <CheckCircle2 className="h-3.5 w-3.5 text-success" />}
                        {t.topic}
                      </span>
                      <span className="text-muted-foreground">
                        {t.correct}/{t.total} · {formatPctValue(t.accuracy * 100, 0)}
                      </span>
                    </div>
                    <Progress
                      value={t.accuracy * 100}
                      className="mt-1 h-1.5"
                      indicatorClassName={t.accuracy < 0.5 ? "bg-destructive" : t.accuracy < 0.75 ? "bg-warning" : "bg-success"}
                    />
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <ArrowRight className="h-4 w-4" />
        Quiz complete karne se streak bhi maintain hota hai.
      </div>
    </div>
  );
}
