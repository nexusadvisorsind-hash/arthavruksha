import { pageMeta, breadcrumbLd, formatDate, PAGE_DATES } from "@/lib/seo";
import { OfficialSources } from "@/components/seo/official-sources";
import { ShortAnswer } from "@/components/seo/short-answer";
import { JsonLd } from "@/components/seo/json-ld";
import { TopicGuides } from "@/components/seo/topic-guides";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { ScrollTimeline } from "@/components/scroll-timeline";
import {
  Target,
  Compass,
  Users,
  ArrowRight,
  BadgeCheck,
  ShieldCheck,
  Scale,
  Heart,
  Handshake,
  Landmark,
} from "lucide-react";

const goals = [
  {
    icon: Target,
    title: "One Team for All Your Finances",
    body: "Instead of visiting four different people for your investments, property, insurance and loans, all of it comes under one accountable, transparent relationship — so your advice actually fits together.",
  },
  {
    icon: ShieldCheck,
    title: "Always By the Book",
    body: "Work stays strictly within SEBI, AMFI, RERA and IRDAI rules. Misleading titles are never used, and advice is never given where no licence permits it.",
  },
  {
    icon: Scale,
    title: "Nothing Hidden from You",
    body: "Every commission earned, every disclosure, every risk — stated plainly, so you can decide with full information, not sales pressure.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Your money is treated with the same care as family money",
    body: "Only what would be comfortable to recommend to a family member is suggested.",
  },
  {
    icon: Handshake,
    title: "Honest, even when it costs commission",
    body: "If a product is not right for you, it is said plainly, even if that means a smaller commission.",
  },
];

export const metadata = pageMeta({
  title: 'About Anup & Pavan Vatyani | Assetzpro',
  description: 'Meet the founders: Anup Vatyani, AMFI-registered distributor (ARN 106715), and Pavan Vatyani, MahaRERA-registered agent. Meetings by appointment in Pune and Ahmedabad.',
  path: '/about-us',
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Anup Vatyani",
      jobTitle: "Founder — Mutual Funds & Regulatory Affairs, Assetzpro Services",
      description:
        "AMFI-registered Mutual Fund Distributor (ARN 106715) with 24+ years in banking and financial services.",
      knowsAbout: ["Mutual Funds", "GIFT City IFSC", "Regulatory Compliance", "Investor Education"],
      worksFor: { "@id": "https://assetzpro.com/#organization" },
      sameAs: ["https://giftcityfunds.in/"],
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", credentialCategory: "AMFI registration", name: "AMFI-Registered Mutual Fund Distributor, ARN 106715", recognizedBy: { "@type": "Organization", name: "Association of Mutual Funds in India" } },
        { "@type": "EducationalOccupationalCredential", credentialCategory: "RERA registration", name: "GujRERA real estate agent, AG/AHMEDABAD/AHMEDABAD CITY/A403336/200529", recognizedBy: { "@type": "Organization", name: "Gujarat Real Estate Regulatory Authority" } },
      ],
    },
    {
      "@type": "Person",
      name: "Pavan Vatyani",
      jobTitle: "Founder — Real Estate & Digital Strategy, Assetzpro Services",
      description:
        "MahaRERA-registered real estate professional (A52100037796) with 22+ years in real estate, finance and digital transformation.",
      knowsAbout: ["Real Estate", "RERA Compliance", "Digital Transformation"],
      worksFor: { "@id": "https://assetzpro.com/#organization" },
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", credentialCategory: "RERA registration", name: "MahaRERA real estate agent, A52100037796", recognizedBy: { "@type": "Organization", name: "Maharashtra Real Estate Regulatory Authority" } },
      ],
    },
  ],
};

const founders = [
  {
    initials: "AV",
    name: "Anup Vatyani",
    role: "Founder — Mutual Funds & Regulatory Affairs",
    bio: "Anup Vatyani has over 24 years of experience in the banking and financial services industry. An ex-banker with a decade of experience as a Mutual Fund Distributor, he brings deep domain expertise in financial products, regulatory frameworks, and investor education.",
    credentials: [
      "24+ years in banking & financial services",
      "Ex-banker",
      "Gujarat RERA Registered — AG/AHMEDABAD/AHMEDABAD CITY/A403336/200529",
      "AMFI-Registered Mutual Fund Distributor — ARN 106715",
      "A decade of dedicated Mutual Fund Distribution (MFD) experience",
      "Focus area: GIFT City / IFSC fund structures, regulatory frameworks, investor education",
    ],
  },
  {
    initials: "PV",
    name: "Pavan Vatyani",
    role: "Founder — Real Estate & Digital Strategy",
    bio: "Pavan Vatyani brings 22+ years of experience across Real Estate, Finance and Digital Transformation, having worked in leadership roles with organisations including 99acres, AllCheckDeals, Bajaj Finance and DigitalMutation.",
    credentials: [
      "22+ years in Real Estate, Finance & Digital Transformation",
      "Leadership roles at 99acres, AllCheckDeals, Bajaj Finance & DigitalMutation",
      "MahaRERA Registered Real Estate Agent — A52100037796",
      "Focus area: property transaction structuring, digital-first client experience",
    ],
  },
];

const otherDesks = [
  {
    icon: ShieldCheck,
    role: "Insurance Desk",
    note: "Menka Motwani, a licensed insurance agent (IRDAI), explains life, health, motor and business policies from the insurers she is appointed with.",
  },
  {
    icon: Landmark,
    role: "Loans & Credit Desk",
    note: "Pavan Vatyani works with partner banks and NBFCs on home loans, business finance and personal loans.",
  },
];

