import { AREAS, HUBS, HOME_SQFT, type AreaRow, type City, type Lifestyle, type Level } from "./data";

/**
 * Scoring follows the LifeMove v4.1 rules, with the v4.2 fixes from the 9 December 2026 audit.
 * Confirmed from v4.1: commute bands, budget-ratio bands, lifestyle 0-3, traffic penalty 0 to -2,
 * civic penalty 0 to -1, priority weights (time first 6/2, money first 2/6, default 4/4) and the
 * buy-readiness weights and verdict cut-offs.
 * Assumed (v4.1 gave an example only): the full lifestyle match table, the traffic penalty steps and the
 * point bands inside each buy-readiness factor. The final score is normalised to 0-100.
 * v4.2 changes: areas inside the visitor's commute limit rank first; ties are broken by commute, rent fit and
 * rent share; the lifestyle table is symmetric; six months of EMI is kept back before savings count as a down
 * payment; hard limits cap the buy verdict; each result carries a data-backed explanation.
 */
export const LOAN_ASSUMPTIONS = { rate: 9, years: 20, downPct: 20, costsPct: 7, reserveMonths: 6 } as const;

/** One line shown with every result. Education only: not advice, an offer or a valuation. */
export const EDU_NOTE = "For education only: indicative figures from public sources, not advice, an offer or a valuation. Check details yourself before you rent or buy.";

export type Goal = "rent" | "buy";
export type Priority = "time" | "balanced" | "money";
export type JobStability = "Stable" | "Moderate" | "Uncertain";
export type RiskAppetite = "Comfortable" | "Moderate" | "Cautious";
export type BuyIntent = "Soon" | "Later" | "Exploring";

export interface Answers {
  city: City;
  hubIndex: number;
  income: number; // monthly take-home, household
  goal: Goal;
  rentBudget: number; // monthly, for a 2BHK
  maxCommute: number; // minutes, one way
  priority: Priority;
  lifestyle: Lifestyle;
  trafficTolerance: Level;
  savings: number;
  existingEmi: number;
  stayYears: number;
  jobStability: JobStability;
  riskAppetite: RiskAppetite;
  buyIntent: BuyIntent;
}

export const PRIORITY_WEIGHTS: Record<Priority, { commute: number; budget: number }> = {
  time: { commute: 6, budget: 2 },
  balanced: { commute: 4, budget: 4 },
  money: { commute: 2, budget: 6 },
};

export interface AreaResult {
  area: AreaRow;
  score: number;
  commuteMin: number;
  rentMid: number;
  budgetRatio: number;
  rentShareOfIncome: number;
  withinLimit: boolean;
  /** Within 3 points of the first result: show as a similar fit, not a clear rank. */
  similarToTop: boolean;
  lifestylePts: number;
  reasons: string[];
  cautions: string[];
}

const mid = (a: number, b: number) => (a + b) / 2;
const inr = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(n));
const rs = (n: number) => `₹${inr(n)}`;
const roundTo = (n: number, step: number) => Math.round(n / step) * step;
/** Hours a month on the road for a one-way commute: two trips a day, 22 working days. */
export const hoursPerMonth = (oneWayMin: number) => Math.round((oneWayMin * 2 * 22) / 60);

/** Commute 0-6 (v4.1). */
export function commutePoints(min: number) {
  if (min <= 15) return 6;
  if (min <= 25) return 5;
  if (min <= 35) return 4;
  if (min <= 45) return 3;
  if (min <= 60) return 2;
  return 1;
}
/** Budget 0-6 from rent budget / area rent (v4.1). */
export function budgetPoints(ratio: number) {
  if (ratio >= 1.5) return 6;
  if (ratio >= 1.2) return 5;
  if (ratio >= 1.0) return 4;
  if (ratio >= 0.85) return 2;
  if (ratio >= 0.7) return 1;
  return 0;
}
/** Lifestyle 0-3. Exact match 3 and Social-Luxury 2 are from v4.1; the rest of the table is assumed. */
const MATCH: Record<Lifestyle, Partial<Record<Lifestyle, number>>> = {
  Quiet: { Quiet: 3, Family: 2, Balanced: 1 },
  Social: { Social: 3, Luxury: 2, Convenience: 1, Balanced: 1 },
  Family: { Family: 3, Quiet: 2, Balanced: 2, Convenience: 1 },
  Convenience: { Convenience: 3, Balanced: 2, Social: 1, Family: 1 },
  Budget: { Budget: 3, Balanced: 2, Convenience: 1 },
  Luxury: { Luxury: 3, Social: 2, Quiet: 1 },
  Balanced: { Balanced: 3, Family: 1, Convenience: 1, Social: 1, Quiet: 1 },
};
/** v4.2: symmetric, so the match between two styles does not depend on which one the visitor picked. */
export const lifestylePoints = (want: Lifestyle, area: Lifestyle) => Math.max(MATCH[want][area] ?? 0, MATCH[area][want] ?? 0);

