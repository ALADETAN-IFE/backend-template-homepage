import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Get in touch with the Backend Template Generator team for bug reports, feature requests, security disclosures, or general inquiries.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-32 pb-24 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <header className="space-y-4 border-b border-white/[0.06] pb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Contact &amp; Support
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Have a question about scaffolding a project, found a bug in a generated
              template, or want to collaborate? Choose the best channel below.
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-bold">Direct Email</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                For security vulnerabilities, partnership inquiries, or direct support
                from IfeCodes:
              </p>
              <a
                href="mailto:fortuneifealadetan01@gmail.com"
                className="inline-block text-sm font-semibold text-accent hover:underline break-all"
              >
                fortuneifealadetan01@gmail.com
              </a>
            </div>

            <div className="glass rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-bold">GitHub Issues</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Report reproducible CLI bugs, dependency issues, or request new
                scaffolding options:
              </p>
              <a
                href="https://github.com/ALADETAN-IFE/backend-template/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm font-semibold text-accent hover:underline"
              >
                Open an Issue on GitHub →
              </a>
            </div>

            <div className="glass rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-bold">Community Discussions</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ask architecture questions, share feedback, or propose new template
                patterns:
              </p>
              <Link
                href="/discussions"
                className="inline-block text-sm font-semibold text-accent hover:underline"
              >
                Join Discussions →
              </Link>
            </div>
          </div>

          <section className="glass rounded-2xl p-6 md:p-8 space-y-3">
            <h2 className="text-xl font-bold">Maintainer &amp; Portfolio</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Backend Template Generator is maintained by{" "}
              <a
                href="https://ifecodes.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-medium"
              >
                IfeCodes (ifecodes.xyz)
              </a>
              . Before opening a support ticket, you may also find immediate answers
              in our{" "}
              <Link href="/docs" className="text-accent hover:underline">
                Documentation
              </Link>{" "}
              or{" "}
              <Link href="/guides" className="text-accent hover:underline">
                Engineering Guides
              </Link>
              .
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
