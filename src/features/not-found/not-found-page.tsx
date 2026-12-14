import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
        <Compass className="h-7 w-7 text-primary" />
      </div>
      <p className="mt-4 font-display text-5xl font-bold tracking-tight">404</p>
      <h1 className="mt-1 font-display text-xl font-semibold">Ye page nahi mila</h1>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Ho sakta hai link purana ho ya address mein typo ho. Chalein wapas learning par.
      </p>
      <div className="mt-5 flex gap-2">
        <Button asChild>
          <Link to="/">Dashboard</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/lessons">All lessons</Link>
        </Button>
      </div>
    </div>
  );
}
