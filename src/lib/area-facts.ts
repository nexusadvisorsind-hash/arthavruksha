import type { PuneAreaSlug } from "@/lib/pune-areas";
import type { IntentSlug } from "@/lib/pune-intents";

/**
 * Facts that only Assetzpro can supply, shown on the matching page once filled in.
 * An empty list shows nothing. Write only what you have actually seen or closed, for example:
 *   "Two-bedroom flats in Gateway Towers were rented between January and November 2026 for monthly rents in a stated band."
 *   "Most owners in this society ask for two months' deposit."
 * Keep each line to one sentence, and do not state a price or rent you cannot back with a closed deal.
 * Format: asOf is the month the facts were last checked, for example "December 2026".
 */
export type AreaFactSet = { asOf: string; facts: string[] };

export const AREA_FACTS: Partial<Record<PuneAreaSlug, Partial<Record<IntentSlug, AreaFactSet>>>> = {
  // amanora: { "flat-for-rent": { asOf: "December 2026", facts: ["..."] } },
};

export function factsFor(area: PuneAreaSlug, intent: IntentSlug): AreaFactSet | null {
  const set = AREA_FACTS[area]?.[intent];
  return set && set.facts.length > 0 ? set : null;
}
