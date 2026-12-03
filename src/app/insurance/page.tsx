import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { ShortAnswer } from "@/components/seo/short-answer";
import { FaqSection } from "@/components/seo/faq-section";
import { OfficialSources } from "@/components/seo/official-sources";
import { RelatedGuides } from "@/components/seo/related-guides";
import { TopicGuides } from "@/components/seo/topic-guides";
import { breadcrumbLd, webPageLd, formatDate, PAGE_DATES, SITE_URL } from "@/lib/seo";
import { NearYou, PUNE_AREA_LINE, AHMEDABAD_AREA_LINE, MEET_LINE } from "@/components/near-you";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getPostBySlug } from "@/lib/blog-posts";
import {
  ArrowRight,
  BadgeCheck,
  HeartPulse,
  Car,
  Building2,
  ShieldPlus,
  Umbrella,
  MessageSquare,
  Scale as ScaleIcon,
  FileSignature,
  ChevronDown,
} from "lucide-react";
import { InsuranceNeedsCalculator } from "@/components/insurance-needs-calculator";
import { Reveal } from "@/components/reveal";
import { InPageNav } from "@/components/in-page-nav";
import { ScrollTimeline } from "@/components/scroll-timeline";

export const metadata = pageMeta({
  title: 'Insurance Agent in Pune & Ahmedabad: Term, Health, Motor',
  description: 'IRDAI-registered insurance agent in Pune and Ahmedabad for term, life, health, motor and business insurance. Compare insurers and estimate the cover you need.',
  path: '/insurance',
});

const products = [
  {
    icon: Umbrella,
    title: "Term Life Insurance",
    body: "The simplest, most affordable way to protect your family's income if something happens to you. A large cover amount for a small premium — no savings component, just pure protection so your family isn't left in a financial crisis.",
  },
  {
    icon: ShieldPlus,
    title: "Whole Life Insurance",
    body: "Lifelong coverage that combines protection with a savings or investment element, so the policy also builds some value over time in addition to the death benefit.",
  },
  {
    icon: HeartPulse,
    title: "Health Insurance",
    body: "Individual and family floater plans that cover hospital bills, surgeries, and critical illness treatment. With medical costs rising every year, this is often the single most important policy a family can have.",
  },
  {
    icon: Car,
    title: "Motor Insurance",
    body: "Comprehensive and third-party cover for your car or two-wheeler — both personal and commercial vehicles. Menka Motwani explains add-ons like zero-depreciation cover so you are not underinsured after an accident.",
  },
  {
    icon: Building2,
    title: "Commercial Risk Cover",
    body: "Property, liability, and business-interruption insurance for business owners — protecting your shop, office, or warehouse against fire, theft, and the income loss that follows.",
  },
];

const howItWorks = [
  { icon: MessageSquare, title: "Your risks come first", body: "Every family and business has a different risk profile. Menka Motwani asks the right questions to work out what actually needs protecting." },
  { icon: ScaleIcon, title: "Policies are compared for you", body: "Menka Motwani compares coverage, exclusions and premiums across the insurers she is appointed with, so the choice rests on facts, not on a single brochure." },
  { icon: FileSignature, title: "The fine print is explained", body: "Menka Motwani explains exclusions, waiting periods and the claim process in plain language before you sign anything." },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Insurance Distribution",
  name: "Life, Health, Motor & Business Insurance",
  description:
    "Individually registered insurance agent comparing term life, health, motor and commercial insurance across multiple insurers in Maharashtra & Gujarat.",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [
    { "@type": "State", name: "Maharashtra" },
    { "@type": "State", name: "Gujarat" },
  ],
};

const navItems = [
  { id: "cover-calculator", label: "How much cover" },
  { id: "policy-types", label: "Policy types" },
  { id: "how-it-works", label: "How it works" },
  { id: "why-compare", label: "Why compare" },
];

const faqs = [
  {
    "q": "What is the difference between term and whole life insurance?",
    "a": "Term insurance pays a sum to the family if the policyholder dies during the term, and pays nothing if the policyholder outlives it. Whole life insurance covers the person for life and usually costs more for the same cover. Which suits a family depends on the goal."
  },
  {
    "q": "How much term cover is enough?",
    "a": "It depends on income, loans, dependents and future goals such as a child's education. A common rule of thumb is a multiple of annual income, but it is only a starting point. The insurance needs calculator on this page works from your own numbers."
  },
  {
    "q": "Is the health cover from an employer enough?",
    "a": "Employer cover usually ends when the job does, and the amount may be small for a family. Many people keep a separate personal or family floater policy. Waiting periods and exclusions in each policy should be read before buying."
  },
  {
    "q": "Who explains the policy and the claim process?",
    "a": "Menka Motwani, an individually registered insurance agent (IRDAI), explains exclusions, waiting periods and the claim process before a policy is bought. Plans are offered only from the insurers she is appointed with."
  },
  {
    "q": "What can be done if a claim is rejected?",
    "a": "First write to the insurer's grievance team. If the reply is unsatisfactory, a complaint can be filed through Bima Bharosa, the IRDAI complaint portal, or with the Insurance Ombudsman."
  }
];

const related = [
  {
    "href": "/blog/how-much-term-insurance-cover-do-you-need",
    "title": "How much term cover do you need",
    "note": "Three ways to work out a starting figure."
  },
  {
    "href": "/blog/term-vs-whole-life-insurance",
    "title": "Term vs whole life insurance",
    "note": "Which type fits which goal."
  },
  {
    "href": "/calculators",
    "title": "Calculators hub",
    "note": "The insurance needs calculator and five more tools."
  }
];

