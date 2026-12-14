import {
  Bookmark,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Gem,
  Layers,
  LayoutDashboard,
  Library,
  Map,
  Scale,
  Settings,
  StickyNote,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  description?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    title: "Learn",
    items: [
      { label: "Dashboard", to: "/", icon: LayoutDashboard, description: "Aapka overview" },
      { label: "Learning Roadmap", to: "/roadmap", icon: Map, description: "6-phase plan" },
      { label: "All Lessons", to: "/lessons", icon: BookOpen, description: "Curriculum" },
    ],
  },
  {
    title: "Practice",
    items: [
      { label: "Calculator Lab", to: "/calculators", icon: Calculator, description: "30+ calculators" },
      { label: "Investment Simulator", to: "/simulator", icon: TrendingUp, description: "Virtual portfolio" },
      { label: "Goal Planner", to: "/planner", icon: Target, description: "Financial plan" },
      { label: "Comparison Tool", to: "/compare", icon: Scale, description: "Compare instruments" },
      { label: "Quizzes & Exams", to: "/quizzes", icon: ClipboardCheck, description: "Test yourself" },
      { label: "Flashcards", to: "/flashcards", icon: Layers, description: "Spaced repetition" },
    ],
  },
  {
    title: "Reference",
    items: [
      { label: "Knowledge Library", to: "/library", icon: Library, description: "Glossary & formulas" },
      { label: "Commodity Rates", to: "/commodities", icon: Gem, description: "Live gold, oil & more" },
      { label: "My Notes", to: "/notes", icon: StickyNote, description: "Your notes" },
      { label: "Bookmarks", to: "/bookmarks", icon: Bookmark, description: "Saved lessons" },
      { label: "Settings", to: "/settings", icon: Settings, description: "Preferences" },
    ],
  },
];

export const flatNav: NavItem[] = navGroups.flatMap((group) => group.items);
