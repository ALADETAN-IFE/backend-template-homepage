import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Documentation — Monolith & Microservices Architecture",
  description:
    "Explore the Monolith and Microservices folder layouts, API Gateway routing, shared workspace utilities, and add-service mode in @ifecodes/backend-template.",
  alternates: {
    canonical: "/docs/architecture",
  },
};

export default function DocsArchitecturePage() {
  return (
    <article className="space-y-10">
      <header className="space-y-4 border-b border-white/[0.06] pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
          Documentation · Architecture
        </p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          Monolith &amp; Microservices
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Choose between a modular single-repository Monolith for rapid iteration or
          a distributed Microservices workspace with an API Gateway and shared
          utilities.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Monolith Structure</h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          The Monolith template organizes endpoints by API version and feature module
          (<code className="text-accent font-mono">src/modules/v1/&lt;feature&gt;</code>),
          keeping routing, validation, and middleware cleanly separated.
        </p>
        <pre className="bg-black/50 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm text-accent overflow-x-auto leading-relaxed">
{`my-monolith-app/
├── src/
│   ├── config/          # Environment validation & database config
│   ├── middlewares/     # CORS, Helmet, Rate Limiter, Error & Not-Found
│   ├── models/          # Mongoose models (when JWT Auth is enabled)
│   ├── modules/
│   │   └── v1/
│   │       ├── auth/    # Login, register, profile (when Auth enabled)
│   │       └── health/  # Health check endpoint & controller
│   ├── utils/           # Winston logger & HTTP error helper
│   ├── app.ts           # Express app & Swagger UI setup
│   ├── routes.ts        # Versioned route mounting
│   └── server.ts        # HTTP server bootstrap
├── .env.example
├── package.json
└── README.md`}
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Microservices Workspace</h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Microservices mode scaffolds a monorepo with an{" "}
          <strong className="text-foreground">API Gateway</strong> (Port 4000) that
          reverse-proxies incoming requests to downstream services, plus a{" "}
          <code className="text-accent font-mono">shared/</code> package for common
          config, logger, and error handling.
        </p>
        <pre className="bg-black/50 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm text-accent overflow-x-auto leading-relaxed">
{`my-workspace/
├── services/
│   ├── gateway/         # Reverse-proxy API Gateway (Port 4000)
│   ├── health-service/  # Service health & readiness checks (Port 4001)
│   └── auth-service/    # Isolated JWT + MongoDB service (Port 4002, optional)
├── shared/
│   ├── config/          # Shared env loader
│   ├── utils/           # Shared logger & HttpError class
│   └── package.json
├── docker-compose.yml   # Generated in Docker mode
├── pm2.config.js        # Generated in PM2 mode
├── pnpm-workspace.yaml  # Generated when using pnpm
└── package.json`}
        </pre>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">
          Adding Services Later (<code className="text-accent font-mono">add-service</code> Mode)
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          When you run{" "}
          <code className="text-accent font-mono">npx @ifecodes/backend-template@latest</code>{" "}
          inside an existing microservices root containing a{" "}
          <code className="text-accent font-mono">/services</code> directory, the CLI
          automatically switches to <strong className="text-foreground">add-service mode</strong>:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
          <li>Prompts for the new service name, port, and middleware/validation options.</li>
          <li>Scaffolds the service folder under <code className="text-accent font-mono">services/&lt;name&gt;</code>.</li>
          <li>Automatically registers the new proxy route inside <code className="text-accent font-mono">services/gateway</code>.</li>
          <li>Updates Docker Compose or PM2 configuration when applicable.</li>
        </ul>
      </section>

      <nav className="pt-6 border-t border-white/[0.06] flex justify-between gap-4">
        <Link
          href="/docs"
          className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
        >
          ← Quick Start
        </Link>
        <Link
          href="/docs/authentication"
          className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
        >
          Next: JWT Authentication →
        </Link>
      </nav>
    </article>
  );
}
