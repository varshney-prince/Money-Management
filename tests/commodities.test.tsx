import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { CommodityCard } from "@/features/commodities/commodity-card";
import { CommodityRatesPage } from "@/features/commodities/commodity-rates-page";
import {
  buildCommoditySnapshot,
  buildFutureQuote,
  buildMetalQuotes,
  CACHE_TTL_MS,
  clearCommodityCache,
  deriveGoldPurities,
  fetchCommoditySnapshot,
  fetchUsdInr,
  FUTURES_CONFIG,
  isCacheFresh,
  readCommodityCache,
  usdPerOunceToInrPer10g,
  usdPerOunceToInrPerKg,
  usdPerPoundToInrPerKg,
  writeCommodityCache,
  type StandardBullionPayload,
} from "@/lib/api/commodities";

const FX = 92.5505;

const BULLION: StandardBullionPayload = {
  updated: "2026-12-13T17:13:20.330Z",
  metals: [
    {
      symbol: "XAU",
      name: "Gold",
      ask: 3746.88,
      bid: 3726.25,
      open: 3689.075,
      changeToday: { amount: 57.81, percent: 1.57 },
      changes: { "1w": -0.95, "1m": -4.03, "1y": -12.86 },
    },
    {
      symbol: "XAG",
      name: "Silver",
      ask: 43.971,
      bid: 43.739,
      open: 43.1755,
      changeToday: { amount: 0.8, percent: 1.84 },
      changes: { "1w": -3.43, "1m": -10.24, "1y": -29 },
    },
    {
      symbol: "XPT",
      name: "Platinum",
      ask: 1317,
      bid: 1297.7,
      open: 1321.575,
      changeToday: { amount: -4.58, percent: -0.35 },
      changes: { "1w": -4.64, "1m": -12.44, "1y": -24.89 },
    },
    {
      symbol: "XPD",
      name: "Palladium",
      ask: 922.6,
      bid: 907,
      open: 904.43,
      changeToday: { amount: 18.17, percent: 2.01 },
      changes: { "1w": -4.65, "1m": -8.74, "1y": -39.07 },
    },
  ],
};

const WTI_CONFIG = FUTURES_CONFIG.find((config) => config.id === "wti")!;

const WTI_CHART = {
  symbol: "CL=F",
  currency: "USD",
  regularMarketPrice: 77.2,
  timestamps: [1_797_000_000, 1_797_100_000, 1_797_200_000, 1_797_300_000],
  closes: [75, 76, 76.5, 77.2],
};

function response(body: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  clearCommodityCache();
});

describe("commodity unit conversions", () => {
  it("converts USD per troy ounce into INR per 10g and per kg", () => {
    expect(usdPerOunceToInrPer10g(3736.565, FX)).toBeCloseTo(111_184.02, 2);
    expect(usdPerOunceToInrPerKg(43.855, FX)).toBeCloseTo(130_493.52, 2);
    expect(usdPerPoundToInrPerKg(5.464, FX)).toBeCloseTo(1_114.87, 2);
  });

  it("derives 24K, 22K and 18K gold rates", () => {
    const purities = deriveGoldPurities(111_184.02);
    expect(purities.map((purity) => purity.label)).toEqual(["24K", "22K", "18K"]);
    expect(purities[0].per10Gram).toBeCloseTo(111_184.02, 2);
    expect(purities[1].per10Gram).toBeCloseTo(111_184.02 * (22 / 24), 2);
    expect(purities[2].perGram).toBeCloseTo(111_184.02 * 0.75 / 10, 2);
  });
});

