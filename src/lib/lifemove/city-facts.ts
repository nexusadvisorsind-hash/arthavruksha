import { AREAS, HUBS, HOME_SQFT, DATA_AS_OF, type AreaRow, type City } from "./data";
import { emiFor, LOAN_ASSUMPTIONS } from "./score";

const mid = (a: number, b: number) => (a + b) / 2;

/** Asking price of the typical home divided by a year's middle rent: how many years of rent equal the price. */
export const priceToRent = (a: AreaRow, city: City) => (mid(a.psfLow, a.psfHigh) * HOME_SQFT[city]) / (12 * mid(a.rentLow, a.rentHigh));
export const inr = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(n));
export const rs = (n: number) => `₹${inr(n)}`;
export const rentRange = (a: AreaRow) => `${rs(a.rentLow)}–${rs(a.rentHigh)}`;
export const areasOf = (city: City) => AREAS.filter((a) => a.city === city);

export function zonesOf(city: City) {
  const zones = new Map<string, AreaRow[]>();
  for (const a of areasOf(city)) zones.set(a.zone, [...(zones.get(a.zone) ?? []), a]);
  return [...zones.entries()].map(([zone, rows]) => ({ zone, rows }));
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/** Facts that feed the page copy and FAQ answers. Every number comes from the dataset, so copy and table cannot disagree. */
export function cityFacts(city: City) {
  const rows = areasOf(city);
  const byRent = [...rows].sort((a, b) => mid(a.rentLow, a.rentHigh) - mid(b.rentLow, b.rentHigh));
  const cheapest = byRent[0];
  const dearest = byRent[byRent.length - 1];
  const medianRent = median(rows.map((a) => mid(a.rentLow, a.rentHigh)));
  const hubs = HUBS[city];
  const nearest = hubs.map((hub, i) => ({
    hub,
    areas: [...rows].sort((a, b) => a.commute[i] - b.commute[i] || mid(a.rentLow, a.rentHigh) - mid(b.rentLow, b.rentHigh)).slice(0, 4),
    within25: rows.filter((a) => a.commute[i] <= 25).sort((a, b) => a.commute[i] - b.commute[i]),
    within35: rows.filter((a) => a.commute[i] <= 35),
    index: i,
  }));
  const ratios = rows.map((a) => {
    const price = mid(a.psfLow, a.psfHigh) * HOME_SQFT[a.city];
    return emiFor(price * (1 - LOAN_ASSUMPTIONS.downPct / 100)) / mid(a.rentLow, a.rentHigh);
  });
  return {
    count: rows.length,
    cheapest, dearest, medianRent, hubs, nearest,
    under20: rows.filter((a) => a.rentLow <= 20000).sort((a, b) => a.rentLow - b.rentLow),
    thin: rows.filter((a) => a.rentConfidence === "Low").length,
    verifying: rows.filter((a) => a.source.startsWith("To verify")),
    emiLow: Math.min(...ratios), emiHigh: Math.max(...ratios), emiMedian: median(ratios),
    asOf: DATA_AS_OF,
  };
}
