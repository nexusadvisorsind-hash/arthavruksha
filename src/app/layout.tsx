import type { Metadata } from "next";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { ConsentBanner } from "@/components/consent-banner";
import { SOCIAL_PROFILES, GOOGLE_PROFILE_URL, GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";

// Brand: Assetzpro Services. The GitHub repo and Vercel project keep their old names; only the domain and on-page brand changed.
// Production domain (custom domain connected in Vercel).
const siteUrl = "https://assetzpro.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  other: { "content-language": "en-IN" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  ...(GOOGLE_SITE_VERIFICATION || BING_SITE_VERIFICATION
    ? {
        verification: {
          ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
          ...(BING_SITE_VERIFICATION ? { other: { "msvalidate.01": BING_SITE_VERIFICATION } } : {}),
        },
      }
    : {}),
  title: {
    default: "Assetzpro Services: Property, Mutual Funds, Insurance & Loans",
    template: "%s | Assetzpro Services",
  },
  description:
    "Flats, shops and offices for rent, lease, buy and sell in Pune, Ahmedabad, GIFT City and Dholera, plus mutual funds, insurance and loans, through individually MahaRERA, GujRERA & AMFI registered professionals. Calculators for SIP, EMI, loan eligibility and insurance.",
  keywords: [
    "flat for rent in Pune",
    "property for rent in Pune",
    "office space for lease in Pune",
    "flats for sale in Pune",
    "real estate agent in Pune",
    "flat for rent in Ahmedabad",
    "property for rent in Ahmedabad",
    "office space for lease in Ahmedabad",
    "real estate agent in Ahmedabad",
    "GIFT City property",
    "Dholera plots",
    "mutual fund distributor Pune",
    "mutual fund distributor Ahmedabad",
    "AMFI registered mutual fund distributor",
    "SIP plans India",
    "SIP calculator online",
    "real estate broker Maharashtra",
    "real estate broker Gujarat",
    "MahaRERA certified property broker",
    "GujRERA certified property broker",
    "RERA registered real estate agent",
    "term insurance plans India",
    "life insurance calculator",
    "health insurance agent",
    "home loan eligibility calculator",
    "loan against property",
    "personal loan DSA",
    "financial services Pune Ahmedabad",
    "GIFT City IFSC mutual funds",
    "Anup Vatyani AMFI",
    "Pavan Vatyani real estate",
    "Assetzpro Services",
  ],
  authors: [{ name: "Assetzpro Services" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Assetzpro Services",
    title: "Assetzpro Services — Real Estate, Mutual Funds, Insurance & Loans",
    description:
      "One team for Real Estate, Mutual Funds, Insurance and Loans across Maharashtra & Gujarat — professionals individually AMFI, MahaRERA & GujRERA registered.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Assetzpro Services — Real Estate, Mutual Funds, Insurance & Loans",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Assetzpro Services — Real Estate, Mutual Funds, Insurance & Loans",
    description:
      "One licensed team for Real Estate, Mutual Funds, Insurance and Loans across Maharashtra & Gujarat.",
    images: ["/og-image.png"],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "Assetzpro Services",
  inLanguage: "en-IN",
  publisher: { "@id": `${siteUrl}/#organization` },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["FinancialService", "RealEstateAgent"],
  "@id": `${siteUrl}/#organization`,
  name: "Assetzpro Services",
  alternateName: ["Assetzpro", "Assetz Pro Services"],
  disambiguatingDescription:
    "Assetzpro Services is a Pune and Ahmedabad firm of individually registered professionals. It is not affiliated with Assetz Property Group or any other company with a similar name.",
  description:
    "Mutual Fund Distribution, Real Estate Broking, Insurance facilitation and Loan/DSA services across Maharashtra & Gujarat, India, delivered by individually AMFI, MahaRERA & GujRERA registered professionals.",
  url: siteUrl,
  logo: `${siteUrl}/brand/logo-icon-192.png`,
  image: `${siteUrl}/og-image.png`,
  areaServed: [
    { "@type": "State", name: "Maharashtra" },
    { "@type": "State", name: "Gujarat" },
    { "@type": "City", name: "Pune" },
    { "@type": "City", name: "Ahmedabad" },
    ...["Amanora Park Town", "Magarpatta", "Hadapsar", "Kharadi", "Mundhwa", "Keshav Nagar", "Viman Nagar", "Koregaon Park", "Kalyani Nagar"].map((name) => ({
      "@type": "Place",
      name: `${name}, Pune`,
    })),
    { "@type": "Place", name: "GIFT City, Gandhinagar" },
    { "@type": "Place", name: "Dholera, Gujarat" },
  ],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Amanora Park Town, Hadapsar",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411028",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "CG Road",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "380009",
      addressCountry: "IN",
    },
  ],
  email: "info@assetzpro.com",
  telephone: "+91-9022958266",
  // Approximate centre of Amanora Park Town, Hadapsar (Pune office). Replace with the exact pin from Google Maps once the profile is live.
  geo: { "@type": "GeoCoordinates", latitude: 18.5186, longitude: 73.9397 },
  ...(GOOGLE_PROFILE_URL ? { hasMap: GOOGLE_PROFILE_URL } : {}),
  ...(SOCIAL_PROFILES.length ? { sameAs: SOCIAL_PROFILES } : {}),
  founder: [
    { "@type": "Person", name: "Anup Vatyani", jobTitle: "Founder — Mutual Funds & Regulatory Affairs", telephone: "+91-9537533533" },
    { "@type": "Person", name: "Pavan Vatyani", jobTitle: "Founder — Real Estate & Digital Strategy", telephone: "+91-9022958266" },
  ],
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+91-9022958266", contactType: "customer service", areaServed: "IN", name: "Pavan Vatyani" },
    { "@type": "ContactPoint", telephone: "+91-9537533533", contactType: "customer service", areaServed: "IN", name: "Anup Vatyani" },
  ],
  knowsAbout: [
    "Mutual Funds",
    "SIP Investment",
    "Real Estate Broking",
    "RERA Compliance",
    "Life Insurance",
    "Health Insurance",
    "Home Loans",
    "Loan Against Property",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to main content</a>
        <ScrollProgress />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
        <ConsentBanner />
      </body>
    </html>
  );
}
