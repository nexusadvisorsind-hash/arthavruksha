import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { blogPosts, getPostBySlug, type BlogPost } from "@/lib/blog-posts";
import { pageMeta, isoDate, SITE_URL, breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqSection } from "@/components/seo/faq-section";
import { OfficialSources, type SourceKey } from "@/components/seo/official-sources";
import { BLOG_FAQS } from "@/lib/blog-faqs";
import { ArrowRight, ArrowLeft, Clock, Calendar } from "lucide-react";

const categoryColors: Record<string, string> = {
  "Mutual Funds": "bg-secondary/10 text-secondary",
  "Real Estate": "bg-green-soft text-green",
  Insurance: "bg-accent/15 text-accent-foreground",
  Loans: "bg-primary/10 text-primary",
  "Personal Finance": "bg-secondary/10 text-secondary",
};

const categoryLink: Record<string, string> = {
  "Mutual Funds": "/mutual-funds",
  "Real Estate": "/real-estate",
  Insurance: "/insurance",
  Loans: "/loans",
  "Personal Finance": "/about-us",
};

type BlogPostParams = { params: Promise<{ slug: string }> };


/** Renders [text](url) inside a paragraph as a plain, followed link. External links open in a new tab with rel="noopener" only. */
function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  const cls = "text-secondary underline underline-offset-2 hover:text-primary";
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    parts.push(
      href.startsWith("/")
        ? <Link key={k++} href={href} className={cls}>{label}</Link>
        : <a key={k++} href={href} target="_blank" rel="noopener" className={cls}>{label}</a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: BlogPostParams) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return pageMeta({ title: post.seoTitle ?? (post.title.length + 16 <= 62 ? `${post.title} | Assetzpro` : post.title), description: post.excerpt, path: `/blog/${post.slug}`, type: "article" });
}

/** Named author by category, from the registrations each person holds. Categories without a matching named professional stay with the firm. */
/** Regulator links shown at the foot of each post, chosen by category and by the city in the slug. */
function sourcesFor(post: BlogPost): SourceKey[] {
  const slug = post.slug;
  switch (post.category) {
    case "Mutual Funds": return ["amfi", "sebi", "scores", ...(/elss|tax/.test(slug) ? (["it"] as SourceKey[]) : [])];
    case "Insurance": return ["irdai", "bima"];
    case "Loans": return ["rbi", "cibil"];
    case "Real Estate": {
      const guj = /ahmedabad|gift|bopal|shela|dholera|gujarat/.test(slug);
      const mah = /pune|amanora|magarpatta|kharadi|hadapsar|mundhwa|maharashtra/.test(slug) || !guj;
      return [...(mah ? (["maharera"] as SourceKey[]) : []), ...(guj ? (["gujrera"] as SourceKey[]) : []), ...(/dholera/.test(slug) ? (["dholera"] as SourceKey[]) : [])];
    }
    default: return ["sebi", "rbi", "irdai"];
  }
}

const AUTHORS: Partial<Record<BlogPost["category"], { name: string; credential: string }>> = {
  "Mutual Funds": { name: "Anup Vatyani", credential: "AMFI-registered Mutual Fund Distributor, ARN 106715" },
  "Real Estate": { name: "Pavan Vatyani", credential: "MahaRERA registered agent, A52100037796" },
  Insurance: { name: "Menka Motwani", credential: "IRDAI individual insurance agent" },
};
/** Posts that were substantively rewritten after their first date. */
const UPDATED: Record<string, { iso: string; label: string }> = {
  "how-to-check-rera-registration-maharashtra-gujarat": { iso: "2026-12-07", label: "7 December 2026" },
  "leave-and-license-agreement-pune-explained": { iso: "2026-12-07", label: "7 December 2026" },
};