const LV: Record<Level, number> = { Low: 0, Medium: 1, High: 2 };
/** Traffic penalty 0 to -2 by how far the area's traffic exceeds the user's tolerance. */
export const trafficPenalty = (areaTraffic: Level, tolerance: Level) => -Math.min(2, Math.max(0, LV[areaTraffic] - LV[tolerance]));

/** Every area in the chosen city, in v4.2 order. The finder shows the first three and plots the rest. */
export function rankAll(a: Answers): AreaResult[] {
  const w = PRIORITY_WEIGHTS[a.priority];
  const max = w.commute + w.budget + 3;
  const all = AREAS.filter((r) => r.city === a.city).map((area) => {
    const commuteMin = area.commute[a.hubIndex];
    const rentMid = mid(area.rentLow, area.rentHigh);
    const ratio = a.rentBudget / rentMid;
    const lp = lifestylePoints(a.lifestyle, area.lifestyle);
    const tp = trafficPenalty(area.traffic, a.trafficTolerance);
    const civic = area.civicPenalty ?? 0;
    const raw = (commutePoints(commuteMin) / 6) * w.commute + (budgetPoints(ratio) / 6) * w.budget + lp + tp + civic;
    const score = Math.max(0, Math.min(100, Math.round((raw / max) * 100)));
    const share = rentMid / Math.max(a.income, 1);
    const withinLimit = commuteMin <= a.maxCommute;

    const reasons = [
      `About ${commuteMin} minutes to your workplace area${withinLimit ? ", within your limit" : ""}.`,
      ratio >= 1
        ? `A 2BHK typically asks ₹${inr(area.rentLow)}–${inr(area.rentHigh)} a month, inside your ₹${inr(a.rentBudget)} budget.`
        : `A 2BHK typically asks ₹${inr(area.rentLow)}–${inr(area.rentHigh)} a month, above your ₹${inr(a.rentBudget)} budget.`,
    ];
    if (lp === 3) reasons.push(`Matches the ${a.lifestyle.toLowerCase()} lifestyle you picked.`);
    else if (lp > 0) reasons.push(`Close to the ${a.lifestyle.toLowerCase()} feel you want, with a ${area.lifestyle.toLowerCase()} character.`);
    const cautions: string[] = [];
    if (!withinLimit) cautions.push(`Commute is over your ${a.maxCommute}-minute limit.`);
    if (share > 0.35) cautions.push(`Rent would be about ${Math.round(share * 100)}% of your income, above the usual 35% guide.`);
    if (tp < 0) cautions.push("Traffic here is heavier than you said you can handle.");
    if (area.rentConfidence === "Low") cautions.push("The rent figure for this area is less certain. Ask for a current check.");
    if (area.source.startsWith("To verify")) cautions.push("Figures for this area are being verified locally.");
    return { area, score, commuteMin, rentMid, budgetRatio: ratio, rentShareOfIncome: share, withinLimit, similarToTop: false, lifestylePts: lp, reasons: reasons.slice(0, 3), cautions };
  });

  // v4.2 order: inside the commute limit first, then score, then commute, then closeness of rent to budget, then rent share.
  all.sort(
    (x, y) =>
      Number(y.withinLimit) - Number(x.withinLimit) ||
      y.score - x.score ||
      x.commuteMin - y.commuteMin ||
      Math.abs(Math.log(x.budgetRatio)) - Math.abs(Math.log(y.budgetRatio)) ||
      x.rentShareOfIncome - y.rentShareOfIncome
  );
  const top3 = all.slice(0, 3);
  for (const r of top3) r.similarToTop = r !== top3[0] && Math.abs(top3[0].score - r.score) <= 3 && r.withinLimit === top3[0].withinLimit;
  return all;
}

