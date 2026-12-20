import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Backend Template Generator website, documentation, interactive Blueprint Builder, and open-source CLI usage.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-32 pb-24 px-4">
        <article className="max-w-3xl mx-auto space-y-10">
          <header className="space-y-4 border-b border-white/[0.06] pb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Legal &amp; Compliance
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Terms of Service
            </h1>
            <p className="text-sm text-muted-foreground">
              Last updated: December 20, 2026 · Operated by{" "}
              <a
                href="https://ifecodes.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                IfeCodes
              </a>
            </p>
          </header>

          <section className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <h2 className="text-xl font-bold text-foreground">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using{" "}
              <strong className="text-foreground">
                backend-template-generator.vercel.app
              </strong>{" "}
              (operated by{" "}
              <a
                href="https://ifecodes.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                IfeCodes
              </a>
              ), you agree to be bound by these Terms of Service and our{" "}
              <Link href="/privacy-policy" className="text-accent hover:underline">
                Privacy Policy
              </Link>
              . If you do not agree, please discontinue use of the website.
            </p>
          </section>

          <section className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <h2 className="text-xl font-bold text-foreground">
              2. Open-Source Licenses
            </h2>
            <p>
              The <code className="text-accent bg-accent/5 px-1.5 py-0.5 rounded font-mono text-xs">@ifecodes/backend-template</code>{" "}
              CLI tool is licensed under the{" "}
              <strong className="text-foreground">Apache License 2.0</strong>. Projects
              scaffolded by the CLI are generated under the{" "}
              <strong className="text-foreground">MIT License</strong>, allowing you
              to use, modify, and distribute your generated backend applications in
              personal or commercial products.
            </p>
          </section>

          <section className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <h2 className="text-xl font-bold text-foreground">
              3. Acceptable Use
            </h2>
            <p>
              You agree to use our documentation, Blueprint Builder, and community
              discussion forums lawfully and respectfully. You must not attempt to
              disrupt site availability, scrape or overload endpoints abusively, or
              post spam, malicious links, or abusive content in community discussions.
            </p>
          </section>

          <section className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <h2 className="text-xl font-bold text-foreground">
              4. Disclaimer of Warranties
            </h2>
            <p>
              All documentation, code examples, interactive blueprints, and generated
              templates are provided &ldquo;as is&rdquo; without warranty of any kind,
              express or implied. While we follow industry security best practices
              (such as Helmet, CORS, Rate Limiting, Zod validation, and password
              hashing), you are responsible for auditing, configuring environment
              secrets, and testing your own production deployments.
            </p>
          </section>

          <section className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <h2 className="text-xl font-bold text-foreground">
              5. Changes &amp; Contact
            </h2>
            <p>
              We may update these terms as the tool and documentation evolve. Questions
              may be directed to{" "}
              <a
                href="mailto:fortuneifealadetan01@gmail.com"
                className="text-accent hover:underline"
              >
                fortuneifealadetan01@gmail.com
              </a>
              .
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
