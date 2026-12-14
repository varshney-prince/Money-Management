import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Calculator,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  ListChecks,
  ScrollText,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BlockRenderer } from "@/components/lesson/block-renderer";
import { QuizPlayer } from "@/components/lesson/quiz-player";
import { Disclaimer } from "@/components/common/disclaimer";
import { getPhase } from "@/content/phases";
import { getAdjacentLessons, getLesson } from "@/content/lessons";
import { getCalculator } from "@/content/calculators/registry";
import { useProgressStore } from "@/stores/progress-store";
import { useStudyTimer } from "@/hooks/use-study-timer";
import { cn } from "@/lib/utils";

function SectionCard({
  icon: Icon,
  title,
  children,
  tone = "default",
}: {
  icon: typeof Target;
  title: string;
  children: React.ReactNode;
  tone?: "default" | "warning" | "success" | "info";
}) {
  const toneCls = {
    default: "text-primary",
    warning: "text-warning",
    success: "text-success",
    info: "text-info",
  }[tone];
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Icon className={cn("h-4 w-4", toneCls)} aria-hidden /> {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">{children}</CardContent>
    </Card>
  );
}

export function LessonPage() {
  const { lessonId = "" } = useParams();
  const navigate = useNavigate();
  const lesson = getLesson(lessonId);
  const progress = useProgressStore((s) => s.lessons[lessonId]);
  const markStarted = useProgressStore((s) => s.markLessonStarted);
  const markComplete = useProgressStore((s) => s.markLessonComplete);
  const bookmarks = useProgressStore((s) => s.bookmarks);
  const toggleBookmark = useProgressStore((s) => s.toggleBookmark);
  const isBookmarked = bookmarks.includes(lessonId);
  const { prev, next } = getAdjacentLessons(lessonId);

  useStudyTimer(lessonId, !!lesson && lesson.status === "authored");

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (lesson && lesson.status === "authored") markStarted(lesson.id);
  }, [lessonId, lesson, markStarted]);

  if (!lesson) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg font-medium">Lesson nahi mila</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Ye lesson exist nahi karta ya URL galat hai.
        </p>
        <Button className="mt-4" onClick={() => navigate("/lessons")}>
          <ArrowLeft className="h-4 w-4" /> All lessons
        </Button>
      </div>
    );
  }

  const phase = getPhase(lesson.phaseId);
  const completed = progress?.status === "completed";
  const isOutline = lesson.status === "outline";

  const complete = () => {
    markComplete(lesson.id);
    toast.success("Lesson complete! Shabaash 🎉", {
      description: "Progress aapke browser mein save ho gaya.",
    });
  };

  const simulator = lesson.simulator;
  const calc = simulator?.kind === "calculator" ? getCalculator(simulator.slug) : undefined;
  const simHref =
    simulator?.kind === "calculator" || simulator?.kind === "internal"
      ? `/calculators/${simulator.slug}`
      : "/calculators";

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link to="/roadmap" className="hover:text-foreground">Roadmap</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to={`/lessons?phase=${lesson.phaseId}`} className="hover:text-foreground">
          Phase {phase?.number}: {phase?.title}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{lesson.title}</span>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">Lesson {lesson.order}</Badge>
          <Badge variant="outline">{lesson.level}</Badge>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" /> {lesson.durationMin} min
          </span>
          {isOutline && <Badge variant="warning">In progress</Badge>}
          {completed && (
            <Badge variant="success">
              <CheckCircle2 className="h-3 w-3" /> Completed
            </Badge>
          )}
        </div>
        <PageHeader title={lesson.title} description={lesson.subtitle} />
        <div className="flex flex-wrap gap-2">
          <Button
            variant={isBookmarked ? "default" : "outline"}
            size="sm"
            onClick={() => toggleBookmark(lesson.id)}
          >
            {isBookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            {isBookmarked ? "Bookmarked" : "Bookmark"}
          </Button>
          {!isOutline && (
            <Button
              size="sm"
              variant={completed ? "secondary" : "default"}
              onClick={complete}
              disabled={completed}
            >
              <CheckCircle2 className="h-4 w-4" />
              {completed ? "Completed" : "Mark complete"}
            </Button>
          )}
          <Button asChild size="sm" variant="ghost">
            <Link to="/notes">
              <ScrollText className="h-4 w-4" /> Add note
            </Link>
          </Button>
        </div>
      </div>

      {isOutline ? (
        <div className="space-y-4">
          <Card className="border-warning/30 bg-warning/5 p-5">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
              <div>
                <h2 className="font-display text-lg font-semibold">Ye lesson authoring mein hai</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Poora interactive content (detailed Hinglish explanation, visuals, calculator,
                  quiz aur assignment) is phase ke next authoring pass mein publish hoga. Tab tak
                  aap baaki authored lessons explore kar sakte hain.
                </p>
              </div>
            </div>
          </Card>
          <SectionCard icon={Target} title="Learning objectives">
            <ul className="space-y-1.5">
              {lesson.objectives.map((o) => (
                <li key={o} className="flex gap-2 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {o}
                </li>
              ))}
            </ul>
          </SectionCard>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <Link to={`/lessons?phase=${lesson.phaseId}`}>
                <ArrowLeft className="h-4 w-4" /> Back to phase
              </Link>
            </Button>
            <Button asChild>
              <Link to="/lessons">Browse authored lessons</Link>
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <Card className="border-primary/20 bg-primary/5 p-5">
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
              <Target className="h-3.5 w-3.5" /> Learning objectives
            </p>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {lesson.objectives.map((o) => (
                <li key={o} className="flex gap-2 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {o}
                </li>
              ))}
            </ul>
          </Card>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Simple definition</p>
            <p className="mt-1 text-lg font-medium leading-relaxed text-pretty">{lesson.definition}</p>
          </div>

          <div className="space-y-4">
            {lesson.sections.map((block, i) => (
              <BlockRenderer key={i} block={block} />
            ))}
          </div>

          <SectionCard icon={Lightbulb} title="Why this concept matters" tone="warning">
            <p className="text-sm leading-relaxed text-foreground/90">{lesson.whyItMatters}</p>
          </SectionCard>

          {lesson.indianExamples.length > 0 && (
            <SectionCard icon={FlaskConical} title="Real-life Indian examples" tone="info">
              <div className="space-y-3">
                {lesson.indianExamples.map((ex) => (
                  <div key={ex.title} className="rounded-lg border border-border p-3">
                    <p className="text-sm font-medium">{ex.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{ex.text}</p>
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {lesson.formulas.length > 0 && (
            <SectionCard icon={Calculator} title="Formulas">
              <div className="space-y-2">
                {lesson.formulas.map((f) => (
                  <div key={f.label} className="rounded-lg border border-border bg-muted/40 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{f.label}</p>
                    <p className="mt-1 overflow-x-auto font-mono text-sm">{f.expression}</p>
                    {f.note && <p className="mt-1 text-xs text-muted-foreground">{f.note}</p>}
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {lesson.steps.length > 0 && (
            <SectionCard icon={ListChecks} title="Step-by-step calculations">
              <ol className="space-y-2.5">
                {lesson.steps.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {i + 1}
                    </span>
                    <div className="text-sm">
                      <p className="font-medium">{step.title}</p>
                      <p className="mt-0.5 text-muted-foreground">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </SectionCard>
          )}

          {simulator && (
            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15">
                    <TrendingUp className="h-4.5 w-4.5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold">
                      {simulator.title ?? calc?.title ?? "Interactive simulator"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Concept ko numbers ke saath khelkar samjhein.
                    </p>
                  </div>
                </div>
                <Button asChild size="sm">
                  <Link to={simHref}>
                    Open calculator <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}

          {lesson.misconceptions.length > 0 && (
            <SectionCard icon={AlertTriangle} title="Common misconceptions" tone="warning">
              <div className="space-y-3">
                {lesson.misconceptions.map((m) => (
                  <div key={m.myth} className="rounded-lg border border-border p-3">
                    <p className="text-sm font-medium text-destructive">Myth: {m.myth}</p>
                    <p className="mt-1 text-sm text-foreground/85">
                      <span className="font-medium text-success">Reality:</span> {m.truth}
                    </p>
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {lesson.prosCons && (
            <div className="grid gap-3 sm:grid-cols-2">
              <Card className="p-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-success">Advantages</p>
                <ul className="space-y-1 text-sm">
                  {lesson.prosCons.pros.map((p) => <li key={p} className="flex gap-2"><span className="text-success">+</span>{p}</li>)}
                </ul>
              </Card>
              <Card className="p-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-destructive">Disadvantages</p>
                <ul className="space-y-1 text-sm">
                  {lesson.prosCons.cons.map((c) => <li key={c} className="flex gap-2"><span className="text-destructive">−</span>{c}</li>)}
                </ul>
              </Card>
            </div>
          )}

          <SectionCard icon={Target} title="Practical application" tone="success">
            <p className="text-sm leading-relaxed text-foreground/90">{lesson.practical}</p>
          </SectionCard>

          <SectionCard icon={GraduationCap} title="Key takeaways">
            <ul className="space-y-2">
              {lesson.takeaways.map((t) => (
                <li key={t} className="flex gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </SectionCard>

          <div id="quiz" className="scroll-mt-20">
            <div className="mb-2 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-primary" />
              <h2 className="font-display text-lg font-semibold">Quiz — test your understanding</h2>
            </div>
            <QuizPlayer
              questions={lesson.quiz}
              title={lesson.title}
              lessonId={lesson.id}
            />
          </div>

          <SectionCard icon={ClipboardList} title="Practice assignment" tone="info">
            <p className="text-sm leading-relaxed text-foreground/90">{lesson.assignment}</p>
          </SectionCard>

          {lesson.references.length > 0 && (
            <SectionCard icon={ExternalLink} title="Recommended reading & official references">
              <ul className="space-y-2">
                {lesson.references.map((ref) => (
                  <li key={ref.title} className="text-sm">
                    {ref.url ? (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                      >
                        {ref.title}
                        <ExternalLink className="h-3 w-3" aria-hidden />
                      </a>
                    ) : (
                      <span className="font-medium">{ref.title}</span>
                    )}
                    <span className="text-muted-foreground"> — {ref.source}</span>
                    {ref.note && <span className="block text-xs text-muted-foreground">{ref.note}</span>}
                  </li>
                ))}
              </ul>
            </SectionCard>
          )}

          <Separator />

          <div className="flex items-center justify-between gap-2">
            {prev ? (
              <Button asChild variant="outline" className="min-w-0">
                <Link to={`/lessons/${prev.id}`}>
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  <span className="truncate">{prev.title}</span>
                </Link>
              </Button>
            ) : (
              <span />
            )}
            {next ? (
              <Button asChild variant="outline" className="min-w-0">
                <Link to={`/lessons/${next.id}`}>
                  <span className="truncate">{next.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </Button>
            ) : (
              <Button asChild>
                <Link to="/roadmap">Roadmap</Link>
              </Button>
            )}
          </div>

          <Disclaimer />
        </div>
      )}
    </div>
  );
}
