import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Backend Template Generator (@ifecodes/backend-template), its architecture philosophy, and its maintainer IfeCodes.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-32 pb-24 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <header className="space-y-4 border-b border-white/[0.06] pb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              About the Project
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Built to eliminate repetitive Express.js boilerplate
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Backend Template Generator is an open-source CLI and documentation hub
              created to help Node.js developers go from zero to a structured,
              production-ready API in seconds—without shipping unused dependencies.
            </p>
          </header>

          <section className="grid md:grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-6 md:p-8 space-y-3">
              <h2 className="text-xl font-bold">Why We Built It</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Most starter repositories are either too minimal to use in production
                or bloated with libraries you have to rip out. Instead of cloning a
                one-size-fits-all template, <code className="text-accent font-mono">npx @ifecodes/backend-template</code>{" "}
                compiles only the architecture, language, security middleware,
                validation, and deployment files you explicitly choose.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 md:p-8 space-y-3">
              <h2 className="text-xl font-bold">Design Principles</h2>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5 leading-relaxed">
                <li>Zero unused dependencies when optional features are disabled.</li>
                <li>First-class support for both TypeScript and JavaScript.</li>
                <li>Seamless progression from Monolith to Microservices.</li>
                <li>Fail-fast environment validation and interactive Swagger UI docs.</li>
              </ul>
            </div>
          </section>

          <section className="glass rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Maintainer</h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Backend Template Generator is created and maintained by{" "}
              <a
                href="https://ifecodes.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-medium"
              >
                IfeCodes
              </a>
              . The CLI is open source under the Apache-2.0 License, and all generated
              project templates are licensed under MIT so teams can build freely.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/builder"
                className="px-5 py-2.5 bg-accent text-[#09090b] font-semibold rounded-xl text-sm hover:bg-cyan-300 transition"
              >
                Try Blueprint Builder
              </Link>
              <Link
                href="/docs"
                className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
              >
                Read Documentation
              </Link>
              <a
                href="https://ifecodes.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
              >
                Visit ifecodes.xyz
              </a>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
