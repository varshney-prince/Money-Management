import { useState } from "react";
import { CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import type { QuizQuestion } from "@/types/content";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProgressStore } from "@/stores/progress-store";
import { cn } from "@/lib/utils";
import { formatPctValue } from "@/lib/format";

interface AnswerState {
  correct: boolean;
  given: string;
}

function isNumericCorrect(value: number, answer: number, tolerance?: number) {
  const tol = tolerance ?? Math.max(0.01, Math.abs(answer) * 0.02);
  return Math.abs(value - answer) <= tol;
}

export function QuizPlayer({
  questions,
  title,
  lessonId,
  onComplete,
}: {
  questions: QuizQuestion[];
  title: string;
  lessonId?: string;
  onComplete?: (score: number, total: number) => void;
}) {
  const recordQuizAttempt = useProgressStore((s) => s.recordQuizAttempt);
  const [index, setIndex] = useState(0);
  const [checked, setChecked] = useState(false);
  const [selected, setSelected] = useState<string>("");
  const [numericValue, setNumericValue] = useState<string>("");
  const [matchValues, setMatchValues] = useState<Record<number, string>>({});
  const [answers, setAnswers] = useState<AnswerState[]>([]);
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const total = questions.length;

  if (total === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
        Is lesson ke quiz questions abhi author kiye ja rahe hain.
      </p>
    );
  }

  const reset = () => {
    setIndex(0);
    setChecked(false);
    setSelected("");
    setNumericValue("");
    setMatchValues({});
    setAnswers([]);
    setFinished(false);
  };

  const evaluate = (): AnswerState => {
    if (question.type === "mcq" || question.type === "scenario") {
      return {
        correct: selected === question.correctOptionId,
        given: question.options.find((o) => o.id === selected)?.text ?? "—",
      };
    }
    if (question.type === "truefalse") {
      return { correct: selected === String(question.answer), given: selected };
    }
    if (question.type === "numeric") {
      const value = Number(numericValue);
      return {
        correct: isNumericCorrect(value, question.answer, question.tolerance),
        given: numericValue,
      };
    }
    const allCorrect = question.pairs.every(
      (pair, i) => matchValues[i] === pair.right,
    );
    return {
      correct: allCorrect,
      given: Object.values(matchValues).join(", "),
    };
  };

  const canCheck =
    question.type === "numeric"
      ? numericValue.trim() !== ""
      : question.type === "match"
        ? Object.keys(matchValues).length === question.pairs.length
        : selected !== "";

  const check = () => {
    const result = evaluate();
    setAnswers((prev) => [...prev, result]);
    setChecked(true);
  };

  const next = () => {
    if (index + 1 >= total) {
      const score = answers.filter((a) => a.correct).length;
      const finalScore = score;
      recordQuizAttempt({
        lessonId,
        quizTitle: title,
        score: finalScore,
        total,
        answers: questions.map((q, i) => ({
          questionId: q.id,
          topic: q.topic,
          correct: answers[i]?.correct ?? false,
          given: answers[i]?.given ?? "",
        })),
      });
      onComplete?.(finalScore, total);
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setChecked(false);
    setSelected("");
    setNumericValue("");
    setMatchValues({});
  };

  const score = answers.filter((a) => a.correct).length;
  const currentAnswer = checked ? answers[answers.length - 1] : undefined;

  if (finished) {
    const pct = (score / total) * 100;
    return (
      <Card className="p-5">
        <div className="flex flex-col items-center text-center">
          <div
            className={cn(
              "mb-3 flex h-14 w-14 items-center justify-center rounded-full",
              pct >= 70 ? "bg-success/12 text-success" : "bg-warning/15 text-warning",
            )}
          >
            <Trophy className="h-7 w-7" />
          </div>
          <h3 className="font-display text-lg font-semibold">
            {pct >= 70 ? "Shabaash! Solid understanding." : "Achha attempt — thoda aur practice."}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Score: {score}/{total} ({formatPctValue(pct, 0)})
          </p>
        </div>
        <ul className="mt-4 space-y-2">
          {questions.map((q, i) => {
            const a = answers[i];
            return (
              <li
                key={q.id}
                className={cn(
                  "flex items-start gap-2 rounded-lg border p-3 text-sm",
                  a?.correct
                    ? "border-success/25 bg-success/5"
                    : "border-destructive/25 bg-destructive/5",
                )}
              >
                {a?.correct ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                )}
                <div>
                  <p className="font-medium">{q.question}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{q.explanation}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <Button className="mt-4 w-full" variant="outline" onClick={reset}>
          <RotateCcw className="h-4 w-4" /> Retry quiz
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Question {index + 1} of {total}</Badge>
          <Badge variant="outline">{question.difficulty}</Badge>
          <Badge variant="info">{question.topic}</Badge>
        </div>
        <span className="text-xs text-muted-foreground">{score} correct</span>
      </div>
      <Progress value={((index + (checked ? 1 : 0)) / total) * 100} className="mb-4" />

      <p className="text-base font-medium text-pretty">{question.question}</p>

      <div className="mt-4 space-y-2">
        {(question.type === "mcq" || question.type === "scenario") &&
          question.options.map((option) => {
            const state = checked
              ? option.id === question.correctOptionId
                ? "correct"
                : option.id === selected
                  ? "wrong"
                  : "idle"
              : option.id === selected
                ? "selected"
                : "idle";
            return (
              <button
                key={option.id}
                type="button"
                disabled={checked}
                onClick={() => setSelected(option.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition-colors",
                  state === "correct" && "border-success bg-success/10",
                  state === "wrong" && "border-destructive bg-destructive/10",
                  state === "selected" && "border-primary bg-primary/5",
                  state === "idle" && "border-border hover:bg-muted",
                )}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-xs font-medium">
                  {option.id.toUpperCase()}
                </span>
                {option.text}
              </button>
            );
          })}

        {question.type === "truefalse" &&
          [
            { value: "true", label: "True" },
            { value: "false", label: "False" },
          ].map((option) => {
            const correct = String(question.answer) === option.value;
            const state = checked
              ? correct
                ? "correct"
                : selected === option.value
                  ? "wrong"
                  : "idle"
              : selected === option.value
                ? "selected"
                : "idle";
            return (
              <button
                key={option.value}
                type="button"
                disabled={checked}
                onClick={() => setSelected(option.value)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition-colors",
                  state === "correct" && "border-success bg-success/10",
                  state === "wrong" && "border-destructive bg-destructive/10",
                  state === "selected" && "border-primary bg-primary/5",
                  state === "idle" && "border-border hover:bg-muted",
                )}
              >
                {option.label}
              </button>
            );
          })}

        {question.type === "numeric" && (
          <div>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                inputMode="decimal"
                value={numericValue}
                disabled={checked}
                onChange={(e) => setNumericValue(e.target.value)}
                placeholder="Apna answer likhein"
                aria-label="Numeric answer"
              />
              {question.unit && (
                <span className="text-sm text-muted-foreground">{question.unit}</span>
              )}
            </div>
          </div>
        )}

        {question.type === "match" && (
          <div className="space-y-2">
            {question.pairs.map((pair, i) => (
              <div key={pair.left} className="flex flex-col gap-1.5 sm:flex-row sm:items-center">
                <span className="min-w-32 text-sm font-medium">{pair.left}</span>
                <Select
                  value={matchValues[i] ?? ""}
                  onValueChange={(v) => setMatchValues((prev) => ({ ...prev, [i]: v }))}
                  disabled={checked}
                >
                  <SelectTrigger className="sm:flex-1">
                    <SelectValue placeholder="Match chunein" />
                  </SelectTrigger>
                  <SelectContent>
                    {question.pairs.map((p) => (
                      <SelectItem key={p.right} value={p.right}>
                        {p.right}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        )}
      </div>

      {checked && currentAnswer && (
        <div
          className={cn(
            "mt-4 rounded-lg border p-3 text-sm",
            currentAnswer.correct
              ? "border-success/30 bg-success/5"
              : "border-destructive/30 bg-destructive/5",
          )}
        >
          <p className="flex items-center gap-1.5 font-medium">
            {currentAnswer.correct ? (
              <CheckCircle2 className="h-4 w-4 text-success" />
            ) : (
              <XCircle className="h-4 w-4 text-destructive" />
            )}
            {currentAnswer.correct ? "Sahi jawaab!" : "Thoda galat — samjhiye kyun:"}
          </p>
          <p className="mt-1 text-muted-foreground">{question.explanation}</p>
        </div>
      )}

      <div className="mt-4 flex justify-end">
        {!checked ? (
          <Button onClick={check} disabled={!canCheck}>
            Check answer
          </Button>
        ) : (
          <Button onClick={next}>
            {index + 1 >= total ? "See results" : "Next question"}
          </Button>
        )}
      </div>
    </Card>
  );
}
