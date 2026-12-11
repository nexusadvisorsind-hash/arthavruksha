import Link from "next/link";
import { OfficialSources } from "@/components/seo/official-sources";
import { AREAS, HUBS, HOME_SQFT, DATA_AS_OF, type AreaRow, type City } from "@/lib/lifemove/data";
import { emiFor, LOAN_ASSUMPTIONS } from "@/lib/lifemove/score";
import { inr, rs, rentRange, priceToRent } from "@/lib/lifemove/city-facts";
import { breadcrumbLd, webPageLd, formatDate, PAGE_DATES } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { ShortAnswer } from "@/components/seo/short-answer";
import { FaqSection, type Faq } from "@/components/seo/faq-section";
import { RelatedGuides, type RelatedItem } from "@/components/seo/related-guides";

const mid = (a: number, b: number) => (a + b) / 2;
const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

export type LocalSection = {
  heading: string;
  body: string[];
  sources?: { label: string; url: string }[];
};

/**
 * One area in depth. The numbers come from the same dataset as the area finder.
 * The "local" sections are written by hand for each area, with the sources they rest on.
 */
export function AreaDeepGuide(props: {
  city: City;
  area: string;
  path: string;
  title: string;
  intro: string;
  local: LocalSection[];
  suits: string[];
  think: string[];
  related: RelatedItem[];
}) {
  const { city, area, path, title, intro, local, suits, think, related } = props;
  const row = AREAS.find((a) => a.city === city && a.area === area)!;
  const hubs = HUBS[city];
  const hubIndex = hubs.findIndex((h) => row.area === h || row.area.startsWith(h));
  const others = AREAS.filter((a) => a.city === city && a.area !== area);
  const rentMid = mid(row.rentLow, row.rentHigh);

  // Areas that reach this area's workplace area quickly, cheapest first.
  const nearby = hubIndex >= 0
    ? others.filter((a) => a.commute[hubIndex] <= 35).sort((a, b) => mid(a.rentLow, a.rentHigh) - mid(b.rentLow, b.rentHigh)).slice(0, 7)
    : [];
  const farHubs = hubs.map((h, i) => ({ h, m: row.commute[i] })).filter((x) => x.m >= 60);
  const nearHubs = hubs.map((h, i) => ({ h, m: row.commute[i] })).filter((x) => x.m <= 35 && x.h !== area);

  const price = mid(row.psfLow, row.psfHigh) * HOME_SQFT[city];
  const emi = emiFor(price * (1 - LOAN_ASSUMPTIONS.downPct / 100));
  const ratio = emi / rentMid;

  const short = `${area} is a ${row.lifestyle.toLowerCase()} ${city} area with ${row.traffic.toLowerCase()} traffic. Typical 2BHK asking rent is ${rentRange(row)} a month and asking price is ₹${inr(row.psfLow)}–₹${inr(row.psfHigh)} per sq ft. By Google Maps typical-traffic times (weekday 9:30 am), ${hubIndex >= 0 ? `it is itself a workplace area, and is ` : ""}${nearHubs.length ? `${hubIndex >= 0 ? "" : "it is "}within 35 minutes of ${list(nearHubs.map((x) => `${x.h} (${x.m} min)`))}` : "it is more than 35 minutes from every workplace area in the dataset"}${farHubs.length ? `, and ${list(farHubs.map((x) => `${x.h} is ${x.m} min`))}` : ""}. Indicative figures from public portals, checked ${DATA_AS_OF}. For education only.`;

  const faqs: Faq[] = [
    {
      q: `How much is the rent for a 2BHK in ${area}, ${city}?`,
      a: `Typical 2BHK asking rent is ${rentRange(row)} a month, from public property portals checked ${DATA_AS_OF}. Rent data for ${area} is rated ${row.rentConfidence === "High" ? "solid" : row.rentConfidence === "Medium" ? "fair" : "thin"}, so confirm the exact flat, floor and furnishing before deciding.`,
    },
    ...(farHubs.length || nearHubs.length ? [{
      q: `How far is ${area} from ${(farHubs[0] ?? nearHubs.find((x) => x.m > 0) ?? nearHubs[0]).h}?`,
      a: `By Google Maps typical-traffic times for a weekday 9:30 am start, about ${(farHubs[0] ?? nearHubs.find((x) => x.m > 0) ?? nearHubs[0]).m} minutes each way. Times are midpoints of Maps ranges and vary by route and hour.`,
    }] : []),
    {
      q: `Is it cheaper to rent or buy in ${area}?`,
      a: `On the area finder's assumptions (a ${HOME_SQFT[city].toLocaleString("en-IN")} sq ft home at the middle of the asking price range, 20% down, a ${LOAN_ASSUMPTIONS.rate}% loan over ${LOAN_ASSUMPTIONS.years} years), the monthly EMI is roughly ${rs(Math.round(emi / 500) * 500)}, about ${ratio.toFixed(1)} times the middle rent of ${rs(Math.round(rentMid / 500) * 500)}. The asking price of that home equals about ${priceToRent(row, city).toFixed(0)} years of middle rent. The EMI does not include the down payment, registration costs or maintenance. This is an illustration, not advice.`,
    },
    ...(nearby.length ? [{
      q: `What cheaper areas are close to ${hubs[hubIndex]}?`,
      a: `Within 35 minutes of ${hubs[hubIndex]}, the lowest typical rents in the dataset are ${list(nearby.slice(0, 4).map((a) => `${a.area} (${rentRange(a)}, ${a.commute[hubIndex]} min)`))}.`,
    }] : []),
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Area finder", path: "/area-finder" }, { name: city, path: `/area-finder/${city.toLowerCase()}` }, { name: area, path }])} />
      <JsonLd data={webPageLd({ path, name: title, description: short })} />
      <section className="hero-navy text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 md:pt-24 md:pb-20">
          <h1 className="font-heading font-bold text-4xl md:text-6xl leading-[1.08] mb-6 max-w-3xl">{title}</h1>
          <p className="font-body text-lg text-primary-foreground/85 leading-relaxed measure">{intro}</p>
        </div>
      </section>
      <ShortAnswer updated={formatDate(PAGE_DATES[path])}>{short}</ShortAnswer>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-3xl text-primary mb-6">{area} in numbers</h2>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              ["2BHK rent a month", rentRange(row)],
              ["Asking price per sq ft", `₹${inr(row.psfLow)}–₹${inr(row.psfHigh)}`],
              ["Traffic", row.traffic],
              ["Years of rent to equal the price", `${priceToRent(row, city).toFixed(0)} years`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-border bg-white p-5">
                <dt className="font-body text-sm text-foreground-muted">{k}</dt>
                <dd className="font-heading font-semibold text-xl text-primary mt-1">{v}</dd>
              </div>
            ))}
          </dl>
          <h3 className="font-heading font-semibold text-xl text-primary mb-3">Minutes from {area} to each workplace area</h3>
          <div className="overflow-x-auto rounded-2xl border border-border bg-white max-w-3xl">
            <table className="w-full min-w-[28rem] text-left font-body text-sm">
              <caption className="sr-only">Road minutes from {area} to each {city} workplace area, weekday 9:30 am</caption>
              <thead className="bg-muted text-primary"><tr><th scope="col" className="p-3 font-semibold">To</th><th scope="col" className="p-3 font-semibold">Minutes</th></tr></thead>
              <tbody className="divide-y divide-border">
                {hubs.map((h, i) => (
                  <tr key={h}><th scope="row" className="p-3 font-semibold text-primary">{h}</th><td className="p-3">{row.commute[i]} min</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="font-body text-xs text-foreground-muted mt-3 measure">Google Maps typical-traffic midpoints for a weekday 9:30 am start, checked {DATA_AS_OF}. They vary by route and hour.</p>
        </div>
      </section>

      {local.map((s) => (
        <section key={s.heading} className="py-10 md:py-12 bg-muted">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-primary mb-4">{s.heading}</h2>
            <div className="measure space-y-4">
              {s.body.map((p, i) => <p key={i} className="font-body text-foreground-muted leading-relaxed">{p}</p>)}
            </div>
            {s.sources && (
              <p className="font-body text-sm text-foreground-muted mt-4 measure">
                Sources:{" "}
                {s.sources.map((x, i) => (
                  <span key={x.url}>{i > 0 && "; "}<a href={x.url} target="_blank" rel="noopener noreferrer" className="text-secondary underline underline-offset-2 hover:text-primary">{x.label}</a></span>
                ))}
              </p>
            )}
          </div>
        </section>
      ))}

      {nearby.length > 0 && (
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-bold text-3xl text-primary mb-3">Same workplace, other areas</h2>
            <p className="font-body text-foreground-muted leading-relaxed measure mb-6">Areas within 35 minutes of {hubs[hubIndex]}, lowest typical rent first, compared with {area}&apos;s {rentRange(row)}.</p>
            <div className="overflow-x-auto rounded-2xl border border-border bg-white">
              <table className="w-full min-w-[34rem] text-left font-body text-sm">
                <caption className="sr-only">Areas within 35 minutes of {hubs[hubIndex]} with their 2BHK rent</caption>
                <thead className="bg-muted text-primary"><tr><th scope="col" className="p-3 font-semibold">Area</th><th scope="col" className="p-3 font-semibold">Minutes to {hubs[hubIndex]}</th><th scope="col" className="p-3 font-semibold">2BHK rent</th><th scope="col" className="p-3 font-semibold">Middle rent vs {area}</th></tr></thead>
                <tbody className="divide-y divide-border">
                  {nearby.map((a: AreaRow) => {
                    const d = Math.round((mid(a.rentLow, a.rentHigh) - rentMid) / 500) * 500;
                    return (
                      <tr key={a.area}>
                        <th scope="row" className="p-3 font-semibold text-primary">{a.area}</th>
                        <td className="p-3">{a.commute[hubIndex]} min</td>
                        <td className="p-3 whitespace-nowrap">{rentRange(a)}</td>
                        <td className="p-3">{d === 0 ? "about the same" : d < 0 ? `${rs(-d)} lower` : `${rs(d)} higher`}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className="py-12 md:py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-white p-6">
            <h2 className="font-heading font-semibold text-xl text-primary mb-3">It tends to suit</h2>
            <ul className="list-disc pl-5 space-y-2 font-body text-sm text-foreground-muted leading-relaxed">{suits.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6">
            <h2 className="font-heading font-semibold text-xl text-primary mb-3">Think twice if</h2>
            <ul className="list-disc pl-5 space-y-2 font-body text-sm text-foreground-muted leading-relaxed">{think.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="md:col-span-2">
            <Link href="/area-finder" className="inline-flex min-h-12 items-center rounded-lg bg-primary px-6 font-body font-semibold text-primary-foreground hover:bg-primary/90">Rank areas for your own answers</Link>
            <p className="font-body text-xs text-foreground-muted mt-4 measure">For education only: indicative figures from public sources, not advice, an offer or a valuation. Check details yourself before you rent or buy. Last checked {DATA_AS_OF}.</p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedGuides items={related} />
      <OfficialSources keys={city === "Pune" ? ["maharera", "rbi"] : ["gujrera", "rbi"]} />
    </>
  );
}
