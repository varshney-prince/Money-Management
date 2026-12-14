import { useProgressStore } from "@/stores/progress-store";
import { useSettingsStore } from "@/stores/settings-store";
import { buildExportData } from "./export";
import { saveBackup } from "./backup";

let timer: ReturnType<typeof setTimeout> | null = null;

function scheduleBackup() {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    void saveBackup(buildExportData());
    timer = null;
  }, 15_000);
}

export function startAutoBackup() {
  const unsubProgress = useProgressStore.subscribe(scheduleBackup);
  const unsubSettings = useSettingsStore.subscribe(scheduleBackup);
  return () => {
    unsubProgress();
    unsubSettings();
    if (timer) clearTimeout(timer);
  };
}
