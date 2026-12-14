import { get, set } from "idb-keyval";
import type { ExportedProgress } from "@/types/progress";

const KEY = "money-mastery-backup";

export async function saveBackup(data: ExportedProgress) {
  try {
    await set(KEY, data);
  } catch {
    // IndexedDB unavailable — localStorage persistence still works.
  }
}

export async function loadBackup(): Promise<ExportedProgress | undefined> {
  try {
    return await get<ExportedProgress>(KEY);
  } catch {
    return undefined;
  }
}

export async function clearBackup() {
  try {
    await set(KEY, undefined);
  } catch {
    // ignore
  }
}
