import Link from "next/link";
import { blogPosts, type BlogPost } from "@/lib/blog-posts";

/**
 * A plain list of guides for one topic, so every article is linked from the service page it belongs to.
 * Pass a category for every article in it, or an explicit list of slugs for a city or area page.
 */
export function TopicGuides({ category, slugs, heading = "All guides on this topic" }: { category?: BlogPost["category"]; slugs?: string[]; heading?: string }) {
  const posts = slugs
    ? slugs.map((s) => blogPosts.find((p) => p.slug === s)).filter((p): p is BlogPost => Boolean(p))
    : blogPosts.filter((p) => p.category === category);
  if (posts.length === 0) return null;
  return (
    <section className="py-12 bg-surface border-t border-border" aria-labelledby="topic-guides">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="topic-guides" className="font-heading font-semibold text-xl text-primary mb-5">{heading}</h2>
        <ul className="grid md:grid-cols-2 gap-x-10 gap-y-1">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="inline-flex min-h-11 items-center font-body text-primary underline underline-offset-2 hover:text-secondary">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