export default async function BlogPost({ params }: BlogPostParams) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const others = blogPosts.filter((p) => p.slug !== post.slug);
  const related = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 2);
  const faqs = BLOG_FAQS[post.slug];
  const wordCount = post.sections.reduce((n, sec) => n + sec.body.join(" ").split(/\s+/).length, 0);

  const author = AUTHORS[post.category];
  const updated = UPDATED[post.slug];
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: isoDate(post.date),
    dateModified: UPDATED[post.slug]?.iso ?? isoDate(post.date),
    articleSection: post.category,
    wordCount,
    inLanguage: "en-IN",
    image: `${SITE_URL}/og-image.png`,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: author
      ? { "@type": "Person", name: author.name, url: `${SITE_URL}/about-us`, jobTitle: author.credential, worksFor: { "@id": `${SITE_URL}/#organization` } }
      : { "@type": "Organization", name: "Assetzpro Services", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "Assetzpro Services",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-icon-192.png` },
    },
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbLd([{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])} />
      <section className="hero-navy text-primary-foreground">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 md:pt-20 md:pb-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-body text-primary-foreground/80 hover:text-accent transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> All Articles
          </Link>
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold font-body mb-5 ${categoryColors[post.category]}`}
          >
            {post.category}
          </span>
          <h1 className="font-heading font-bold text-3xl md:text-4xl leading-tight mb-6">{post.title}</h1>
          <div className="flex items-center gap-5 font-body text-sm text-primary-foreground/80">
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {updated ? `Updated ${updated.label}` : post.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {post.readTime}</span>
          </div>
          {author && <p className="font-body text-sm text-primary-foreground/80 mt-3">By {author.name}, {author.credential}</p>}
        </div>
      </section>

      <article className="py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-14">
          <aside className="hidden lg:block">
            <nav aria-label="In this article" className="sticky top-24">
              <p className="font-body text-sm font-semibold text-primary mb-3">In this article</p>
              <ul className="space-y-2 border-l border-border">
                {post.sections.map((s, i) => s.heading && (
                  <li key={i}>
                    <a href={`#s${i}`} className="block -ml-px border-l-2 border-transparent pl-3 font-body text-sm text-foreground-muted hover:text-primary hover:border-accent transition-colors">{s.heading}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        <div className="max-w-3xl">
          <p className="font-body text-lg text-foreground-muted leading-relaxed mb-8 border-l-4 border-l-accent pl-5">
            {post.excerpt}
          </p>
          <div className="space-y-8">
            {post.sections.map((s, i) => (
              <div key={i}>
                {s.heading && (
                  <h2 id={`s${i}`} className="font-heading font-semibold text-xl md:text-2xl text-primary mb-3">{s.heading}</h2>
                )}
                {s.body.map((p, j) => (
                  <p key={j} className="font-body text-base text-foreground-muted leading-relaxed mb-4">
                    {renderInline(p)}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <p className="font-body text-xs text-foreground-muted mt-8 measure">
            {post.category === "Mutual Funds" && "Mutual Fund investments are subject to market risks, read all scheme related documents carefully. "}
            {post.category === "Insurance" && "Insurance is the subject matter of solicitation. "}
            This article is general information, not a recommendation. Rules and rates change, so check the current position with the regulator or lender.
          </p>
          {post.links && (
            <ul className="font-body text-sm text-foreground-muted mt-3 space-y-1">
              {post.links.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-secondary underline underline-offset-2 hover:text-primary">{l.label}</Link></li>
              ))}
            </ul>
          )}
          <p className="font-body text-sm text-foreground-muted mt-3">
            Related service: <Link href={categoryLink[post.category]} className="text-secondary underline underline-offset-2 hover:text-primary">{post.category === "Personal Finance" ? "About the team" : post.category}</Link>
          </p>

          <div className="mt-12 bg-green-soft border border-green/20 rounded-2xl p-7 text-center">
            <p className="font-heading font-semibold text-primary mb-2">Have a question about this?</p>
            <p className="font-body text-sm text-foreground-muted mb-5">
              Write to info@assetzpro.com to talk through your specific situation — no pressure, no obligation.
            </p>
            <Button asChild variant="green" size="lg">
              <Link href="/contact">Contact <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
        </div>
      </article>

      <OfficialSources keys={sourcesFor(post)} />

      {faqs && <FaqSection faqs={faqs} heading="Common questions about this topic" />}

      {related.length > 0 && (
        <section className="py-16 bg-surface border-t border-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-bold text-2xl text-primary mb-8 text-center">More Articles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="card-lift bg-background border border-border rounded-2xl p-6 group"
                >
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold font-body mb-3 ${categoryColors[r.category]}`}
                  >
                    {r.category}
                  </span>
                  <h3 className="font-heading font-semibold text-primary mb-2 group-hover:text-secondary transition-colors">
                    {r.title}
                  </h3>
                  <p className="font-body text-sm text-foreground-muted leading-relaxed">{r.excerpt}</p>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href={categoryLink[post.category]}
                className="font-body text-sm font-semibold text-secondary hover:underline"
              >
                Explore {post.category} services →
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
