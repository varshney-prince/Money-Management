import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { CommandPalette } from "./command-palette";
import { MobileNav } from "./mobile-nav";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useUiStore } from "@/stores/ui-store";
import { PageLoader } from "@/components/common/loading";
import { ErrorBoundary } from "@/components/common/error-boundary";

export function AppShell() {
  const mobileNavOpen = useUiStore((s) => s.mobileNavOpen);
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1">
          <div className="container-page py-6 lg:py-8">
            <ErrorBoundary>
              <Suspense fallback={<PageLoader />}>
                <Outlet />
              </Suspense>
            </ErrorBoundary>
          </div>
        </main>
        <footer className="border-t border-border py-4">
          <div className="container-page flex flex-col gap-1 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Money Mastery · Educational platform, not investment advice.</p>
            <p>Made for Indian learners · Hinglish · INR</p>
          </div>
        </footer>
      </div>

      <Dialog open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <DialogContent className="left-0 top-0 h-full w-72 max-w-[85vw] translate-x-0 translate-y-0 rounded-none rounded-r-xl border-l-0 p-4">
          <DialogTitle className="sr-only">Navigation</DialogTitle>
          <div className="mb-4 flex items-center gap-2 border-b border-border pb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-navy text-primary">
              <span className="font-display text-sm font-bold">M</span>
            </div>
            <span className="font-display text-sm font-semibold">Money Mastery</span>
          </div>
          <div className="overflow-y-auto">
            <MobileNav />
          </div>
        </DialogContent>
      </Dialog>

      <CommandPalette />
    </div>
  );
}
