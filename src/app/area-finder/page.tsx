import { pageMeta, breadcrumbLd, webPageLd, formatDate, PAGE_DATES } from "@/lib/seo";
import { OfficialSources } from "@/components/seo/official-sources";
import { JsonLd } from "@/components/seo/json-ld";
import { ShortAnswer } from "@/components/seo/short-answer";
import { FaqSection } from "@/components/seo/faq-section";
import { RelatedGuides } from "@/components/seo/related-guides";
import { LifeMoveQuiz } from "@/components/lifemove-quiz";
import Link from "next/link";
import { SITE_URL } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Where to Live in Pune or Ahmedabad: Area Finder | Assetzpro",
  description: "Answer a few quick questions and see three Pune or Ahmedabad areas that fit your workplace, rent budget and lifestyle, with indicative price and rent ranges.",
  path: "/area-finder",
});

const short = "This free area finder compares 52 areas in Pune and Ahmedabad against your workplace, rent budget, commute limit, lifestyle and traffic tolerance, then shows the three best matches. Prices and rents are indicative asking ranges from public portals, not offers.";

const faqs = [
  { q: "How is the match score worked out?", a: "It is an Assetzpro estimate out of 100. Commute time and how the area's typical 2BHK rent fits your budget are scored in bands, then weighted by whether you put time or money first. Lifestyle match adds points and heavier traffic than you can handle takes points off. It is a guide for shortlisting, not a valuation." },
  { q: "Where do the prices and rents come from?", a: "From public property portals and market pages, shown as ranges because they disagree. Commute times are the midpoint of Google Maps typical-traffic ranges for a weekday 9:30 am start. Figures are dated on the page." },
  { q: "Is my information saved?", a: "No. The quiz runs in your browser and nothing is stored. If you tap WhatsApp, your answers go into the message you choose to send." },
  { q: "Can I rely on the rent or buy verdict?", a: "It scores down payment, EMI against income, years of stay, job stability, comfort with a loan and buying plans out of 100, using a 9% loan over 20 years, 20% down and about 7% costs, with no price growth assumed. A lender decides actual eligibility." },
  { q: "Is the area finder free, and which cities does it cover?", a: "It is free and needs no sign-up. It covers 31 areas in Pune and 21 in Ahmedabad, including Hinjewadi, Baner, Kharadi, Magarpatta, Prahlad Nagar, Bopal, GIFT City and Gandhinagar." },
  { q: "Is this advice or a valuation?", a: "No. It is for education only: indicative figures from public sources, not advice, an offer or a valuation. Check details yourself before you rent or buy." },
];

const appLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${SITE_URL}/area-finder#app`,
  name: "Pune and Ahmedabad area finder",
  url: `${SITE_URL}/area-finder`,
  description: "Free tool that ranks 52 Pune and Ahmedabad areas by workplace, rent budget, commute limit, lifestyle and traffic tolerance.",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Any (runs in the browser)",
  inLanguage: "en-IN",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  provider: { "@type": "Organization", name: "Assetzpro Services", url: SITE_URL },
  areaServed: [{ "@type": "City", name: "Pune" }, { "@type": "City", name: "Ahmedabad" }],
};

const related = [
  { href: "/real-estate/pune", title: "Property in Pune", note: "Areas and MahaRERA checks." },
  { href: "/real-estate/ahmedabad", title: "Property in Ahmedabad", note: "Areas and GujRERA checks." },
  { href: "/real-estate#home-loan-check", title: "Home loan eligibility", note: "Estimate the loan your income could support." },
];

export default function AreaFinder() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Area finder", path: "/area-finder" }])} />
      <JsonLd data={appLd} />
      <JsonLd data={webPageLd({ path: "/area-finder", name: "Pune and Ahmedabad area finder", description: short })} />
      <section className="hero-navy text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 md:pt-24 md:pb-20">
          <h1 className="font-heading font-bold text-4xl md:text-6xl leading-[1.08] mb-6 max-w-3xl">Find the right area to live in Pune or Ahmedabad</h1>
          <p className="font-body text-lg text-primary-foreground/85 leading-relaxed measure">Around nine questions, about three minutes, nothing stored.</p>
        </div>
      </section>
      <ShortAnswer updated={formatDate(PAGE_DATES["/area-finder"])}>{short}</ShortAnswer>
      <section className="py-12 md:py-16 bg-background">
        <LifeMoveQuiz />
      </section>
      <section className="py-12 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-2xl text-primary mb-3">Browse the data first</h2>
          <p className="font-body text-foreground-muted leading-relaxed measure mb-4">
            See every area with its 2BHK rent, price per sq ft, traffic and commute minutes before you start: <Link href="/area-finder/pune" className="font-semibold text-primary underline">areas to live in Pune</Link> and <Link href="/area-finder/ahmedabad" className="font-semibold text-primary underline">areas to live in Ahmedabad</Link>.
          </p>
          <p className="font-body text-foreground-muted leading-relaxed measure">
            Or read an area in depth: <Link href="/area-finder/pune/kharadi" className="font-semibold text-primary underline">Kharadi</Link>, <Link href="/area-finder/pune/hinjewadi" className="font-semibold text-primary underline">Hinjewadi</Link>, or <Link href="/area-finder/pune-vs-ahmedabad" className="font-semibold text-primary underline">Pune vs Ahmedabad</Link>.
          </p>
        </div>
      </section>
      <FaqSection faqs={faqs} />
      <RelatedGuides items={related} />
      <OfficialSources keys={["maharera", "gujrera", "rbi"]} />
    </>
  );
}
