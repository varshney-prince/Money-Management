import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function Disclaimer({ className, compact = false }: { className?: string; compact?: boolean }) {
  if (compact) {
    return (
      <p className={cn("text-xs text-muted-foreground", className)}>
        Educational purpose only. Ye platform investment advice nahi hai. Investments
        mein capital loss ka risk hota hai. Tax/regulatory figures verify karein.
      </p>
    );
  }
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-lg border border-border bg-muted/50 p-4 text-xs text-muted-foreground",
        className,
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-info" aria-hidden />
      <p>
        <span className="font-medium text-foreground">Educational purpose only.</span> Money
        Mastery ek learning platform hai, financial advice nahi deta. Koi bhi return
        guaranteed nahi hai; investments mein capital loss ka risk hota hai. Tax aur
        regulatory numbers official sources se verify karein — unki effective date lesson
        aur fact registry mein di gayi hai.
      </p>
    </div>
  );
}
