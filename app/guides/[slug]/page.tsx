import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { GUIDES, getGuideBySlug } from "@/lib/guides";
import { siteUrl } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: "Guide Not Found" };
  }
  return {
    title: guide.title,
    description: guide.description,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
  };
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    author: {
      "@type": "Person",
      name: "IfeCodes",
      url: "https://ifecodes.xyz",
    },
    url: `${siteUrl}/guides/${guide.slug}`,
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-32 pb-24 px-4">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />

        <article className="max-w-3xl mx-auto space-y-10">
          <div className="space-y-4 border-b border-white/[0.06] pb-8">
            <Link
              href="/guides"
              className="inline-block text-xs font-semibold text-accent hover:underline"
            >
              ← All Engineering Guides
            </Link>
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="px-2.5 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">
                {guide.category}
              </span>
              <span>{guide.readingTime}</span>
              <span>·</span>
              <time dateTime={guide.publishedAt}>{guide.publishedAt}</time>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              {guide.title}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {guide.description}
            </p>
          </div>

          <div className="space-y-10">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-muted-foreground leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {section.code && (
                  <pre className="bg-black/50 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm text-accent overflow-x-auto leading-relaxed">
                    {section.code}
                  </pre>
                )}
              </section>
            ))}
          </div>

          <aside className="glass rounded-2xl p-6 md:p-8 space-y-4 border border-accent/20">
            <h2 className="text-lg font-bold">Ready to scaffold this setup?</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Use our interactive Blueprint Builder to preview the generated files
              and copy the exact CLI command.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/builder"
                className="px-5 py-2.5 bg-accent text-[#09090b] font-semibold rounded-xl text-sm hover:bg-cyan-300 transition"
              >
                Open Blueprint Builder
              </Link>
              <Link
                href="/docs"
                className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
              >
                Read Full Docs
              </Link>
            </div>
          </aside>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
