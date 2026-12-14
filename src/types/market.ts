export type CommodityId =
  | "gold"
  | "silver"
  | "platinum"
  | "palladium"
  | "copper"
  | "wti"
  | "brent"
  | "natgas";

export type CommodityCategory = "precious" | "base" | "energy";

export type ChangePeriod = "1D" | "1W" | "1M" | "1Y";

export interface CommodityChange {
  period: ChangePeriod;
  percent: number;
}

export interface CommoditySparkPoint {
  t: number;
  v: number;
}

export interface GoldPurity {
  label: "24K" | "22K" | "18K";
  purity: string;
  perGram: number;
  per10Gram: number;
}

export type CommoditySource = "standardbullion" | "gold-api" | "aurumrates";

export interface CommodityQuote {
  id: CommodityId;
  name: string;
  symbol: string;
  category: CommodityCategory;
  priceUsd: number;
  usdUnit: string;
  priceInr: number;
  unit: string;
  changePercent?: number;
  changePeriod?: ChangePeriod;
  changes?: CommodityChange[];
  spark?: CommoditySparkPoint[];
  source: CommoditySource;
  updatedAt: string;
  note?: string;
}

export interface CommoditySnapshot {
  quotes: CommodityQuote[];
  usdInr: number;
  goldPurities?: GoldPurity[];
  goldSilverRatio?: number;
  fetchedAt: string;
  staleSources?: string[];
}
