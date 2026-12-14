import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Banknote,
  Calculator,
  Coins,
  CreditCard,
  Landmark,
  Percent,
  PiggyBank,
  Search,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/common/empty-state";
import { calculators, calculatorCategories } from "@/content/calculators/registry";
import { Disclaimer } from "@/components/common/disclaimer";

const iconMap: Record<string, typeof Calculator> = {
  percent: Percent,
  coins: Coins,
  trending: TrendingUp,
  bank: Landmark,
  home: Landmark,
  credit: CreditCard,
  piggy: PiggyBank,
  wallet: Wallet,
  shield: ShieldCheck,
  banknote: Banknote,
};

export function CalculatorsPage() {
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    let list = calculators;
    if (category !== "all") list = list.filter((c) => c.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q),
      );
    }
    return list;
  }, [category, query]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Calculator Lab"
        title="Har financial decision, numbers ke saath"
        description="31 interactive calculators — savings, loans, investing, retirement, tax aur analysis. Sab kuch aapke browser mein, koi data upload nahi hota."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList className="h-auto flex-wrap justify-start">
            <TabsTrigger value="all">All ({calculators.length})</TabsTrigger>
            {calculatorCategories.map((c) => (
              <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators…"
            className="pl-9"
            aria-label="Search calculators"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Calculator} title="Koi calculator nahi mila" description="Filter ya search change karein." />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((calc) => {
            const Icon = iconMap[calc.icon] ?? Calculator;
            return (
              <Link key={calc.id} to={`/calculators/${calc.slug}`} className="group">
                <Card className="h-full transition-colors group-hover:border-primary/50 group-hover:bg-primary/[0.03]">
                  <CardContent className="flex h-full flex-col p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-4.5 w-4.5 text-primary" aria-hidden />
                      </span>
                      <Badge variant="secondary" className="text-[10px]">{calc.category}</Badge>
                    </div>
                    <p className="font-display text-sm font-semibold leading-snug group-hover:text-primary">
                      {calc.title}
                    </p>
                    <p className="mt-1 line-clamp-2 flex-1 text-xs text-muted-foreground">
                      {calc.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-primary">
                      Open calculator <ArrowRight className="h-3 w-3" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}

      <Disclaimer />
    </div>
  );
}
