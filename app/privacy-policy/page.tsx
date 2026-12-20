import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Backend Template Generator (backend-template-generator.vercel.app), including disclosures for Google AdSense cookies, Vercel Analytics, and Giscus discussions.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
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
              Privacy Policy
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
            <h2 className="text-xl font-bold text-foreground">1. Overview</h2>
            <p>
              This Privacy Policy describes how{" "}
              <strong className="text-foreground">Backend Template Generator</strong>{" "}
              (accessible at{" "}
              <code className="text-accent bg-accent/5 px-1.5 py-0.5 rounded font-mono text-xs">
                https://backend-template-generator.vercel.app
              </code>
              , operated by{" "}
              <a
                href="https://ifecodes.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                IfeCodes
              </a>
              ) handles information when you browse our documentation, use our
              interactive Blueprint Builder, or participate in community discussions.
            </p>
            <p>
              We do not require user registration or sell personal information. Most
              features of this website — including reading documentation, engineering
              guides, and generating CLI commands in the Blueprint Builder — run
              without collecting personally identifiable data.
            </p>
          </section>

          <section className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <h2 className="text-xl font-bold text-foreground">
              2. Google AdSense &amp; Advertising Cookies
            </h2>
            <p>
              We use <strong className="text-foreground">Google AdSense</strong> to
              serve advertisements that support the ongoing maintenance and hosting of
              this free open-source documentation portal.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Third-party vendors, including Google, use cookies to serve ads based
                on a user&apos;s prior visits to this website or other websites on the
                internet.
              </li>
              <li>
                Google&apos;s use of advertising cookies enables it and its partners to
                serve ads to users based on their visit to this site and/or other
                sites.
              </li>
              <li>
                You may opt out of personalized advertising by visiting{" "}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Google Ads Settings
                </a>
                . You can also opt out of a third-party vendor&apos;s use of cookies
                for personalized advertising by visiting{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  aboutads.info
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <h2 className="text-xl font-bold text-foreground">
              3. Analytics &amp; Server Logs
            </h2>
            <p>
              This website uses <strong className="text-foreground">Vercel Analytics</strong>{" "}
              to measure aggregate traffic, page views, and performance metrics so we
              can improve documentation quality. Vercel Analytics is designed to
              collect aggregated usage statistics without tracking individual users
              across third-party websites.
            </p>
            <p>
              Standard HTTP request metadata (such as browser type, referring URL, and
              approximate region) may be processed temporarily by our hosting provider
              (Vercel) for security, DDoS mitigation, and reliability.
            </p>
          </section>

          <section className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <h2 className="text-xl font-bold text-foreground">
              4. Community Discussions (Giscus / GitHub)
            </h2>
            <p>
              Our{" "}
              <Link href="/discussions" className="text-accent hover:underline">
                Discussions
              </Link>{" "}
              page embeds <strong className="text-foreground">Giscus</strong>, an
              open-source comments system backed by GitHub Discussions. If you sign in
              with GitHub to post a comment or reaction, your interaction is governed by
              GitHub&apos;s Privacy Statement and your public GitHub profile settings.
            </p>
          </section>

          <section className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <h2 className="text-xl font-bold text-foreground">
              5. External Links &amp; Third-Party APIs
            </h2>
            <p>
              The homepage fetches public package download counts from the{" "}
              <code className="text-accent bg-accent/5 px-1.5 py-0.5 rounded font-mono text-xs">
                api.npmjs.org
              </code>{" "}
              API. Our documentation and footer also link to external platforms such
              as GitHub and npm. We are not responsible for the privacy practices of
              external websites.
            </p>
          </section>

          <section className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <h2 className="text-xl font-bold text-foreground">6. Contact</h2>
            <p>
              If you have questions about this Privacy Policy or wish to request
              clarification regarding data practices on this site, please contact{" "}
              <a
                href="mailto:fortuneifealadetan01@gmail.com"
                className="text-accent hover:underline"
              >
                fortuneifealadetan01@gmail.com
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" className="text-accent hover:underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
