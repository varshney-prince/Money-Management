import { useRef, useState } from "react";
import {
  Database,
  Download,
  Moon,
  RotateCcw,
  Settings2,
  Sun,
  Upload,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useSettingsStore } from "@/stores/settings-store";
import { useProgressStore } from "@/stores/progress-store";
import { buildExportData, downloadProgress, importProgressFromFile } from "@/lib/storage/export";
import { saveBackup } from "@/lib/storage/backup";
import type { AppSettings } from "@/types/progress";
import { cn } from "@/lib/utils";

export function SettingsPage() {
  const settings = useSettingsStore();
  const progress = useProgressStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [importing, setImporting] = useState(false);

  const themes: { value: AppSettings["theme"]; label: string; icon: typeof Sun }[] = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Settings2 },
  ];

  const handleExport = () => {
    downloadProgress();
    toast.success("Progress downloaded", { description: "JSON file aapke Downloads mein hai." });
  };

  const handleImport = async (file: File) => {
    setImporting(true);
    try {
      await importProgressFromFile(file);
      toast.success("Progress imported");
    } catch (error) {
      toast.error("Import failed", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
    } finally {
      setImporting(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        eyebrow="Settings"
        title="Apna experience customize karein"
        description="Theme, study goal aur data — sab local, koi account nahi."
      />

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base"><User className="h-4 w-4 text-primary" /> Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Label htmlFor="name">Display name (optional)</Label>
          <Input
            id="name"
            value={settings.name}
            onChange={(e) => settings.setName(e.target.value)}
            placeholder="Aapka naam"
            className="max-w-sm"
          />
          <p className="text-xs text-muted-foreground">Dashboard greeting mein use hoga. Koi server par nahi jaata.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base"><Sun className="h-4 w-4 text-primary" /> Appearance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Theme</Label>
            <div className="flex gap-2">
              {themes.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => settings.setTheme(t.value)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors",
                    settings.theme === t.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:bg-muted",
                  )}
                >
                  <t.icon className="h-4 w-4" /> {t.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Reduce motion</p>
              <p className="text-xs text-muted-foreground">Animations kam karein.</p>
            </div>
            <Switch checked={settings.reducedMotion} onCheckedChange={settings.setReducedMotion} />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Collapse sidebar</p>
              <p className="text-xs text-muted-foreground">Desktop par zyada content space.</p>
            </div>
            <Switch checked={settings.sidebarCollapsed} onCheckedChange={settings.setSidebarCollapsed} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base"><Settings2 className="h-4 w-4 text-primary" /> Study</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Label htmlFor="goal">Daily study goal (minutes)</Label>
          <div className="flex items-center gap-3">
            <Input
              id="goal"
              type="number"
              min={5}
              max={240}
              step={5}
              value={progress.dailyGoalMinutes}
              onChange={(e) => progress.setDailyGoal(Number(e.target.value))}
              className="w-28"
            />
            <span className="text-sm text-muted-foreground">min / day</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base"><Database className="h-4 w-4 text-primary" /> Your data</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Progress browser ki localStorage mein hai, aur ek copy IndexedDB mein backup hoti hai. Kabhi
            bhi JSON export karke safely rakh sakte hain.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={handleExport}>
              <Download className="h-4 w-4" /> Export JSON
            </Button>
            <Button variant="outline" onClick={() => fileRef.current?.click()} disabled={importing}>
              <Upload className="h-4 w-4" /> {importing ? "Importing…" : "Import JSON"}
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleImport(file);
              }}
            />
            <Button
              variant="outline"
              onClick={async () => {
                await saveBackup(buildExportData());
                toast.success("Backup saved to IndexedDB");
              }}
            >
              <Database className="h-4 w-4" /> Save backup
            </Button>
          </div>

          <Separator />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">Reset progress</p>
              <p className="text-xs text-muted-foreground">Lessons, quizzes, notes, bookmarks — sab clear ho jayega.</p>
            </div>
            <Button
              variant="destructive"
              onClick={() => {
                if (window.confirm("Pakka reset karna hai? Ye undo nahi hoga.")) {
                  progress.resetProgress();
                  toast.success("Progress reset");
                }
              }}
            >
              <RotateCcw className="h-4 w-4" /> Reset progress
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">Reset settings</p>
              <p className="text-xs text-muted-foreground">Theme aur preferences default par.</p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                settings.resetSettings();
                toast.success("Settings reset");
              }}
            >
              <RotateCcw className="h-4 w-4" /> Reset settings
            </Button>
          </div>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground">
        Money Mastery · Educational only · v1.0
      </p>
    </div>
  );
}
