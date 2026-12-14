import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalculatorRunner } from "./calculator-runner";
import { calculators, getCalculator } from "@/content/calculators/registry";
import { getLesson } from "@/content/lessons";

export function CalculatorDetailPage() {
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const calc = getCalculator(slug);

  if (!calc) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg font-medium">Calculator nahi mila</p>
        <Button className="mt-4" onClick={() => navigate("/calculators")}>
          <ArrowLeft className="h-4 w-4" /> Calculator Lab
        </Button>
      </div>
    );
  }

  const related = calc.relatedLesson ? getLesson(calc.relatedLesson) : undefined;
  const sameCategory = calculators
    .filter((c) => c.category === calc.category && c.id !== calc.id)
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link to="/calculators" className="hover:text-foreground">Calculator Lab</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{calc.title}</span>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{calc.category}</Badge>
          {related && (
            <Link to={`/lessons/${related.id}`} className="text-xs text-primary hover:underline">
              Related lesson: {related.title}
            </Link>
          )}
        </div>
        <PageHeader title={calc.title} description={calc.description} />
      </div>

      <CalculatorRunner calc={calc} />

      {sameCategory.length > 0 && (
        <div>
          <h2 className="mb-2 font-display text-sm font-semibold">More {calc.category} calculators</h2>
          <div className="flex flex-wrap gap-2">
            {sameCategory.map((c) => (
              <Button key={c.id} asChild variant="outline" size="sm">
                <Link to={`/calculators/${c.slug}`}>{c.title}</Link>
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