export function recommend(a: Answers): AreaResult[] {
  return rankAll(a).slice(0, 3);
}

export interface AreaStory {
  /** Short tag for the card, taken from what this area does better than the first result. */
  label: string;
  /** Two or three short lines, each backed by a figure from the data or the visitor's own answers. */
  lines: string[];
}

/**
 * Plain-language reasons for each of the results. The first result gets the case for itself; the others are
 * explained by how they differ from the first, so the visitor sees a real choice and not three versions of one pitch.
 */
export function stories(results: AreaResult[], a: Answers): AreaStory[] {
  if (!results.length) return [];
  const top = results[0];
  const hub = HUBS[a.city][a.hubIndex];
  const used = new Set<string>();
  const style = a.lifestyle.toLowerCase();

  return results.map((r, i) => {
    const name = r.area.area;
    const headroom = a.rentBudget - r.rentMid;
    const lines: string[] = [];

    if (i === 0) {
      const spare = a.maxCommute - r.commuteMin;
      const tail = r.withinLimit ? (spare > 0 ? `, ${spare} minutes under your limit` : ", right at your limit") : `, ${-spare} minutes over your limit`;
      lines.push(
        name === hub
          ? `Same area as your workplace: ${r.commuteMin} minutes each way, about ${hoursPerMonth(r.commuteMin)} hours a month on the road${tail}.`
          : `${r.commuteMin} minutes to ${hub} each way is about ${hoursPerMonth(r.commuteMin)} hours a month on the road${tail}.`
      );
      if (a.rentBudget >= r.area.rentHigh) {
        lines.push(`Your ${rs(a.rentBudget)} covers the whole ${rs(r.area.rentLow)}–${rs(r.area.rentHigh)} range, so you can choose and not settle.`);
      } else if (headroom >= 1000) {
        lines.push(`Typical rent is about ${rs(r.rentMid)}, so ${rs(roundTo(headroom, 500))} a month stays with you, roughly ${rs(roundTo(headroom * 12, 1000))} a year.`);
      } else if (headroom >= 0) {
        lines.push(`Typical rent of about ${rs(r.rentMid)} sits right at your ${rs(a.rentBudget)}, so the lower end of the range is your target.`);
      } else if (a.rentBudget >= r.area.rentLow) {
        lines.push(`Your ${rs(a.rentBudget)} reaches the lower half of the ${rs(r.area.rentLow)}–${rs(r.area.rentHigh)} range, so expect to compare a few listings.`);
      } else {
        lines.push(`Asking rents start at ${rs(r.area.rentLow)}, ${rs(r.area.rentLow - a.rentBudget)} above your ${rs(a.rentBudget)}, so a stretch or a smaller home is needed.`);
      }
      if (r.lifestylePts === 3) lines.push(`It is also a ${r.area.lifestyle.toLowerCase()} area, the feel you asked for.`);
      else if (r.cautions.some((c) => c.startsWith("Traffic"))) lines.push(`Roads here run busier than you like, so go at off-peak hours when you visit.`);
      else if (r.lifestylePts > 0) lines.push(`It leans ${r.area.lifestyle.toLowerCase()}, close to the ${style} feel you want.`);
      used.add("top");
      return { label: "Strongest fit", lines };
    }

    const dRent = top.rentMid - r.rentMid; // positive: cheaper than the first result
    const dCommute = top.commuteMin - r.commuteMin; // positive: shorter than the first result
    let label = "";
    const pick = (l: string, ok: boolean) => {
      if (!label && ok && !used.has(l)) label = l;
    };
    pick("Easier on rent", dRent >= 0.1 * top.rentMid);
    pick("Shorter commute", dCommute >= 10);
    pick("Closer to your lifestyle", r.lifestylePts === 3 && top.lifestylePts < 3);
    pick("Calmer roads", LV[r.area.traffic] < LV[top.area.traffic]);
    pick("Also closer to work", dCommute >= 5);
    pick("Also easier on rent", dRent >= 0.05 * top.rentMid);
    if (!label) label = i === 1 ? "Close alternative" : "Worth a look";
    used.add(label);

    if (label === "Easier on rent") {
      lines.push(`About ${rs(roundTo(dRent * 12, 1000))} a year less rent than ${top.area.area} (typical ${rs(r.rentMid)} against ${rs(top.rentMid)}).`);
    } else if (label === "Shorter commute") {
      lines.push(`Gives you back about ${hoursPerMonth(dCommute)} hours a month compared with ${top.area.area}: ${r.commuteMin} minutes each way against ${top.commuteMin}.`);
    } else if (label === "Also closer to work") {
      lines.push(`${r.commuteMin} minutes each way, ${dCommute} fewer than ${top.area.area}, which is about ${hoursPerMonth(dCommute)} hours a month back.`);
    } else if (label === "Also easier on rent") {
      lines.push(`Typical rent of ${rs(r.rentMid)} is about ${rs(roundTo(dRent, 500))} a month under ${top.area.area}.`);
    } else if (label === "Closer to your lifestyle") {
      lines.push(`A ${r.area.lifestyle.toLowerCase()} area, closer to the ${style} feel you asked for than ${top.area.area}.`);
    } else if (label === "Calmer roads") {
      lines.push(`${r.area.traffic} traffic against ${top.area.traffic.toLowerCase()} in ${top.area.area}, which helps if mornings matter to you.`);
    } else {
      const gap = top.score - r.score;
      const tradeIsCommute = -dCommute >= 5, tradeIsRent = !tradeIsCommute && -dRent >= 1500;
      const parts: string[] = [];
      if (!tradeIsCommute && dCommute !== 0) parts.push(`a commute ${Math.abs(dCommute)} minutes ${dCommute > 0 ? "shorter" : "longer"}`);
      if (!tradeIsRent && Math.abs(dRent) >= 500) parts.push(`typical rent ${rs(roundTo(Math.abs(dRent), 500))} ${dRent > 0 ? "lower" : "higher"}`);
      lines.push(`${gap === 0 ? "Level with" : `${gap} points behind`} ${top.area.area} on score${parts.length ? `, with ${parts.join(" and ")}` : tradeIsCommute ? ", with similar rent" : tradeIsRent ? ", with a similar commute" : ", with a near-identical commute and rent"}.`);
    }

    // The trade: the clearest thing this area gives up against the first result.
    if (-dCommute >= 5) lines.push(`The trade: ${-dCommute} more minutes each way, about ${hoursPerMonth(-dCommute)} extra hours a month.`);
    else if (-dRent >= 1500) lines.push(`The trade: typical rent runs about ${rs(roundTo(-dRent, 500))} a month higher.`);
    else if (LV[r.area.traffic] > LV[top.area.traffic]) lines.push(`The trade: heavier traffic than ${top.area.area}.`);
    else if (r.lifestylePts < top.lifestylePts) lines.push(`The trade: a less exact match for the ${style} feel.`);
    else lines.push(`A ${r.area.lifestyle.toLowerCase()} area with ${r.area.traffic.toLowerCase()} traffic.`);

    if (!r.withinLimit) lines.push(`Over your ${a.maxCommute}-minute limit, shown because fewer than three areas fit.`);
    return { label, lines: lines.slice(0, 3) };
  });
}