export default function Insurance() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <JsonLd data={breadcrumbLd([{ name: "Life & Health Insurance in Pune & Ahmedabad", path: "/insurance" }])} />
      <JsonLd data={webPageLd({ path: "/insurance", name: "Life & Health Insurance in Pune & Ahmedabad", description: "Menka Motwani is an IRDAI-registered individual insurance agent, appointed with Aditya Birla Sun Life Insurance (Agency Code BK0222) for life insurance. She explains term, whole life, health, motor and business cover in plain language, and the cover calculator on this page gives a starting estimate. Insurance is the subject matter of solicitation." })} />

      <section className="hero-ins text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 md:pt-24 md:pb-20">
          <Reveal>
            <p className="inline-flex items-center gap-2 font-body text-sm text-primary-foreground/85 mb-5">
              <BadgeCheck className="h-4 w-4 text-accent" /> Menka Motwani, individual insurance agent (IRDAI), Aditya Birla Sun Life Insurance (Agency Code BK0222)
            </p>
            <h1 className="font-heading font-bold text-4xl md:text-6xl leading-[1.08] mb-6 max-w-3xl">Life and health insurance in Pune and Ahmedabad</h1>
            <p className="font-heading text-xl md:text-2xl text-primary-foreground/90 mb-5 max-w-3xl">Protect what matters most, in plain language</p>
            <p className="font-body text-lg text-primary-foreground/85 leading-relaxed measure mb-6">
              Life, health, motor and business insurance, compared across insurers, so you know exactly what you are covered for before you sign.
            </p>
            <p className="font-body text-xs text-primary-foreground/65">Insurance is the subject matter of solicitation.</p>
          </Reveal>
        </div>
      </section>

      <ShortAnswer updated={formatDate(PAGE_DATES["/insurance"])}>Menka Motwani is an IRDAI-registered individual insurance agent, appointed with Aditya Birla Sun Life Insurance (Agency Code BK0222) for life insurance. She explains term, whole life, health, motor and business cover in plain language, and the cover calculator on this page gives a starting estimate. Insurance is the subject matter of solicitation.</ShortAnswer>

      <InPageNav items={navItems} />

      <section id="cover-calculator" className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-3">How much term cover does your family need?</h2>
          <p className="font-body text-foreground-muted measure">Enter your income, loans and existing cover. The estimate is a starting point for a conversation, not a recommendation.</p>
        </div>
        <InsuranceNeedsCalculator />
      </section>

      <section id="policy-types" className="py-16 md:py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-8">Pick a cover to read about</h2>
          <div className="divide-y divide-border border-y border-border">
            {products.map((p, i) => (
              <details key={p.title} className="group py-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center gap-4 font-heading font-semibold text-xl text-primary">
                  <p.icon className="h-6 w-6 text-secondary shrink-0" />
                  <span className="flex-1">{p.title}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-secondary transition-transform group-open:rotate-180" />
                </summary>
                <p className="font-body text-foreground-muted leading-relaxed mt-3 pl-10 measure">{p.body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-3">How is the right cover chosen?</h2>
            <p className="font-body text-foreground-muted measure">Compare first, and understand the fine print before you decide.</p>
          </div>
          <ScrollTimeline items={howItWorks.map(({ title, body }) => ({ title, body }))} accent="#D4AF37" />
        </div>
      </section>

      <section id="why-compare" className="py-16 md:py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-l-4 border-accent pl-6">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-primary mb-3">Why compare before you buy?</h2>
          <p className="font-body text-lg text-foreground-muted leading-relaxed measure">
            Menka Motwani is an individually registered insurance agent (IRDAI), appointed with Aditya Birla Sun Life Insurance (Agency Code BK0222) for life insurance. Plans are offered only from the insurers she is appointed with, and the policy suggested is the one that fits your needs, not the one that pays the most commission.
          </p>
        </div>
      </section>

      {getPostBySlug("term-vs-whole-life-insurance") && (
        <section className="py-10 bg-background border-t border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="font-body text-sm text-foreground-muted mb-1">Related reading</p>
            <Link href="/blog/term-vs-whole-life-insurance" className="font-heading font-semibold text-xl text-primary hover:text-secondary transition-colors">
              {getPostBySlug("term-vs-whole-life-insurance")!.title} →
            </Link>
          </div>
        </section>
      )}

      <NearYou
        heading="Insurance agent near you in Pune and Ahmedabad"
        paragraphs={[
          `Searching for an insurance agent near you? Menka Motwani, an individually registered insurance agent (IRDAI), helps people in Pune and Ahmedabad with term insurance, life insurance, health insurance (individual, family floater and senior citizen plans), motor and two-wheeler insurance, home insurance, travel insurance and business insurance. Plans are offered only from the insurers she is appointed with.`,
          `In Pune this includes ${PUNE_AREA_LINE}. In Ahmedabad it includes ${AHMEDABAD_AREA_LINE}. ${MEET_LINE} Message the type of policy and your area on WhatsApp to start.`,
        ]}
        links={[{ href: "/pune", label: "Insurance, loans, SIP and property in Pune" }, { href: "/ahmedabad", label: "Insurance, loans, SIP and property in Ahmedabad" }]}
      />
      <FaqSection faqs={faqs} />

      <OfficialSources keys={["irdai", "bima"]} />

      <RelatedGuides items={related} />
      <TopicGuides category="Insurance" heading="All insurance guides" />

      <section className="py-16 md:py-20 hero-ins text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
          <div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-3">Not sure what you need?</h2>
            <p className="font-body text-primary-foreground/85 measure">Share a little about your family and your work, and Menka Motwani will show what is worth covering first.</p>
          </div>
          <div><Button asChild variant="gold" size="lg"><Link href="/contact">Contact <ArrowRight className="ml-2 h-5 w-5" /></Link></Button></div>
        </div>
      </section>
    </>
  );
}
