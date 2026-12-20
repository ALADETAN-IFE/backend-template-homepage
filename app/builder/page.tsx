import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import BlueprintBuilder from "./BlueprintBuilder";

export const metadata: Metadata = {
  title: "Interactive Project Blueprint Builder",
  description:
    "Configure your Node.js + Express backend stack (Monolith or Microservices, TypeScript or JavaScript, Docker or PM2, JWT Auth, Zod) and preview the generated folder tree and CLI command.",
  alternates: {
    canonical: "/builder",
  },
};

export default function BuilderPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-32 pb-24 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <header className="space-y-4 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Interactive Tool
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
              Backend Blueprint Builder
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Plan your Express.js backend before running the CLI. Toggle
              architecture, language, security middleware, authentication, and
              deployment options to inspect the exact folder structure and starter
              configuration.
            </p>
          </header>

          <BlueprintBuilder />

          <section className="glass rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold">Want deeper architectural context?</h2>
              <p className="text-sm text-muted-foreground">
                Read our documentation on Monolith vs. Microservices, JWT hashing,
                and Docker/PM2 deployment.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/docs/architecture"
                className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
              >
                Architecture Docs
              </Link>
              <Link
                href="/guides"
                className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
              >
                Engineering Guides
              </Link>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