export default function AboutUs() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "About", path: "/about-us" }])} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <section className="hero-home text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 md:pt-24 md:pb-20 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <Reveal>
            <h1 className="font-heading font-bold text-4xl md:text-6xl leading-[1.08] mb-6 max-w-3xl">Steady, plain-spoken, by the book</h1>
            <p className="font-body text-lg text-primary-foreground/85 leading-relaxed measure">
              Assetzpro Services brings real estate, mutual funds, insurance and loans under one team. Each is handled by an individually registered professional, explained in plain language, with no quick wins promised.
            </p>
          </Reveal>
          <Image src="/brand/logo-icon-192.png" alt="Assetzpro Services" width={160} height={160} className="hidden md:block h-36 w-auto" />
        </div>
      </section>
      <ShortAnswer updated={formatDate(PAGE_DATES["/about-us"])}>Assetzpro Services is a family business in Pune and Ahmedabad that helps with property, mutual funds, insurance and loans. The registrations are held by the individuals named on this page: Anup Vatyani (AMFI mutual fund distributor and GujRERA agent), Pavan Vatyani (MahaRERA agent) and Menka Motwani (IRDAI insurance agent). Meetings are by appointment.</ShortAnswer>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1fr] gap-12">
          <Reveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-5">Why did Assetzpro start?</h2>
            <p className="font-heading text-xl md:text-2xl text-primary leading-snug measure">
              Too many people get fragmented, sometimes conflicting advice from agents who cannot see the whole picture.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-body text-lg text-foreground-muted leading-relaxed measure mb-5">
              The idea was one team to call for investments, property, insurance and credit, where the people actually talk to each other.
            </p>
            <p className="font-body text-lg text-foreground-muted leading-relaxed measure">
              The aim is to become a trusted financial services partner for families and small businesses in Maharashtra and Gujarat, handled by people who are properly licensed and accountable to you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-3">What does Assetzpro commit to?</h2>
            <p className="font-body text-foreground-muted measure">They shape every conversation with a client.</p>
          </div>
          <ScrollTimeline items={goals.map((g) => ({ title: g.title, body: g.body }))} accent="#0F8A5F" />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-forest text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1fr] gap-12">
          <Reveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-5">How do the four services fit together?</h2>
            <p className="font-body text-lg text-primary-foreground/80 leading-relaxed measure">
              Physical assets like property sit alongside liquid assets like mutual funds, with insurance and credit to protect and finance them. Looking at all four together gives a steadier base than depending on one thing going right.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-6">
              {values.map((v) => (
                <li key={v.title} className="border-l-4 border-accent pl-5">
                  <h3 className="font-heading font-semibold text-xl mb-1">{v.title}</h3>
                  <p className="font-body text-primary-foreground/80 leading-relaxed">{v.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-3">Meet the founders</h2>
          <p className="font-body text-foreground-muted mb-12 measure">Led directly by its founders, so every client works with people who are personally licensed and personally accountable.</p>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-14 mb-14">
            {founders.map((f) => (
              <article key={f.name}>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground font-heading font-bold text-lg flex items-center justify-center shrink-0">{f.initials}</div>
                  <div>
                    <h3 className="font-heading font-bold text-2xl text-primary">{f.name}</h3>
                    <p className="font-body text-sm font-semibold text-secondary">{f.role}</p>
                  </div>
                </div>
                <p className="font-body text-foreground-muted leading-relaxed mb-5 measure">{f.bio}</p>
                <ul className="space-y-2">
                  {f.credentials.map((c) => (
                    <li key={c} className="flex gap-2 items-start">
                      <BadgeCheck className="h-4 w-4 text-green shrink-0 mt-1" />
                      <span className="font-body text-sm text-foreground-muted leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-8 border-t border-border pt-10">
            {otherDesks.map((d) => (
              <div key={d.role} className="flex gap-4 items-start">
                <d.icon className="h-7 w-7 text-secondary shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold text-lg text-primary mb-1">{d.role}</h3>
                  <p className="font-body text-sm text-foreground-muted leading-relaxed">{d.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-semibold text-xl text-primary mb-5">Who holds which registration?</h2>
          <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3">
            {[
              "Anup Vatyani: AMFI-registered Mutual Fund Distributor",
              "Pavan Vatyani: MahaRERA registered real estate agent",
              "Anup Vatyani: GujRERA registered real estate agent",
              "Personal data handled under the DPDP Act 2023",
            ].map((b) => (
              <li key={b} className="flex items-center gap-2 font-body text-sm text-foreground">
                <BadgeCheck className="h-4 w-4 text-green shrink-0" /> {b}
              </li>
            ))}
          </ul>
          <p className="font-body text-sm text-foreground-muted mt-6 measure">
            Assetzpro Services is based in Pune and Ahmedabad. It is not affiliated with Assetz Property Group or any other company with a similar name.
          </p>
        </div>
      </section>

      <TopicGuides category="Personal Finance" heading="Guides on how Assetzpro approaches money" />

      <section className="py-16 md:py-20 hero-navy text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
          <div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-3">Want to know more before you get in touch?</h2>
            <p className="font-body text-primary-foreground/85 measure">Credentials and ways of working are explained in a short call. No pressure, no obligation.</p>
          </div>
          <div><Button asChild variant="gold" size="lg"><Link href="/contact">Contact <ArrowRight className="ml-2 h-5 w-5" /></Link></Button></div>
        </div>
      </section>
      <OfficialSources keys={["amfi", "irdai", "maharera", "gujrera"]} />
    </>
  );
}
