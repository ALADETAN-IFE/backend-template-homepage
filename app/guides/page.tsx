import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Engineering Guides",
  description:
    "In-depth Node.js and Express.js engineering guides covering monolith vs. microservices architecture, production security, Zod validation, and JWT authentication.",
  alternates: {
    canonical: "/guides",
  },
};

export default function GuidesIndexPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-32 pb-24 px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <header className="space-y-4 border-b border-white/[0.06] pb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Engineering Guides
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Backend Architecture &amp; Security Guides
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Practical deep dives into building, securing, and scaling Node.js and
              Express.js APIs in production.
            </p>
          </header>

          <div className="grid gap-6">
            {GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="glass rounded-2xl p-6 md:p-8 border border-white/5 hover:border-accent/30 transition-all duration-300 block space-y-3 group"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="px-2.5 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">
                    {guide.category}
                  </span>
                  <span>{guide.readingTime}</span>
                  <span>·</span>
                  <time dateTime={guide.publishedAt}>{guide.publishedAt}</time>
                </div>
                <h2 className="text-xl md:text-2xl font-bold tracking-tight group-hover:text-accent transition-colors">
                  {guide.title}
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {guide.description}
                </p>
                <span className="inline-block text-xs font-semibold text-accent pt-1">
                  Read guide →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
