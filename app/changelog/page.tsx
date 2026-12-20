import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Changelog & Release History",
  description:
    "Curated release notes and ongoing maintenance history for @ifecodes/backend-template, from v1.0.0 through v1.6.0.",
  alternates: {
    canonical: "/changelog",
  },
};

const RELEASES = [
  {
    version: "v1.6.0",
    tag: "Latest",
    summary:
      "Microservice CI/CD intelligence, multi-package-manager Docker builds, and license standardization.",
    highlights: [
      "Added changed-service detection in Team-scope .github/workflows/ci_cd.yml so microservice repos only rebuild modified services (falling back to all services when shared/ or root configs change).",
      "Enhanced Dockerfiles and docker-compose setups to support npm, pnpm, yarn, and bun build contexts cleanly.",
      "Added dotenv to shared/ runtime dependencies and improved failed-install recovery instructions.",
      "Standardized CLI package licensing to Apache-2.0 while keeping generated project templates under MIT.",
    ],
  },
  {
    version: "v1.5.0 – v1.5.2",
    tag: "Feature Release",
    summary:
      "Team vs. Individual project scoping, Swagger UI reverse-proxy support, and pnpm workspace generation.",
    highlights: [
      "Introduced Project Scope selection (Team vs. Individual) generating CI/CD workflows, Dependabot config, PR templates, and CONTRIBUTING.md for teams.",
      "Enabled Express trust proxy and dynamic Swagger UI (/api-docs) URL resolution behind API gateways and reverse proxies.",
      "Added automatic pnpm-workspace.yaml generation for pnpm microservice monorepos.",
    ],
  },
  {
    version: "v1.4.0 – v1.4.10",
    tag: "Enhancements",
    summary:
      "Zod request validation, add-service mode improvements, and cross-platform password hashing.",
    highlights: [
      "Added optional Zod schema-based request validation middleware per feature module.",
      "Improved add-service mode when running the CLI inside an existing /services directory, automatically updating API Gateway proxy routes.",
      "Defaulted Windows environments to bcrypt and Unix/macOS environments to argon2 for smoother local installs.",
    ],
  },
  {
    version: "v1.0.0 – v1.3.0",
    tag: "Foundation",
    summary:
      "Initial public release of @ifecodes/backend-template with Monolith and Microservices scaffolding.",
    highlights: [
      "Launched interactive Vite-style CLI supporting TypeScript and JavaScript templates.",
      "Added optional JWT + MongoDB authentication, Helmet, CORS, Rate Limiting, and Morgan + Winston observability.",
      "Shipped Docker Compose and PM2 ecosystem orchestration modes for microservices.",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-32 pb-24 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <header className="space-y-4 border-b border-white/[0.06] pb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Release History
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Changelog
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Ongoing curation, security hardening, and feature releases for{" "}
              <code className="text-accent font-mono text-sm">
                @ifecodes/backend-template
              </code>
              .
            </p>
          </header>

          <div className="space-y-8">
            {RELEASES.map((release) => (
              <section
                key={release.version}
                className="glass rounded-2xl p-6 md:p-8 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-bold font-mono text-accent">
                      {release.version}
                    </h2>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-accent/10 text-accent">
                      {release.tag}
                    </span>
                  </div>
                  <a
                    href="https://github.com/ALADETAN-IFE/backend-template/releases"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground hover:text-accent transition"
                  >
                    View on GitHub →
                  </a>
                </div>
                <p className="text-sm sm:text-base text-foreground font-medium">
                  {release.summary}
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
                  {release.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/docs"
              className="px-5 py-2.5 bg-accent text-[#09090b] font-semibold rounded-xl text-sm hover:bg-cyan-300 transition"
            >
              Explore Documentation
            </Link>
            <Link
              href="/builder"
              className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
            >
              Open Blueprint Builder
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
