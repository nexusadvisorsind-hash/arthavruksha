import Link from "next/link";
import { OfficialSources } from "@/components/seo/official-sources";
import { pageMeta, breadcrumbLd, webPageLd, formatDate, PAGE_DATES } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { ShortAnswer } from "@/components/seo/short-answer";
import { FaqSection, type Faq } from "@/components/seo/faq-section";
import { RelatedGuides } from "@/components/seo/related-guides";
import { AREAS, HUBS, HOME_SQFT, DATA_AS_OF, type City } from "@/lib/lifemove/data";
import { cityFacts, rs, rentRange, inr } from "@/lib/lifemove/city-facts";

const path = "/area-finder/pune-vs-ahmedabad";

export const metadata = pageMeta({
  title: "Pune vs Ahmedabad: Rent, Price and Commute | Assetzpro",
  description: "Pune and Ahmedabad compared on 2BHK rent, price per sq ft, commute minutes and rent-or-buy cost, from the same dataset, checked 9 December 2026.",
  path,
});

const cities: City[] = ["Pune", "Ahmedabad"];
const mid = (a: number, b: number) => (a + b) / 2;
const median = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

function stats(city: City) {
  const rows = AREAS.filter((a) => a.city === city);
  const f = cityFacts(city);
  const within25 = rows.filter((a) => Math.min(...a.commute) <= 25).length;
  const within35 = rows.filter((a) => Math.min(...a.commute) <= 35).length;
  return {
    city, f, count: rows.length,
    medianRent: Math.round(f.medianRent / 500) * 500,
    medianPsf: Math.round(median(rows.map((a) => mid(a.psfLow, a.psfHigh))) / 50) * 50,
    within25, within35,
    under20: rows.filter((a) => a.rentLow <= 20000).length,
    ratio: f.emiMedian,
  };
}

