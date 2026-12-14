import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookMarked,
  ExternalLink,
  FunctionSquare,
  HelpCircle,
  Library,
  Search,
  ShieldAlert,
} from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  bookRecommendations,
  faqs,
  formulas,
  glossary,
  officialResources,
  scamWarnings,
} from "@/content/library";
import { EmptyState } from "@/components/common/empty-state";

export function LibraryPage() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filteredGlossary = useMemo(
    () =>
      q
        ? glossary.filter(
            (g) => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q),
          )
        : glossary,
    [q],
  );
  const filteredFormulas = useMemo(
    () =>
      q
        ? formulas.filter(
            (f) => f.name.toLowerCase().includes(q) || f.explanation.toLowerCase().includes(q),
          )
        : formulas,
    [q],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Knowledge Library"
        title="Reference, glossary aur safety"
        description="Ek jagah par key definitions, formulas, scam red-flags, official resources aur FAQs."
      />

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search glossary & formulas…"
          className="pl-9"
          aria-label="Search library"
        />
      </div>

      <Tabs defaultValue="glossary">
        <TabsList className="h-auto flex-wrap justify-start">
          <TabsTrigger value="glossary"><Library className="h-3.5 w-3.5" /> Glossary</TabsTrigger>
          <TabsTrigger value="formulas"><FunctionSquare className="h-3.5 w-3.5" /> Formulas</TabsTrigger>
          <TabsTrigger value="scams"><ShieldAlert className="h-3.5 w-3.5" /> Scam alerts</TabsTrigger>
          <TabsTrigger value="resources"><ExternalLink className="h-3.5 w-3.5" /> Resources</TabsTrigger>
          <TabsTrigger value="books"><BookMarked className="h-3.5 w-3.5" /> Books</TabsTrigger>
          <TabsTrigger value="faq"><HelpCircle className="h-3.5 w-3.5" /> FAQ</TabsTrigger>
        </TabsList>

        <TabsContent value="glossary" className="mt-4">
          {filteredGlossary.length === 0 ? (
            <EmptyState icon={Library} title="Koi term nahi mila" description="Search change karein." />
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              {filteredGlossary.map((g) => (
                <Card key={g.term} className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-semibold">{g.term}</p>
                    <Badge variant="secondary" className="text-[10px]">{g.category}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{g.definition}</p>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="formulas" className="mt-4">
          <div className="grid gap-2 sm:grid-cols-2">
            {filteredFormulas.map((f) => (
              <Card key={f.name} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-semibold">{f.name}</p>
                  <Badge variant="outline" className="text-[10px]">{f.category}</Badge>
                </div>
                <p className="mt-2 overflow-x-auto rounded-md bg-muted/50 p-2 font-mono text-xs text-primary">
                  {f.expression}
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">{f.explanation}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="scams" className="mt-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {scamWarnings.map((scam) => (
              <Card key={scam.title} className="border-warning/30">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <AlertTriangle className="h-4 w-4 text-warning" /> {scam.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{scam.description}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {scam.redFlags.map((flag) => (
                      <Badge key={flag} variant="warning" className="text-[10px]">{flag}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card className="mt-3 border-destructive/30 bg-destructive/5 p-4">
            <p className="text-sm font-medium text-destructive">Report fraud</p>
            <p className="mt-1 text-xs text-muted-foreground">
              SEBI SCORES, RBI ODR ya cybercrime.gov.in par report karein. Kisi ko bhi OTP, PIN ya
              password share na karein.
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="mt-4">
          <div className="grid gap-2 sm:grid-cols-2">
            {officialResources.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-xl border border-border p-4 transition-colors hover:border-primary/40 hover:bg-primary/[0.03]"
              >
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium">{r.title}</p>
                  <p className="text-xs text-muted-foreground">{r.description}</p>
                </div>
              </a>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="books" className="mt-4">
          <div className="grid gap-2 sm:grid-cols-2">
            {bookRecommendations.map((b) => (
              <Card key={b.title} className="p-4">
                <p className="text-sm font-semibold">{b.title}</p>
                <p className="text-xs text-muted-foreground">by {b.author}</p>
                <p className="mt-1.5 text-sm">{b.note}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="faq" className="mt-4">
          <Accordion type="single" collapsible className="rounded-xl border border-border px-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.question} value={`faq-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TabsContent>
      </Tabs>
    </div>
  );
}
