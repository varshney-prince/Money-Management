import { useCallback, useEffect, useRef } from "react";
import { useProgressStore } from "@/stores/progress-store";

/**
 * Tracks active time on a lesson. Pauses when the tab is hidden and flushes
 * accumulated seconds every `flushEveryMs`. Adds to per-lesson time and the
 * global study log.
 */
export function useStudyTimer(lessonId: string, active = true) {
  const accumulated = useRef(0);
  const lastTick = useRef<number>(0);
  const setLessonTime = useProgressStore((s) => s.setLessonTime);
  const addStudySeconds = useProgressStore((s) => s.addStudySeconds);

  const flush = useCallback(() => {
    const seconds = Math.round(accumulated.current);
    if (seconds > 0) {
      setLessonTime(lessonId, seconds);
      addStudySeconds(seconds);
      accumulated.current = 0;
    }
  }, [lessonId, setLessonTime, addStudySeconds]);

  useEffect(() => {
    if (!active) return;
    lastTick.current = Date.now();
    const tick = () => {
      if (document.hidden) return;
      const now = Date.now();
      accumulated.current += (now - lastTick.current) / 1000;
      lastTick.current = now;
    };
    const interval = window.setInterval(tick, 1000);
    const onVisibility = () => {
      lastTick.current = Date.now();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      tick();
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
      flush();
    };
  }, [active, flush]);

  useEffect(() => {
    return () => flush();
  }, [flush]);
}
