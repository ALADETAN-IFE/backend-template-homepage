import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Documentation — Zod Validation, Security & Swagger UI",
  description:
    "Learn how @ifecodes/backend-template configures Zod payload validation, Helmet, CORS, Rate Limiting, Morgan/Winston logging, and Swagger UI.",
  alternates: {
    canonical: "/docs/validation-and-security",
  },
};

export default function DocsValidationSecurityPage() {
  return (
    <article className="space-y-10">
      <header className="space-y-4 border-b border-white/[0.06] pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
          Documentation · Validation &amp; Security
        </p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          Validation, Middleware &amp; API Docs
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Every production API needs strict input validation, defensive HTTP
          headers, request tracing, and interactive documentation.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Zod Request Validation</h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          When Zod validation is enabled, each feature module includes a{" "}
          <code className="text-accent font-mono">schemas/</code> directory paired
          with a reusable <code className="text-accent font-mono">validate</code>{" "}
          middleware that rejects malformed payloads before they reach your
          controllers.
        </p>
        <pre className="bg-black/50 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm text-accent overflow-x-auto leading-relaxed">
{`import { z } from "zod";

export const registerSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8),
  }),
});`}
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Security &amp; Observability Middleware</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            {
              name: "Helmet",
              desc: "Sets secure HTTP response headers (CSP, X-Content-Type-Options, HSTS) to mitigate common web vulnerabilities.",
            },
            {
              name: "CORS",
              desc: "Configures Cross-Origin Resource Sharing policies so only authorized frontend origins can access your API.",
            },
            {
              name: "Rate Limiting",
              desc: "Protects endpoints from brute-force and abusive traffic spikes using express-rate-limit.",
            },
            {
              name: "Morgan + Winston",
              desc: "Combines HTTP access logs with structured application logging and unique Request IDs for tracing.",
            },
          ].map((item) => (
            <div key={item.name} className="glass rounded-2xl p-5 space-y-2">
              <h3 className="font-bold text-base">{item.name}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">
          Interactive Swagger UI (<code className="text-accent font-mono">/api-docs</code>)
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Generated Express applications automatically expose interactive OpenAPI
          documentation at <code className="text-accent font-mono">/api-docs</code>.
          Apps enable <code className="text-accent font-mono">trust proxy</code> and
          resolve the Swagger base URL dynamically so documentation works behind
          reverse proxies, load balancers, and the Microservices API Gateway.
        </p>
      </section>

      <nav className="pt-6 border-t border-white/[0.06] flex justify-between gap-4">
        <Link
          href="/docs/authentication"
          className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
        >
          ← JWT Authentication
        </Link>
        <Link
          href="/docs/deployment"
          className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
        >
          Next: Docker, PM2 &amp; CI/CD →
        </Link>
      </nav>
    </article>
  );
}
