import { useEffect, useMemo, useState } from "react";
import { Check, Layers, RotateCcw, Shuffle, X } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { glossary } from "@/content/library";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "money-mastery-flashcards-v1";
const categories = ["all", ...Array.from(new Set(glossary.map((g) => g.category)))];

function loadKnown(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function seededShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let state = seed + 1;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    state = (state * 1664525 + 1013904223) % 4294967296;
    const j = state % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function FlashcardsPage() {
  const [category, setCategory] = useState("all");
  const [known, setKnown] = useState<string[]>(loadKnown);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seed, setSeed] = useState(0);

  const cards = useMemo(() => {
    const base = category === "all" ? glossary : glossary.filter((g) => g.category === category);
    if (seed === 0) return base;
    return seededShuffle(base, seed);
  }, [category, seed]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(known));
    } catch {
      // Storage may be unavailable (private mode); flashcards still work in-memory.
    }
  }, [known]);

  const card = cards[index];
  const knownInDeck = cards.filter((c) => known.includes(c.term)).length;
  const finished = index >= cards.length;

  const shuffle = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setFlipped(false);
  };

  const mark = (know: boolean) => {
    if (!card) return;
    setKnown((prev) =>
      know
        ? Array.from(new Set([...prev, card.term]))
        : prev.filter((t) => t !== card.term),
    );
    setFlipped(false);
    setIndex((i) => i + 1);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Flashcards"
        title="Spaced revision, 2 minute mein"
        description="Glossary terms ko flashcards ki tarah revise karein. Jo aapko aata hai mark karein — progress browser mein save hota hai."
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={category} onValueChange={(value) => {
          setCategory(value);
          setIndex(0);
          setFlipped(false);
        }}>
          <TabsList className="h-auto flex-wrap justify-start">
            {categories.map((c) => (
              <TabsTrigger key={c} value={c}>{c === "all" ? "All" : c}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <Button variant="outline" size="sm" onClick={shuffle}>
          <Shuffle className="h-4 w-4" /> Shuffle
        </Button>
      </div>

      <div className="mx-auto max-w-xl space-y-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{finished ? "Deck complete" : `Card ${index + 1} of ${cards.length}`}</span>
          <span>{knownInDeck} known · {cards.length - knownInDeck} to review</span>
        </div>
        <Progress value={cards.length ? (index / cards.length) * 100 : 0} className="h-1.5" />

        {finished ? (
          <Card className="p-8 text-center">
            <Layers className="mx-auto h-8 w-8 text-primary" />
            <h2 className="mt-3 font-display text-xl font-semibold">Deck complete!</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {knownInDeck} of {cards.length} terms marked as known.
            </p>
            <div className="mt-4 flex justify-center gap-2">
              <Button onClick={() => { setIndex(0); setFlipped(false); }}>
                <RotateCcw className="h-4 w-4" /> Review again
              </Button>
              <Button variant="outline" onClick={shuffle}>
                <Shuffle className="h-4 w-4" /> Shuffle
              </Button>
            </div>
          </Card>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="group relative block h-64 w-full [perspective:1200px]"
              aria-label={flipped ? "Show term" : "Show definition"}
            >
              <div
                className={cn(
                  "relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]",
                  flipped && "[transform:rotateY(180deg)]",
                )}
              >
                <Card className="absolute inset-0 flex flex-col items-center justify-center p-6 [backface-visibility:hidden]">
                  <Badge variant="secondary" className="mb-3">{card.category}</Badge>
                  <p className="text-center font-display text-2xl font-semibold">{card.term}</p>
                  <p className="mt-4 text-xs text-muted-foreground">Tap to reveal definition</p>
                </Card>
                <Card className="absolute inset-0 flex flex-col items-center justify-center overflow-auto p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <Badge variant="secondary" className="mb-3">{card.term}</Badge>
                  <p className="text-center text-base leading-relaxed text-foreground/90">{card.definition}</p>
                </Card>
              </div>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="border-destructive/30 text-destructive hover:bg-destructive/10" onClick={() => mark(false)}>
                <X className="h-4 w-4" /> Needs review
              </Button>
              <Button className="bg-success text-success-foreground hover:bg-success/90" onClick={() => mark(true)}>
                <Check className="h-4 w-4" /> I know this
              </Button>
            </div>
            <p className="text-center text-xs text-muted-foreground">
              {known.includes(card.term) ? "Pehle mark kiya hua hai." : "Naya card."} Revision ke liye shuffle karein.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
