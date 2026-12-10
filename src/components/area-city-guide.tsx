import Link from "next/link";
import { type City, HOME_SQFT } from "@/lib/lifemove/data";
import { cityFacts, zonesOf, rentRange, inr, rs } from "@/lib/lifemove/city-facts";
import { breadcrumbLd, webPageLd, formatDate, PAGE_DATES } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { ShortAnswer } from "@/components/seo/short-answer";
import { FaqSection, type Faq } from "@/components/seo/faq-section";
import { RelatedGuides, type RelatedItem } from "@/components/seo/related-guides";

const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/** Server-rendered guide for one city: every figure below comes from the same dataset the area finder uses. */
export function AreaCityGuide({ city, path, intro, related }: { city: City; path: string; intro: string; related: RelatedItem[] }) {
  const f = cityFacts(city);
  const zones = zonesOf(city);
  const first = f.nearest[0];
  const second = f.nearest[1];
  const underNote = f.under20.length
    ? `Asking ranges for a 2BHK start at ₹20,000 or less in ${list(f.under20.slice(0, 8).map((a) => `${a.area} (${rentRange(a)})`))}.`
    : "No area in the dataset has 2BHK asking rents starting at ₹20,000 or less.";

  const short = `${f.count} ${city} areas compared on 2BHK asking rent, price per sq ft, traffic and weekday-morning minutes to ${list(f.hubs)}. Typical 2BHK rent runs from ${rentRange(f.cheapest)} in ${f.cheapest.area} to ${rentRange(f.dearest)} in ${f.dearest.area}. Indicative ranges from public portals, checked ${f.asOf}. For education only.`;

  const faqs: Faq[] = [
    {
      q: `How much is the rent for a 2BHK in ${city}?`,
      a: `Across ${f.count} areas the middle typical 2BHK asking rent is about ${rs(Math.round(f.medianRent / 500) * 500)} a month. The range runs from ${rentRange(f.cheapest)} in ${f.cheapest.area} to ${rentRange(f.dearest)} in ${f.dearest.area}. These are asking ranges from public portals, checked ${f.asOf}, and furnishing and society change them.`,
    },
    {
      q: `Which areas of ${city} are closest to ${first.hub}?`,
      a: `By Google Maps typical-traffic times (Thursday 9:30 am, December 2026), the closest are ${list(first.areas.map((a) => `${a.area} (${a.commute[0]} min, 2BHK ${rentRange(a)})`))}. Commute times are midpoints of Maps ranges and change with the route and the hour.`,
    },
    {
      q: `Which are the best areas to live in ${city}?`,
      a: `It depends on where you work, your rent budget and the feel you want. For ${first.hub}, ${list(first.areas.slice(0, 3).map((a) => a.area))} give the shortest commutes. For ${second.hub}, ${list(second.areas.slice(0, 3).map((a) => a.area))} do. The free area finder ranks all ${f.count} areas against your own answers.`,
    },
    {
      q: `Where can I find a 2BHK in ${city} under ₹20,000?`,
      a: `${underNote} Ranges are asking rents, so check the exact flat, floor and furnishing before deciding.`,
    },
    {
      q: `Is it cheaper to rent or buy in ${city}?`,
      a: `On the finder's assumptions (a ${HOME_SQFT[city].toLocaleString("en-IN")} sq ft home at the middle of the asking price range, 20% down, a ${9}% loan over 20 years), the monthly EMI comes to roughly ${f.emiLow.toFixed(1)} to ${f.emiHigh.toFixed(1)} times the typical rent, before about 7% buying costs. That shows what each costs per month, not whether buying is the better choice for you.`,
    },
    {
      q: "How current are these figures?",
      a: `They are indicative asking prices and rents from public property portals, checked ${f.asOf}. ${f.thin} of the ${f.count} areas have thinner rent data and are marked that way${f.verifying.length ? `; ${list(f.verifying.map((a) => a.area))} are being verified locally` : ""}. Nothing here is an offer, a valuation or advice.`,
    },
  ];

  const name = `Areas to live in ${city}`;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Area finder", path: "/area-finder" }, { name: city, path }])} />
      <JsonLd data={webPageLd({ path, name, description: short })} />
      <section className="hero-navy text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 md:pt-24 md:pb-20">
          <h1 className="font-heading font-bold text-4xl md:text-6xl leading-[1.08] mb-6 max-w-3xl">Areas to live in {city}: rent, price and commute</h1>
          <p className="font-body text-lg text-primary-foreground/85 leading-relaxed measure">{intro}</p>
        </div>
      </section>
      <ShortAnswer updated={formatDate(PAGE_DATES[path])}>{short}</ShortAnswer>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-3xl text-primary mb-3">All {f.count} areas by zone</h2>
          <p className="font-body text-foreground-muted leading-relaxed measure mb-6">
            Rent is the typical 2BHK asking range per month. Price is the asking range per sq ft. The last five columns are road minutes to each workplace area, the midpoint of the Google Maps range for a weekday 9:30 am start. &ldquo;Feel&rdquo; is Assetzpro&apos;s one-word label for the neighbourhood. The finder uses the same figures.
          </p>
          {zones.map(({ zone, rows }) => (
            <div key={zone} className="mb-10">
              <h3 className="font-heading font-semibold text-xl text-primary mb-3">{zone} {city}</h3>
              <div className="overflow-x-auto rounded-2xl border border-border bg-white">
                <table className="w-full min-w-[820px] text-left font-body text-sm">
                  <caption className="sr-only">{zone} {city}: 2BHK rent, price per sq ft, traffic and minutes to each workplace area</caption>
                  <thead className="bg-muted text-primary">
                    <tr>
                      <th scope="col" className="px-3 py-3 font-semibold">Area</th>
                      <th scope="col" className="px-3 py-3 font-semibold">Feel</th>
                      <th scope="col" className="px-3 py-3 font-semibold">Traffic</th>
                      <th scope="col" className="px-3 py-3 font-semibold">2BHK rent</th>
                      <th scope="col" className="px-3 py-3 font-semibold">₹ per sq ft</th>
                      {f.hubs.map((h) => <th key={h} scope="col" className="px-3 py-3 font-semibold">{h}</th>)}
                      <th scope="col" className="px-3 py-3 font-semibold">Rent data</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {rows.map((a) => (
                      <tr key={a.area}>
                        <th scope="row" className="px-3 py-3 font-semibold text-primary">{a.area}</th>
                        <td className="px-3 py-3">{a.lifestyle}</td>
                        <td className="px-3 py-3">{a.traffic}</td>
                        <td className="px-3 py-3 whitespace-nowrap">{rentRange(a)}</td>
                        <td className="px-3 py-3 whitespace-nowrap">{inr(a.psfLow)}–{inr(a.psfHigh)}</td>
                        {a.commute.map((m, i) => <td key={i} className="px-3 py-3">{m} min</td>)}
                        <td className="px-3 py-3">{a.rentConfidence === "High" ? "Solid" : a.rentConfidence === "Medium" ? "Fair" : "Thin"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 md:py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-3xl text-primary mb-3">Choose by where you work</h2>
          <p className="font-body text-foreground-muted leading-relaxed measure mb-8">Areas within 25 minutes of each workplace area, nearest first, with the typical 2BHK asking rent.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {f.nearest.map((n) => (
              <div key={n.hub} className="rounded-2xl border border-border bg-white p-6">
                <h3 className="font-heading font-semibold text-xl text-primary mb-2">Working in {n.hub}</h3>
                {n.within25.length ? (
                  <ul className="font-body text-sm text-foreground-muted leading-relaxed space-y-1">
                    {n.within25.slice(0, 8).map((a) => (
                      <li key={a.area}><span className="font-semibold text-primary">{a.area}</span>, {a.commute[n.index]} min, {rentRange(a)}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-body text-sm text-foreground-muted leading-relaxed">No area in the dataset is within 25 minutes. The closest are {list(n.areas.slice(0, 3).map((a) => `${a.area} (${a.commute[n.index]} min)`))}.</p>
                )}
                <p className="font-body text-xs text-foreground-muted mt-3">{n.within35.length} of {f.count} areas are within 35 minutes.</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-border bg-white p-6 md:p-8">
            <h2 className="font-heading font-bold text-2xl text-primary mb-2">Rank these for your own answers</h2>
            <p className="font-body text-foreground-muted leading-relaxed measure mb-4">The free area finder takes your workplace, rent budget, commute limit and lifestyle, then shows three areas with the reason for each, in about three minutes. Nothing you enter is stored.</p>
            <Link href="/area-finder" className="inline-flex min-h-12 items-center rounded-lg bg-primary px-6 font-body font-semibold text-primary-foreground hover:bg-primary/90">Open the area finder</Link>
          </div>
          <p className="font-body text-xs text-foreground-muted mt-6 measure">For education only: indicative figures from public sources, not advice, an offer or a valuation. Check details yourself before you rent or buy. Commute times are Google Maps typical-traffic midpoints and vary by route and hour. Last checked {f.asOf}.</p>
        </div>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedGuides items={related} />
    </>
  );
}
