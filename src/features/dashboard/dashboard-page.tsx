import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Flame,
  Layers,
  LineChart,
  Play,
  Scale,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Disclaimer } from "@/components/common/disclaimer";
import { EmptyState } from "@/components/common/empty-state";
import { useProgressStore, selectTopicStats } from "@/stores/progress-store";
import { useSettingsStore } from "@/stores/settings-store";
import { getCourseCompletion, getNextLesson, getOverallPhaseStats } from "@/lib/learning";
import { getLesson } from "@/content/lessons";
import { curriculumStats } from "@/content/lessons";
import { formatINR, formatPctValue } from "@/lib/format";
import { cn } from "@/lib/utils";

const quickActions = [
  { to: "/calculators", label: "Calculator Lab", icon: Calculator, hint: "30+ calculators" },
  { to: "/simulator", label: "Invest Simulator", icon: TrendingUp, hint: "₹10L virtual" },
  { to: "/planner", label: "Goal Planner", icon: Target, hint: "Plan your goals" },
  { to: "/compare", label: "Compare", icon: Scale, hint: "Instruments" },
];

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function DashboardPage() {
  const progress = useProgressStore();
  const name = useSettingsStore((s) => s.name);
  const completion = getCourseCompletion(progress);
  const nextLesson = getNextLesson(progress);
  const phaseStats = getOverallPhaseStats(progress);
  const todaySeconds = progress.studyLog[todayKey()] ?? 0;
  const goalSeconds = progress.dailyGoalMinutes * 60;
  const attempts = progress.quizAttempts;
  const avgScore = attempts.length
    ? attempts.reduce((sum, a) => sum + (a.total ? a.score / a.total : 0), 0) / attempts.length
    : 0;
  const weakTopics = selectTopicStats(progress)
    .filter((t) => t.total > 0)
    .slice(0, 4);
  const recentAttempts = attempts.slice(0, 4);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dashboard"
        title={name ? `Namaste, ${name}` : "Namaste, learner"}
        description={`Aaj ${new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} · ${curriculumStats.authoredLessons} authored lessons live, ${curriculumStats.totalLessons} total topics.`}
      />

      {nextLesson ? (
        <Card className="overflow-hidden border-navy/20 bg-navy text-navy-foreground">
          <CardContent className="p-0">
            <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge className="border-white/20 bg-white/10 text-navy-foreground">
                    Continue learning
                  </Badge>
                  <span className="text-xs text-navy-foreground/70">
                    {nextLesson.durationMin} min · {nextLesson.level}
                  </span>
                </div>
                <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                  {nextLesson.title}
                </h2>
                <p className="max-w-xl text-sm text-navy-foreground/75">{nextLesson.subtitle}</p>
              </div>
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link to={`/lessons/${nextLesson.id}`}>
                  <Play className="h-4 w-4" /> Start lesson
                </Link>
              </Button>
            </div>
            <div className="border-t border-white/10 px-5 py-3 sm:px-6">
              <div className="flex items-center justify-between text-xs text-navy-foreground/70">
                <span>Course completion</span>
                <span>
                  {completion.completed}/{completion.total} authored lessons ·{" "}
                  {formatPctValue(completion.percent, 0)}
                </span>
              </div>
              <Progress
                value={completion.percent}
                className="mt-1.5 h-1.5 bg-white/15"
                indicatorClassName="bg-primary"
              />
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="p-6">
          <EmptyState
            icon={Sparkles}
            title="Phase 1 complete!"
            description="Author in-progress lessons ke saath aap aage badh sakte hain. Roadmap dekhein."
            action={
              <Button asChild>
                <Link to="/roadmap">View roadmap</Link>
              </Button>
            }
          />
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Course completion" value={formatPctValue(completion.percent, 0)} hint={`${completion.completed} of ${completion.total} lessons`} icon={BookOpen} />
        <StatCard label="Study streak" value={`${progress.streak.current} day${progress.streak.current === 1 ? "" : "s"}`} hint={`Best: ${progress.streak.longest} days`} icon={Flame} tone="warning" />
        <StatCard label="Today's study" value={`${Math.round(todaySeconds / 60)} / ${progress.dailyGoalMinutes} min`} hint={todaySeconds >= goalSeconds ? "Daily goal hit!" : "Keep going"} icon={Timer} tone={todaySeconds >= goalSeconds ? "positive" : "default"} />
        <StatCard label="Avg quiz score" value={attempts.length ? formatPctValue(avgScore * 100, 0) : "—"} hint={`${attempts.length} attempt${attempts.length === 1 ? "" : "s"}`} icon={ClipboardCheck} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Roadmap progress</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link to="/roadmap">View all <ArrowRight className="h-3.5 w-3.5" /></Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {phaseStats.map(({ phase, completed, total, percent, hasAuthored }) => (
              <Link
                key={phase.id}
                to="/roadmap"
                className="block rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {phase.number}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{phase.title}</p>
                      <p className="text-[11px] text-muted-foreground">{phase.weeks}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {hasAuthored ? `${completed}/${total}` : "Soon"}
                  </span>
                </div>
                <Progress value={percent} className="mt-2 h-1.5" />
              </Link>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" /> Daily goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-display text-2xl font-semibold">
                {Math.round(todaySeconds / 60)} <span className="text-base font-normal text-muted-foreground">/ {progress.dailyGoalMinutes} min</span>
              </p>
              <Progress value={Math.min(100, (todaySeconds / goalSeconds) * 100)} className="mt-2" />
              <p className="mt-2 text-xs text-muted-foreground">
                Goal Settings mein change kar sakte hain.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <Link
                  key={action.to}
                  to={action.to}
                  className="rounded-lg border border-border p-3 transition-colors hover:border-primary/40 hover:bg-primary/5"
                >
                  <action.icon className="mb-1.5 h-4 w-4 text-primary" aria-hidden />
                  <p className="text-xs font-medium">{action.label}</p>
                  <p className="text-[10px] text-muted-foreground">{action.hint}</p>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <LineChart className="h-4 w-4 text-warning" /> Weak topics
            </CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link to="/quizzes">Practice</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {weakTopics.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Abhi koi quiz attempt nahi. Pehla quiz complete karein to yahan weak topics dikhenge.
              </p>
            ) : (
              <ul className="space-y-2">
                {weakTopics.map((topic) => (
                  <li key={topic.topic} className="flex items-center justify-between gap-3">
                    <span className="text-sm">{topic.topic}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                        <div
                          className={cn(
                            "h-full rounded-full",
                            topic.accuracy < 0.5 ? "bg-destructive" : topic.accuracy < 0.75 ? "bg-warning" : "bg-success",
                          )}
                          style={{ width: `${topic.accuracy * 100}%` }}
                        />
                      </div>
                      <span className="w-10 text-right text-xs text-muted-foreground">
                        {formatPctValue(topic.accuracy * 100, 0)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-info" /> Recent quizzes
            </CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link to="/quizzes">All quizzes</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentAttempts.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Quiz attempt karein — score aur weak topics yahan track honge.
              </p>
            ) : (
              <ul className="space-y-2">
                {recentAttempts.map((attempt) => {
                  const pct = attempt.total ? (attempt.score / attempt.total) * 100 : 0;
                  const lesson = attempt.lessonId ? getLesson(attempt.lessonId) : undefined;
                  return (
                    <li key={attempt.id} className="flex items-center justify-between gap-2 rounded-lg border border-border p-2.5">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{attempt.quizTitle}</p>
                        <p className="text-[11px] text-muted-foreground">
                          {new Date(attempt.completedAt).toLocaleDateString("en-IN")}
                          {lesson ? ` · ${lesson.title}` : ""}
                        </p>
                      </div>
                      <Badge variant={pct >= 70 ? "success" : pct >= 40 ? "warning" : "destructive"}>
                        {attempt.score}/{attempt.total}
                      </Badge>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/flashcards" className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
          <Layers className="mb-2 h-5 w-5 text-primary" />
          <p className="font-display text-sm font-semibold">Flashcards</p>
          <p className="text-xs text-muted-foreground">Spaced repetition se revise karein.</p>
        </Link>
        <Link to="/library" className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
          <BookOpen className="mb-2 h-5 w-5 text-info" />
          <p className="font-display text-sm font-semibold">Knowledge Library</p>
          <p className="text-xs text-muted-foreground">Glossary, formulas aur references.</p>
        </Link>
        <Link to="/planner" className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
          <Target className="mb-2 h-5 w-5 text-warning" />
          <p className="font-display text-sm font-semibold">Plan ₹1 crore</p>
          <p className="text-xs text-muted-foreground">
            Aapka sample target: {formatINR(10000000)}. Goal planner try karein.
          </p>
        </Link>
      </div>

      <Disclaimer />
    </div>
  );
}
