export interface GuideSection {
  heading: string;
  paragraphs: string[];
  code?: string;
  bullets?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  sections: GuideSection[];
}

export const GUIDES: Guide[] = [
  {
    slug: "monolith-vs-microservices-nodejs",
    title: "Monolith vs. Microservices in Node.js: A Practical Decision Framework",
    description:
      "Learn when to start with a modular Express.js monolith, when to split into microservices with an API Gateway, and how to avoid premature distributed complexity.",
    category: "Architecture",
    readingTime: "6 min read",
    publishedAt: "2026-12-15",
    sections: [
      {
        heading: "Why Architecture Choice Matters on Day One",
        paragraphs: [
          "Choosing between a monolith and microservices is one of the highest-leverage decisions when starting a Node.js backend. Teams often reach for microservices too early, introducing network hops, distributed logging, and multi-container orchestration before the domain boundaries are even clear.",
          "Conversely, an unstructured monolith can turn into a tangled codebase where every route directly imports database models from unrelated features. The goal is not to pick the trendiest pattern, but to match your operational capacity and scaling requirements."
        ],
      },
      {
        heading: "When a Modular Monolith Wins",
        paragraphs: [
          "For MVPs, small-to-medium teams, and products whose domain boundaries are still evolving, a modular monolith is almost always faster to build, debug, and deploy. In @ifecodes/backend-template, the Monolith layout organizes features under src/modules/v1/<feature>/ so each domain owns its routes, controllers, and Zod schemas while sharing a single Express process.",
        ],
        bullets: [
          "Single deployment unit with zero inter-service network latency.",
          "Straightforward local debugging and shared database transactions.",
          "Minimal DevOps overhead—one build step and one runtime process.",
        ],
        code: `npx @ifecodes/backend-template@latest my-mvp mono`,
      },
      {
        heading: "When Microservices Make Sense",
        paragraphs: [
          "Microservices shine when different parts of your system have genuinely different scaling profiles, deployment cadences, or team ownership. For example, an authentication service may require strict security isolation and different memory limits than a high-throughput webhook processor.",
          "In Microservices mode, Backend Template Generator scaffolds an API Gateway (Port 4000) that reverse-proxies requests to isolated services (such as health-service on 4001 and auth-service on 4002), backed by a shared/ package for environment config and structured logging."
        ],
        code: `npx @ifecodes/backend-template@latest my-platform micro`,
      },
      {
        heading: "Bridging the Gap with Incremental Service Extraction",
        paragraphs: [
          "Because both architectures share the same Express + Zod + Winston conventions, you can start with a modular monolith and adopt microservices when team size or traffic justifies it. And if you are already in a microservices workspace, running the CLI inside your root directory enters add-service mode to scaffold a new service and wire its gateway proxy automatically."
        ],
      },
    ],
  },
  {
    slug: "express-production-security-checklist",
    title: "Securing Express.js APIs in Production: Helmet, CORS, Rate Limiting & Zod",
    description:
      "A practical checklist for hardening Node.js and Express APIs against common web vulnerabilities, malformed payloads, and abusive traffic.",
    category: "Security",
    readingTime: "7 min read",
    publishedAt: "2026-12-10",
    sections: [
      {
        heading: "1. Harden HTTP Headers with Helmet",
        paragraphs: [
          "Out of the box, Express exposes the X-Powered-By: Express header, signaling your framework stack to automated scanners. Helmet removes that header and configures defensive defaults such as X-Content-Type-Options, Strict-Transport-Security, and Content-Security-Policy.",
          "Always mount Helmet early in your middleware pipeline so even error responses and 404s receive protective headers."
        ],
      },
      {
        heading: "2. Restrict Origins with Explicit CORS Policies",
        paragraphs: [
          "Leaving CORS wide open with wildcard origins (*) in production APIs that handle credentials or bearer tokens increases exposure to unwanted cross-origin requests. Configure an explicit allowlist driven by environment variables so staging and production domains are strictly separated.",
        ],
        code: `CORS_ORIGIN=https://app.example.com`,
      },
      {
        heading: "3. Throttle Abuse with Rate Limiting & Trust Proxy",
        paragraphs: [
          "Public endpoints—especially login, registration, and password reset routes—are prime targets for credential stuffing and brute-force attacks. Using express-rate-limit caps the number of requests per IP window.",
          "If your Express server runs behind Nginx, Cloudflare, Vercel, or an API Gateway, remember to enable app.set('trust proxy', 1). Without it, every client shares the proxy's IP address and one user can trigger rate limits for everyone."
        ],
        code: `app.set("trust proxy", 1);`,
      },
      {
        heading: "4. Validate Every Request Payload with Zod",
        paragraphs: [
          "Never trust req.body, req.query, or req.params directly in your controllers. Schema-based validation with Zod ensures unexpected types, missing fields, and oversized strings are rejected at the route boundary with clear 400 Bad Request responses before touching your database."
        ],
        code: `import { z } from "zod";

export const createItemSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80),
    price: z.number().positive(),
  }),
});`,
      },
    ],
  },
  {
    slug: "jwt-authentication-mongodb-bcrypt-vs-argon2",
    title: "JWT Authentication in Express with MongoDB: Choosing Between bcrypt and argon2",
    description:
      "Understand how password hashing algorithms work in Node.js, why Windows and Linux environments differ, and how to structure stateless JWT auth cleanly.",
    category: "Authentication",
    readingTime: "5 min read",
    publishedAt: "2026-12-05",
    sections: [
      {
        heading: "Why Password Hashing Algorithm Choice Matters",
        paragraphs: [
          "Storing plaintext passwords is never acceptable, and fast general-purpose hashes like SHA-256 can be brute-forced at billions of guesses per second on modern GPUs. Authentication systems rely on intentionally slow, salted key-derivation functions—most commonly bcrypt and argon2.",
        ],
      },
      {
        heading: "bcrypt: Battle-Tested and Cross-Platform",
        paragraphs: [
          "bcrypt has been the industry workhorse for over two decades. It uses an adaptive cost factor (salt rounds) that can be increased as hardware gets faster. On Windows developer machines, pure-JS or prebuilt bcrypt packages install reliably without requiring local C++ build tools, which is why Backend Template Generator recommends bcrypt as the Windows-friendly default."
        ],
      },
      {
        heading: "argon2: Memory-Hard Protection for Linux & Containers",
        paragraphs: [
          "Argon2 (specifically Argon2id) won the Password Hashing Competition by adding configurable memory hardness alongside CPU time cost. Because attackers cannot easily parallelize large memory allocations on GPUs or ASICs, Argon2 is the gold standard for Linux servers, macOS, and Dockerized production workloads."
        ],
      },
      {
        heading: "Keeping Secrets Safe and Tokens Short-Lived",
        paragraphs: [
          "Whichever hasher you choose, pair it with fail-fast environment validation so your server refuses to boot if JWT_SECRET or MONGO_URI is missing. Keep access tokens reasonably short-lived and validate user claims on protected routes via dedicated auth middleware."
        ],
        code: `MONGO_URI=mongodb://localhost:27017/auth-db
JWT_SECRET=use-a-64-char-cryptographically-random-secret
JWT_EXPIRES_IN=7d`,
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