export function emiFor(loan: number, rate = LOAN_ASSUMPTIONS.rate, years = LOAN_ASSUMPTIONS.years) {
  const r = rate / 100 / 12, n = years * 12;
  return (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

export type Verdict = "Buy confidently" | "Buy with a plan" | "Rent with a buy plan" | "Rent for now";
const ORDER: Verdict[] = ["Rent for now", "Rent with a buy plan", "Buy with a plan", "Buy confidently"];
export interface VerdictResult {
  verdict: Verdict;
  readiness: number;
  parts: { label: string; got: number; of: number }[];
  details: string[];
  emi: number;
  /** One line that states the verdict in plain words. */
  headline: string;
  /** Hard limits that lowered the verdict below what the points alone gave. */
  limits: string[];
  emiOverRent: number;
}

const HEADLINES: Record<Verdict, string> = {
  "Buy confidently": "The numbers back a purchase.",
  "Buy with a plan": "Buying can work if you tighten a few things first.",
  "Rent with a buy plan": "Rent now and buy when the numbers close the gap.",
  "Rent for now": "Renting is the safer move for now.",
};

/** Buy readiness 0-100. Weights and cut-offs from v4.1; the bands inside each factor are assumed. v4.2 adds hard limits. */
export function buyVerdict(a: Answers, top: AreaResult): VerdictResult {
  const price = mid(top.area.psfLow, top.area.psfHigh) * HOME_SQFT[top.area.city];
  const down = price * (LOAN_ASSUMPTIONS.downPct / 100);
  const emi = emiFor(price - down);
  const needed = down + price * (LOAN_ASSUMPTIONS.costsPct / 100) + emi * LOAN_ASSUMPTIONS.reserveMonths;
  const emiShare = (emi + a.existingEmi) / Math.max(a.income, 1);
  const cover = a.savings / needed;

  const downPts = cover >= 1 ? 25 : cover >= 0.75 ? 18 : cover >= 0.5 ? 12 : cover >= 0.25 ? 6 : 0;
  const emiPts = emiShare <= 0.3 ? 25 : emiShare <= 0.4 ? 18 : emiShare <= 0.5 ? 10 : emiShare <= 0.6 ? 4 : 0;
  const stayPts = a.stayYears >= 10 ? 20 : a.stayYears >= 7 ? 16 : a.stayYears >= 5 ? 12 : a.stayYears >= 3 ? 6 : 0;
  const jobPts = { Stable: 15, Moderate: 9, Uncertain: 3 }[a.jobStability];
  const riskPts = { Comfortable: 10, Moderate: 6, Cautious: 3 }[a.riskAppetite];
  const intentPts = { Soon: 5, Later: 3, Exploring: 1 }[a.buyIntent];
  const parts = [
    { label: "Down payment", got: downPts, of: 25 },
    { label: "EMI to income", got: emiPts, of: 25 },
    { label: "Years you will stay", got: stayPts, of: 20 },
    { label: "Job stability", got: jobPts, of: 15 },
    { label: "Comfort with a loan", got: riskPts, of: 10 },
    { label: "Buying plans", got: intentPts, of: 5 },
  ];
  const readiness = parts.reduce((s, p) => s + p.got, 0);
  const byPoints: Verdict = readiness >= 75 ? "Buy confidently" : readiness >= 55 ? "Buy with a plan" : readiness >= 38 ? "Rent with a buy plan" : "Rent for now";

  // Hard limits: strengths in one area cannot cancel a deal-breaker in another.
  let cap = 3;
  const limits: string[] = [];
  const limit = (level: number, why: string) => {
    if (level < cap) cap = level;
    limits.push(why);
  };
  if (a.savings <= 0) limit(0, "With no savings there is no down payment to put in.");
  if (a.stayYears < 3) limit(0, "Buying costs about 7% up front, and a stay under 3 years rarely earns that back.");
  else if (a.stayYears < 5) limit(1, "A stay under 5 years makes the 7% buying cost hard to recover.");
  if (cover < 0.5 && a.savings > 0) limit(1, "Savings cover less than half of the cash needed up front.");
  if (emiShare > 0.6) limit(0, "EMIs above 60% of income leave too little room for everything else.");
  else if (emiShare > 0.5) limit(1, "EMIs above 50% of income are a stretch most lenders and planners avoid.");
  if (a.jobStability === "Uncertain") limit(2, "An uncertain income argues for a smaller commitment first.");
  const verdict = ORDER[Math.min(cap, ORDER.indexOf(byPoints))];

  const emiOverRent = emi / top.rentMid;
  const details = [
    `A ${HOME_SQFT[top.area.city].toLocaleString("en-IN")} sq ft home in ${top.area.area} at the middle of the asking range is about ₹${inr(price / 100000)} lakh.`,
    `Cash needed up front: about ₹${inr(needed / 100000)} lakh (${LOAN_ASSUMPTIONS.downPct}% down, about ${LOAN_ASSUMPTIONS.costsPct}% registration and costs, and ${LOAN_ASSUMPTIONS.reserveMonths} months of EMI as a cushion).`,
    `EMI at ${LOAN_ASSUMPTIONS.rate}% over ${LOAN_ASSUMPTIONS.years} years: about ₹${inr(emi)}, so total EMIs would be ${Math.round(emiShare * 100)}% of income.`,
    `The same home rents for about ₹${inr(top.rentMid)} a month, so the EMI is about ${emiOverRent.toFixed(1)} times the rent.`,
  ];
  const heldDown = verdict !== byPoints;
  const headline = HEADLINES[verdict] + (heldDown ? ` The points alone gave ${readiness} out of 100, but a hard limit applies.` : "");
  return { verdict, readiness, parts, details, emi, headline, limits, emiOverRent };
}
