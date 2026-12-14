import Fuse from "fuse.js";
import { allLessons } from "@/content/lessons";
import { calculators } from "@/content/calculators/registry";
import { glossary, formulas } from "@/content/library";

export type SearchType = "lesson" | "calculator" | "term" | "formula";

export interface SearchItem {
  id: string;
  type: SearchType;
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
}

const lessonItems: SearchItem[] = allLessons.map((lesson) => ({
  id: `lesson-${lesson.id}`,
  type: "lesson",
  title: lesson.title,
  subtitle: lesson.subtitle,
  href: `/lessons/${lesson.id}`,
  keywords: [lesson.title, lesson.subtitle, lesson.tags.join(" "), lesson.definition]
    .join(" ")
    .toLowerCase(),
}));

const calculatorItems: SearchItem[] = calculators.map((calc) => ({
  id: `calc-${calc.slug}`,
  type: "calculator",
  title: calc.title,
  subtitle: calc.description,
  href: `/calculators/${calc.slug}`,
  keywords: [calc.title, calc.description, calc.category].join(" ").toLowerCase(),
}));

const glossaryItems: SearchItem[] = glossary.map((term) => ({
  id: `term-${term.term}`,
  type: "term",
  title: term.term,
  subtitle: term.definition,
  href: `/library?q=${encodeURIComponent(term.term)}`,
  keywords: [term.term, term.definition, term.category].join(" ").toLowerCase(),
}));

const formulaItems: SearchItem[] = formulas.map((f) => ({
  id: `formula-${f.name}`,
  type: "formula",
  title: f.name,
  subtitle: f.expression,
  href: `/library?q=${encodeURIComponent(f.name)}`,
  keywords: [f.name, f.explanation, f.category].join(" ").toLowerCase(),
}));

export const searchItems: SearchItem[] = [
  ...lessonItems,
  ...calculatorItems,
  ...glossaryItems,
  ...formulaItems,
];

const fuse = new Fuse(searchItems, {
  keys: [
    { name: "title", weight: 0.6 },
    { name: "subtitle", weight: 0.25 },
    { name: "keywords", weight: 0.15 },
  ],
  threshold: 0.38,
  ignoreLocation: true,
  minMatchCharLength: 2,
});

export function searchAll(query: string, limit = 12): SearchItem[] {
  const q = query.trim();
  if (q.length < 2) return [];
  return fuse.search(q, { limit }).map((result) => result.item);
}

export const typeLabels: Record<SearchType, string> = {
  lesson: "Lesson",
  calculator: "Calculator",
  term: "Glossary",
  formula: "Formula",
};
