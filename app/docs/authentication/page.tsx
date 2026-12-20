import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Documentation — JWT Authentication & MongoDB",
  description:
    "How @ifecodes/backend-template scaffolds optional JWT authentication with MongoDB, bcrypt vs. argon2 password hashing, and isolated auth-service.",
  alternates: {
    canonical: "/docs/authentication",
  },
};

export default function DocsAuthenticationPage() {
  return (
    <article className="space-y-10">
      <header className="space-y-4 border-b border-white/[0.06] pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
          Documentation · Authentication
        </p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          JWT Authentication &amp; MongoDB
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Authentication is completely opt-in. Leaving it disabled omits Mongoose,
          JWT libraries, and database connection boilerplate so your project stays
          lean.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">
          What Gets Generated When Enabled
        </h2>
        <div className="glass rounded-2xl p-6 space-y-3 text-sm text-muted-foreground leading-relaxed">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-foreground">MongoDB Connection:</strong>{" "}
              Configured in <code className="text-accent font-mono">src/config/</code>{" "}
              with <code className="text-accent font-mono">MONGO_URI</code> validation on startup.
            </li>
            <li>
              <strong className="text-foreground">User Model &amp; Auth Module:</strong>{" "}
              Registration, login, password hashing, and JWT signing/verification
              middleware.
            </li>
            <li>
              <strong className="text-foreground">Microservices Isolation:</strong>{" "}
              In Microservices mode, a dedicated{" "}
              <code className="text-accent font-mono">services/auth-service/</code>{" "}
              is scaffolded on Port <code className="text-accent font-mono">4002</code>{" "}
              and wired into the API Gateway.
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">
          Password Hashing: <code className="text-accent font-mono">bcrypt</code> vs.{" "}
          <code className="text-accent font-mono">argon2</code>
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          The CLI lets you choose your password hashing algorithm based on your
          target OS and security requirements:
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass rounded-2xl p-6 space-y-2">
            <h3 className="text-lg font-bold">bcrypt (Windows-friendly default)</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Pre-selected on Windows environments where native C++ toolchains for
              Argon2 may not be installed. Battle-tested and reliable across all
              Node.js LTS releases.
            </p>
          </div>
          <div className="glass rounded-2xl p-6 space-y-2">
            <h3 className="text-lg font-bold">argon2 (Unix / macOS / Docker)</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Winner of the Password Hashing Competition. Offers configurable memory
              hardness to resist GPU/ASIC brute-force attacks—ideal for Linux
              containers and macOS development.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Required Environment Variables</h2>
        <pre className="bg-black/50 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm text-accent overflow-x-auto leading-relaxed">
{`PORT=4000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/my-backend
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d`}
        </pre>
      </section>

      <nav className="pt-6 border-t border-white/[0.06] flex justify-between gap-4">
        <Link
          href="/docs/architecture"
          className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
        >
          ← Architecture
        </Link>
        <Link
          href="/docs/validation-and-security"
          className="px-5 py-2.5 glass rounded-xl text-sm font-semibold hover:border-accent/30 transition"
        >
          Next: Validation &amp; Security →
        </Link>
      </nav>
    </article>
  );
}
