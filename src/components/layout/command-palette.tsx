import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Calculator, Hash, Search, Sigma } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useUiStore } from "@/stores/ui-store";
import { searchAll, typeLabels, type SearchItem, type SearchType } from "@/lib/search";
import { cn } from "@/lib/utils";

const typeIcon: Record<SearchType, typeof BookOpen> = {
  lesson: BookOpen,
  calculator: Calculator,
  term: Hash,
  formula: Sigma,
};

const quickLinks: SearchItem[] = [
  {
    id: "quick-roadmap",
    type: "lesson",
    title: "Learning Roadmap",
    subtitle: "6-phase curriculum overview",
    href: "/roadmap",
    keywords: "",
  },
  {
    id: "quick-calc",
    type: "calculator",
    title: "Calculator Lab",
    subtitle: "30+ financial calculators",
    href: "/calculators",
    keywords: "",
  },
  {
    id: "quick-planner",
    type: "calculator",
    title: "Goal Planner",
    subtitle: "Plan your financial goals",
    href: "/planner",
    keywords: "",
  },
];

export function CommandPalette() {
  const open = useUiStore((s) => s.commandOpen);
  const setOpen = useUiStore((s) => s.setCommandOpen);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!useUiStore.getState().commandOpen);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setOpen]);

  const handleOpenChange = (value: boolean) => {
    setOpen(value);
    if (!value) {
      setQuery("");
      setActive(0);
    }
  };

  const results = useMemo(() => {
    if (query.trim().length < 2) return quickLinks;
    return searchAll(query, 14);
  }, [query]);

  const go = (item: SearchItem) => {
    setOpen(false);
    navigate(item.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = results[active];
      if (item) go(item);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="top-[18%] max-w-xl translate-y-0 gap-0 p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Search</DialogTitle>
          <DialogDescription>Search lessons, calculators and glossary terms</DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2 border-b border-border px-4">
          <Search className="h-4 w-4 text-muted-foreground" aria-hidden />
          <Input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Lessons, calculators, formulas search karein…"
            className="h-12 border-0 bg-transparent shadow-none focus-visible:ring-0"
            aria-label="Search lessons, calculators and glossary"
          />
          <kbd className="hidden rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground sm:block">
            ESC
          </kbd>
        </div>
        <div ref={listRef} className="max-h-[50vh] overflow-y-auto p-2 scrollbar-thin">
          {results.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              "{query}" ke liye kuch nahi mila. Doosra term try karein.
            </p>
          ) : (
            <ul role="listbox" aria-label="Search results">
              {results.map((item, index) => {
                const Icon = typeIcon[item.type];
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={index === active}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => go(item)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors",
                        index === active ? "bg-accent text-accent-foreground" : "hover:bg-muted",
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{item.title}</span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {item.subtitle}
                        </span>
                      </span>
                      <span className="shrink-0 text-[10px] uppercase tracking-wide text-muted-foreground">
                        {typeLabels[item.type]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <div className="flex items-center justify-between border-t border-border px-4 py-2 text-[11px] text-muted-foreground">
          <span>↑↓ navigate · Enter open</span>
          <span>Ctrl/⌘ + K</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
