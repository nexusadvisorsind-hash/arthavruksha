import type { PuneAreaSlug } from "@/lib/pune-areas";

/**
 * Approximate centre points of the four areas that have intent pages, used only to show
 * straight-line distances. Real travel distance and time are longer and depend on the route and the hour.
 */
const CENTRES: Partial<Record<PuneAreaSlug, { lat: number; lng: number }>> = {
  amanora: { lat: 18.5186, lng: 73.9397 },
  magarpatta: { lat: 18.5157, lng: 73.9272 },
  hadapsar: { lat: 18.4985, lng: 73.9395 },
  kharadi: { lat: 18.5545, lng: 73.9419 },
};

const NAME: Partial<Record<PuneAreaSlug, string>> = {
  amanora: "Amanora Park Town",
  magarpatta: "Magarpatta City",
  hadapsar: "Hadapsar",
  kharadi: "Kharadi",
};

function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r;
  const dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/** Straight-line distance from one area to each of the others, nearest first, rounded to 0.5 km. */
export function distancesFrom(slug: PuneAreaSlug): { slug: PuneAreaSlug; name: string; km: number }[] {
  const from = CENTRES[slug];
  if (!from) return [];
  return (Object.keys(CENTRES) as PuneAreaSlug[])
    .filter((s) => s !== slug)
    .map((s) => ({ slug: s, name: NAME[s]!, km: Math.max(0.5, Math.round(km(from, CENTRES[s]!) * 2) / 2) }))
    .sort((x, y) => x.km - y.km);
}