export default function Page() {
  const [p, a] = cities.map(stats);
  const short = `On the area finder's dataset, the middle typical 2BHK asking rent is about ${rs(p.medianRent)} a month across ${p.count} Pune areas and about ${rs(a.medianRent)} across ${a.count} Ahmedabad areas. Pune's range runs from ${rentRange(p.f.cheapest)} in ${p.f.cheapest.area} to ${rentRange(p.f.dearest)} in ${p.f.dearest.area}; Ahmedabad's from ${rentRange(a.f.cheapest)} in ${a.f.cheapest.area} to ${rentRange(a.f.dearest)} in ${a.f.dearest.area}. Indicative asking figures from public portals, checked ${DATA_AS_OF}. For education only.`;

  const rows: [string, string, string][] = [
    ["Areas compared", String(p.count), String(a.count)],
    ["Workplace areas", list(HUBS.Pune), list(HUBS.Ahmedabad)],
    ["Middle 2BHK rent a month", rs(p.medianRent), rs(a.medianRent)],
    ["Lowest typical 2BHK rent", `${rentRange(p.f.cheapest)} (${p.f.cheapest.area})`, `${rentRange(a.f.cheapest)} (${a.f.cheapest.area})`],
    ["Highest typical 2BHK rent", `${rentRange(p.f.dearest)} (${p.f.dearest.area})`, `${rentRange(a.f.dearest)} (${a.f.dearest.area})`],
    ["Middle asking price per sq ft", `₹${inr(p.medianPsf)}`, `₹${inr(a.medianPsf)}`],
    ["Areas with rent from ₹20,000 or less", `${p.under20} of ${p.count}`, `${a.under20} of ${a.count}`],
    ["Areas within 25 minutes of a workplace area", `${p.within25} of ${p.count}`, `${a.within25} of ${a.count}`],
    ["Areas within 35 minutes of a workplace area", `${p.within35} of ${p.count}`, `${a.within35} of ${a.count}`],
    ["Home size used for buy maths", `${HOME_SQFT.Pune.toLocaleString("en-IN")} sq ft`, `${HOME_SQFT.Ahmedabad.toLocaleString("en-IN")} sq ft`],
    ["Middle EMI as a multiple of rent", `${p.ratio.toFixed(1)} times`, `${a.ratio.toFixed(1)} times`],
  ];

  const faqs: Faq[] = [
    {
      q: "Is Pune or Ahmedabad cheaper to rent in?",
      a: `On this dataset the middle typical 2BHK asking rent is about ${rs(p.medianRent)} in Pune and ${rs(a.medianRent)} in Ahmedabad. ${a.medianRent < p.medianRent ? "Ahmedabad is lower at the middle" : "Pune is lower at the middle"}, but the spread inside each city is wide, so the area you pick matters more than the city.`,
    },
    {
      q: "Which has shorter commutes?",
      a: `${p.within35} of ${p.count} Pune areas are within 35 minutes of at least one of Pune's workplace areas, against ${a.within35} of ${a.count} in Ahmedabad. The workplace areas differ, so compare your own office location in the area finder rather than the city totals.`,
    },
    {
      q: "Is it cheaper to buy in Pune or Ahmedabad?",
      a: `On the finder's assumptions (20% down, a ${9}% loan over 20 years, a ${HOME_SQFT.Pune.toLocaleString("en-IN")} sq ft home in Pune and ${HOME_SQFT.Ahmedabad.toLocaleString("en-IN")} sq ft in Ahmedabad), the middle monthly EMI is about ${p.ratio.toFixed(1)} times the middle rent in Pune and ${a.ratio.toFixed(1)} times in Ahmedabad. The EMI leaves out the down payment, registration costs and maintenance. This is an illustration, not advice.`,
    },
    {
      q: "Where do I start if I am moving to either city for work?",
      a: "Start from your office location, not the city. Put your workplace area, rent budget and longest acceptable commute into the area finder, then compare the three areas it shows. Visit at your own commute hour before signing.",
    },
    {
      q: "How current are these figures?",
      a: `They are indicative asking prices and rents from public property portals, checked ${DATA_AS_OF}. Commute times are Google Maps typical-traffic midpoints for a weekday 9:30 am start and vary by route and hour.`,
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Area finder", path: "/area-finder" }, { name: "Pune vs Ahmedabad", path }])} />
      <JsonLd data={webPageLd({ path, name: "Pune vs Ahmedabad: rent, price and commute", description: short })} />
      <section className="hero-navy text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 md:pt-24 md:pb-20">
          <h1 className="font-heading font-bold text-4xl md:text-6xl leading-[1.08] mb-6 max-w-3xl">Pune vs Ahmedabad: rent, price and commute</h1>
          <p className="font-body text-lg text-primary-foreground/85 leading-relaxed measure">Moving between the two, or choosing one for work? Here is how the two cities compare on the same measures, using the same data as the area finder.</p>
        </div>
      </section>
      <ShortAnswer updated={formatDate(PAGE_DATES[path])}>{short}</ShortAnswer>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-3xl text-primary mb-6">Side by side</h2>
          <div className="overflow-x-auto rounded-2xl border border-border bg-white">
            <table className="w-full min-w-[40rem] text-left font-body text-sm">
              <caption className="sr-only">Pune and Ahmedabad compared on rent, price, commute and buy maths</caption>
              <thead className="bg-muted text-primary"><tr><th scope="col" className="p-3 font-semibold">Measure</th><th scope="col" className="p-3 font-semibold">Pune</th><th scope="col" className="p-3 font-semibold">Ahmedabad</th></tr></thead>
              <tbody className="divide-y divide-border">
                {rows.map(([k, x, y]) => (
                  <tr key={k}><th scope="row" className="p-3 font-semibold text-primary">{k}</th><td className="p-3">{x}</td><td className="p-3">{y}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="font-body text-xs text-foreground-muted mt-3 measure">Typical asking ranges from public portals, checked {DATA_AS_OF}. Rent figures for some Ahmedabad areas, including GIFT City and Gandhinagar, are marked thin and being verified locally.</p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-white p-6">
            <h2 className="font-heading font-semibold text-xl text-primary mb-3">How to read the commute rows</h2>
            <p className="font-body text-sm text-foreground-muted leading-relaxed">Each city has its own set of workplace areas: {list(HUBS.Pune)} in Pune and {list(HUBS.Ahmedabad)} in Ahmedabad. An area counts as close when it is within the stated minutes of at least one of them. That is why the totals are a guide, and your own office location is what decides.</p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6">
            <h2 className="font-heading font-semibold text-xl text-primary mb-3">What this comparison leaves out</h2>
            <p className="font-body text-sm text-foreground-muted leading-relaxed">Salary, job market, schools, climate, healthcare and family ties are not in the data. Treat the table as the housing-cost and commute part of the decision, not the whole of it.</p>
          </div>
          <div className="md:col-span-2 flex flex-wrap gap-3">
            <Link href="/area-finder/pune" className="inline-flex min-h-12 items-center rounded-lg bg-primary px-6 font-body font-semibold text-primary-foreground hover:bg-primary/90">See all Pune areas</Link>
            <Link href="/area-finder/ahmedabad" className="inline-flex min-h-12 items-center rounded-lg border border-primary px-6 font-body font-semibold text-primary hover:bg-primary hover:text-primary-foreground">See all Ahmedabad areas</Link>
            <Link href="/area-finder" className="inline-flex min-h-12 items-center rounded-lg px-6 font-body font-semibold text-secondary underline underline-offset-2">Rank areas for your answers</Link>
          </div>
          <p className="md:col-span-2 font-body text-xs text-foreground-muted measure">For education only: indicative figures from public sources, not advice, an offer or a valuation. Check details yourself before you rent or buy. Last checked {DATA_AS_OF}.</p>
        </div>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedGuides items={[
        { href: "/area-finder/pune", title: "Rent in Pune by area", note: "All 31 Pune areas with rent, price and commute minutes." },
        { href: "/area-finder/ahmedabad", title: "Rent in Ahmedabad by area", note: "All 21 Ahmedabad areas with rent, price and commute minutes." },
        { href: "/blog/renting-a-flat-pune-ahmedabad-checklist", title: "Renting a flat checklist", note: "What to check before you rent in either city." },
      ]} />
      <OfficialSources keys={["maharera", "gujrera"]} />
    </>
  );
}
