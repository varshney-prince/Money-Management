import { useCallback, useEffect, useRef, useState } from "react";
import {
  fetchCommoditySnapshot,
  isCacheFresh,
  readCommodityCache,
  STALE_AFTER_MS,
  writeCommodityCache,
} from "@/lib/api/commodities";
import type { CommoditySnapshot } from "@/types/market";

const AUTO_REFRESH_MS = 5 * 60_000;
const MANUAL_COOLDOWN_MS = 60_000;

export interface CommodityQuotesState {
  snapshot: CommoditySnapshot | null;
  isLoading: boolean;
  isRefreshing: boolean;
  isStale: boolean;
  isOnline: boolean;
  error: string | null;
  refresh: () => void;
}

export function useCommodityQuotes(): CommodityQuotesState {
  const [snapshot, setSnapshot] = useState<CommoditySnapshot | null>(() => readCommodityCache());
  const [isLoading, setIsLoading] = useState(() => !readCommodityCache());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator === "undefined" ? true : navigator.onLine,
  );
  const [clock, setClock] = useState(() => Date.now());

  const mountedRef = useRef(true);
  const inFlightRef = useRef<AbortController | null>(null);
  const lastFetchedRef = useRef<number>(
    (() => {
      const cached = readCommodityCache();
      return cached ? Date.parse(cached.fetchedAt) : 0;
    })(),
  );
  const retryAtRef = useRef(0);
  const backoffRef = useRef(0);

  const load = useCallback(async (force = false) => {
    if (!mountedRef.current) return;
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError("Internet connection nahi hai. Cached rates dikh rahe hain.");
      setIsLoading(false);
      return;
    }

    const cached = readCommodityCache();
    if (!force && cached && isCacheFresh(cached)) {
      setSnapshot(cached);
      setIsLoading(false);
      return;
    }
    if (Date.now() < retryAtRef.current) return;
    if (inFlightRef.current) return;
    if (Date.now() - lastFetchedRef.current < MANUAL_COOLDOWN_MS) return;

    const controller = new AbortController();
    inFlightRef.current = controller;
    setIsRefreshing(true);
    setError(null);

    try {
      const next = await fetchCommoditySnapshot(controller.signal);
      if (!mountedRef.current) return;
      setSnapshot(next);
      writeCommodityCache(next);
      lastFetchedRef.current = Date.now();
      backoffRef.current = 0;
      retryAtRef.current = 0;
    } catch (cause) {
      if (!mountedRef.current || controller.signal.aborted) return;
      setError(cause instanceof Error ? cause.message : "Rates load nahi ho paye.");
      backoffRef.current = backoffRef.current
        ? Math.min(backoffRef.current * 2, 20 * 60_000)
        : 5 * 60_000;
      retryAtRef.current = Date.now() + backoffRef.current;
    } finally {
      if (inFlightRef.current === controller) inFlightRef.current = null;
      if (mountedRef.current) {
        setIsRefreshing(false);
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    const kickoff = window.setTimeout(() => {
      void load();
    }, 0);

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible" && navigator.onLine) {
        void load();
      }
    }, AUTO_REFRESH_MS);

    const clockInterval = window.setInterval(() => setClock(Date.now()), 60_000);

    const onVisibility = () => {
      if (document.visibilityState === "visible") void load();
    };
    const onOnline = () => {
      setIsOnline(true);
      retryAtRef.current = 0;
      void load(true);
    };
    const onOffline = () => setIsOnline(false);

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    return () => {
      mountedRef.current = false;
      window.clearTimeout(kickoff);
      window.clearInterval(interval);
      window.clearInterval(clockInterval);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
      inFlightRef.current?.abort();
      inFlightRef.current = null;
    };
  }, [load]);

  const refresh = useCallback(() => {
    retryAtRef.current = 0;
    void load(true);
  }, [load]);

  const fetchedAt = snapshot ? Date.parse(snapshot.fetchedAt) : Number.NaN;
  const isStale =
    snapshot !== null &&
    Number.isFinite(fetchedAt) &&
    clock - fetchedAt > STALE_AFTER_MS &&
    !isRefreshing;

  return { snapshot, isLoading, isRefreshing, isStale, isOnline, error, refresh };
}
