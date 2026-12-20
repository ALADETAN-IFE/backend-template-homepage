import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Documentation — Quick Start & CLI",
  description:
    "Complete documentation for @ifecodes/backend-template: installation, CLI arguments, package manager detection, and interactive prompts.",
  alternates: {
    canonical: "/docs",
  },
};

export default function DocsOverviewPage() {
  return (
    <article className="space-y-10">
      <header className="space-y-4 border-b border-white/[0.06] pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
          Documentation · Getting Started
        </p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          Quick Start &amp; CLI Reference
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          <code className="text-accent font-mono text-sm">@ifecodes/backend-template</code>{" "}
          scaffolds production-ready Express.js APIs in TypeScript or JavaScript.
          Every dependency, middleware, and deployment file is compiled conditionally
          based on your answers.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">System Requirements</h2>
        <div className="glass rounded-2xl p-6 space-y-3 text-sm text-muted-foreground">
          <ul className="list-disc pl-5 space-y-2 leading-relaxed">
            <li>
              <strong className="text-foreground">Node.js 18.0.0+</strong> (Node 20 LTS or
              newer recommended).
            </li>
            <li>
              <strong className="text-foreground">Package Manager:</strong> npm, pnpm,
              yarn, or bun.
            </li>
            <li>
              <strong className="text-foreground">MongoDB:</strong> Only required if you
              enable the optional JWT Authentication layer.
            </li>
            <li>
              <strong className="text-foreground">Docker:</strong> Only required if you
              choose Container mode for Microservices.
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Installation &amp; Execution</h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Run the CLI directly with your preferred package runner without installing
          it globally:
        </p>
        <pre className="bg-black/50 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm text-accent overflow-x-auto leading-relaxed">
{`# npm (recommended)
npx @ifecodes/backend-template@latest my-project

# pnpm
pnpm dlx @ifecodes/backend-template@latest my-project

# bun
bunx @ifecodes/backend-template@latest my-project

# Scaffold in the current directory
npx @ifecodes/backend-template@latest .

# Scoped package name
npx @ifecodes/backend-template@latest @myorg/api-service`}
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">CLI Architecture Shortcuts</h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Skip the architecture prompt by passing <code className="text-accent font-mono">mono</code>{" "}
          or <code className="text-accent font-mono">micro</code> as the second argument:
        </p>
        <pre className="bg-black/50 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm text-accent overflow-x-auto leading-relaxed">
{`# Pre-select Monolith architecture
npx @ifecodes/backend-template@latest my-api mono

# Pre-select Microservices architecture
npx @ifecodes/backend-template@latest my-workspace micro`}
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Interactive Prompt Flow</h2>
        <div className="overflow-x-auto glass rounded-2xl">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/[0.06] text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="py-3.5 px-4">Step</th>
                <th className="py-3.5 px-4">Options</th>
                <th className="py-3.5 px-4">Effect on Output</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-muted-foreground">
              <tr>
                <td className="py-3 px-4 font-medium text-foreground">Language</td>
                <td className="py-3 px-4">TypeScript (default) / JavaScript</td>
                <td className="py-3 px-4">Generates TS configs &amp; types or clean ES6 JS</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-foreground">Scope</td>
                <td className="py-3 px-4">Individual / Team</td>
                <td className="py-3 px-4">Team adds CI/CD, Dependabot, PR template, CONTRIBUTING.md</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-foreground">Architecture</td>
                <td className="py-3 px-4">Monolith / Microservices</td>
                <td className="py-3 px-4">Single Express app vs. Gateway + isolated services</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-foreground">Middleware</td>
                <td className="py-3 px-4">CORS, Helmet, Rate Limit, Morgan</td>
                <td className="py-3 px-4">Only selected middleware packages are installed</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-foreground">Validation</td>
                <td className="py-3 px-4">Zod On / Off</td>
                <td className="py-3 px-4">Adds schema folder and validation middleware</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-foreground">Auth</td>
                <td className="py-3 px-4">JWT + MongoDB (bcrypt / argon2)</td>
                <td className="py-3 px-4">Scaffolds User model, auth routes, and token guard</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <nav className="pt-6 border-t border-white/[0.06] flex justify-end">
        <Link
          href="/docs/architecture"
          className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
        >
          Next: Architecture →
        </Link>
      </nav>
    </article>
  );
}