describe("commodity payload mapping", () => {
  it("maps precious metals with INR prices and change history", () => {
    const quotes = buildMetalQuotes(BULLION, FX);
    expect(quotes).toHaveLength(4);

    const gold = quotes.find((quote) => quote.id === "gold")!;
    expect(gold.priceInr).toBeCloseTo(111_184.02, 2);
    expect(gold.unit).toBe("10g");
    expect(gold.changePercent).toBe(1.57);
    expect(gold.changePeriod).toBe("1D");
    expect(gold.changes?.map((change) => change.period)).toEqual(["1D", "1W", "1M", "1Y"]);

    const silver = quotes.find((quote) => quote.id === "silver")!;
    expect(silver.unit).toBe("kg");
    expect(silver.priceInr).toBeCloseTo(130_493.52, 2);
  });

  it("maps futures with sparkline and computed changes", () => {
    const quote = buildFutureQuote(WTI_CONFIG, WTI_CHART, FX);
    expect(quote.id).toBe("wti");
    expect(quote.priceInr).toBeCloseTo(77.2 * FX, 2);
    expect(quote.spark).toHaveLength(4);
    expect(quote.changePercent).toBeCloseTo(((77.2 - 76.5) / 76.5) * 100, 4);
    expect(quote.changes?.find((change) => change.period === "1M")?.percent).toBeCloseTo(
      ((77.2 - 75) / 75) * 100,
      4,
    );
    expect(quote.source).toBe("aurumrates");
  });

  it("builds a snapshot with gold purity, ratio and source order", () => {
    const snapshot = buildCommoditySnapshot({
      metals: BULLION,
      futures: [{ config: WTI_CONFIG, chart: WTI_CHART }],
      usdInr: FX,
      fetchedAt: "2026-12-13T18:00:00.000Z",
      staleSources: ["Brent Crude"],
    });
    expect(snapshot.quotes.map((quote) => quote.id)).toEqual([
      "gold",
      "silver",
      "platinum",
      "palladium",
      "wti",
    ]);
    expect(snapshot.goldPurities).toHaveLength(3);
    expect(snapshot.goldSilverRatio).toBeCloseTo(3736.565 / 43.855, 4);
    expect(snapshot.staleSources).toEqual(["Brent Crude"]);
  });
});

describe("commodity cache", () => {
  it("writes, reads and expires snapshots", () => {
    const snapshot = buildCommoditySnapshot({
      metals: BULLION,
      usdInr: FX,
      fetchedAt: "2026-12-13T18:00:00.000Z",
    });
    writeCommodityCache(snapshot);
    const cached = readCommodityCache();
    expect(cached?.quotes).toHaveLength(4);
    expect(isCacheFresh(cached!, Date.parse(snapshot.fetchedAt) + 1000)).toBe(true);
    expect(isCacheFresh(cached!, Date.parse(snapshot.fetchedAt) + CACHE_TTL_MS)).toBe(false);
  });

  it("ignores corrupt cache data", () => {
    window.localStorage.setItem("mm.commodities.snapshot.v1", "{not-json");
    expect(readCommodityCache()).toBeNull();
  });
});

describe("commodity network layer", () => {
  it("falls back to the daily FX endpoint when gold-api fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("gold-api.com")) return response({}, 500);
        return response({
          result: "success",
          time_last_update_utc: "Sun, 13 Dec 2026 00:02:32 +0000",
          rates: { INR: 92.42 },
        });
      }),
    );

    const fx = await fetchUsdInr();
    expect(fx.usdInr).toBe(92.42);
  });

  it("returns partial data when some futures fail", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("standardbullion.com")) return response(BULLION);
        if (url.includes("gold-api.com")) {
          return response({
            currency: "INR",
            exchangeRate: FX,
            price: 345_344,
            symbol: "XAU",
            updatedAt: "2026-12-13T17:10:29Z",
          });
        }
        if (url.includes("CL%3DF") || url.includes("CL=F")) return response(WTI_CHART);
        return response({}, 500);
      }),
    );

    const snapshot = await fetchCommoditySnapshot();
    expect(snapshot.quotes).toHaveLength(5);
    expect(snapshot.staleSources).toEqual(["Copper", "Brent Crude", "Natural Gas"]);
  });
});

describe("CommodityCard", () => {
  it("renders gold price, unit and change badge", () => {
    const gold = buildMetalQuotes(BULLION, FX).find((quote) => quote.id === "gold")!;
    render(<CommodityCard quote={gold} />);
    expect(screen.getByText("Gold")).toBeInTheDocument();
    expect(screen.getByText(/per 10g/i)).toBeInTheDocument();
    expect(screen.getByText("+1.57%")).toBeInTheDocument();
    expect(screen.getByText(/Updated/i)).toBeInTheDocument();
  });
});

describe("CommodityRatesPage", () => {
  it("shows a retry state when every source is unavailable", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => response({}, 500)),
    );

    render(
      <MemoryRouter>
        <CommodityRatesPage />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText("Live rates load nahi ho paye")).toBeInTheDocument();
    });
    expect(screen.getByRole("button", { name: /retry/i })).toBeInTheDocument();
  });
});
