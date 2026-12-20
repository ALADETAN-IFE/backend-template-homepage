import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Documentation — Docker, PM2 & CI/CD Deployment",
  description:
    "Deploy @ifecodes/backend-template microservices and monoliths using Docker Compose, PM2 ecosystems, and automated GitHub Actions CI/CD workflows.",
  alternates: {
    canonical: "/docs/deployment",
  },
};

export default function DocsDeploymentPage() {
  return (
    <article className="space-y-10">
      <header className="space-y-4 border-b border-white/[0.06] pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
          Documentation · Deployment
        </p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          Docker, PM2 &amp; CI/CD
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Microservices workspaces support two production-ready runtime modes—Docker
          containers or PM2 process management—alongside Team-scope CI/CD pipelines.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Docker Compose Mode</h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Generates a multi-stage <code className="text-accent font-mono">Dockerfile</code>{" "}
          inside each service directory and a root{" "}
          <code className="text-accent font-mono">docker-compose.yml</code> that
          supports npm, pnpm, yarn, and bun build contexts.
        </p>
        <pre className="bg-black/50 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm text-accent overflow-x-auto leading-relaxed">
{`# Build and start all services in detached mode
docker compose up --build -d

# View aggregated gateway and service logs
docker compose logs -f`}
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">PM2 Process Mode</h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Ideal for bare-metal VMs or environments without Docker. Generates a root{" "}
          <code className="text-accent font-mono">pm2.config.js</code> ecosystem file
          for starting, clustering, and restarting each service independently.
        </p>
        <pre className="bg-black/50 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm text-accent overflow-x-auto leading-relaxed">
{`# Start all services via PM2
pm2 start pm2.config.js

# Monitor running processes
pm2 status`}
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">
          Team Scope: GitHub Actions &amp; Dependabot
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Selecting <strong className="text-foreground">Team Project</strong> during
          CLI setup generates collaboration and automation files:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
          <li>
            <code className="text-accent font-mono">.github/workflows/ci_cd.yml</code>{" "}
            — Detects which services changed on each push or pull request (falling back
            to all services when <code className="text-accent font-mono">shared/</code>{" "}
            or root configs change) and builds only the affected services.
          </li>
          <li>
            <code className="text-accent font-mono">.github/dependabot.yml</code> —
            Automated dependency update PRs.
          </li>
          <li>
            <code className="text-accent font-mono">.github/pull_request_template.md</code>{" "}
            and <code className="text-accent font-mono">CONTRIBUTING.md</code>.
          </li>
        </ul>
      </section>

      <nav className="pt-6 border-t border-white/[0.06] flex justify-between gap-4">
        <Link
          href="/docs/validation-and-security"
          className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
        >
          ← Validation &amp; Security
        </Link>
        <Link
          href="/builder"
          className="px-5 py-2.5 bg-accent text-[#09090b] rounded-xl text-sm font-semibold hover:bg-cyan-300 transition"
        >
          Try Blueprint Builder →
        </Link>
      </nav>
    </article>
  );
}
