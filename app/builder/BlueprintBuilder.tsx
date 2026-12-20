"use client";

import React, { useMemo, useState } from "react";

type PackageManager = "npm" | "pnpm" | "yarn" | "bun";
type Language = "ts" | "js";
type Architecture = "monolith" | "microservices";
type DeployMode = "docker" | "pm2";
type Scope = "individual" | "team";
type Hasher = "bcrypt" | "argon2";

export default function BlueprintBuilder() {
  const [projectName, setProjectName] = useState("my-backend-api");
  const [pkgManager, setPkgManager] = useState<PackageManager>("pnpm");
  const [language, setLanguage] = useState<Language>("ts");
  const [arch, setArch] = useState<Architecture>("microservices");
  const [deployMode, setDeployMode] = useState<DeployMode>("docker");
  const [scope, setScope] = useState<Scope>("team");
  const [auth, setAuth] = useState(true);
  const [hasher, setHasher] = useState<Hasher>("bcrypt");
  const [zod, setZod] = useState(true);
  const [middleware, setMiddleware] = useState({
    cors: true,
    helmet: true,
    rateLimit: true,
    morgan: true,
  });
  const [activeTab, setActiveTab] = useState<"tree" | "app" | "env" | "deploy">("tree");
  const [copied, setCopied] = useState(false);

  const safeName = projectName.trim() || "my-backend-api";
  const ext = language === "ts" ? "ts" : "js";

  const cliCommand = useMemo(() => {
    const runner =
      pkgManager === "npm"
        ? "npx"
        : pkgManager === "pnpm"
          ? "pnpm dlx"
          : pkgManager === "yarn"
            ? "yarn dlx"
            : "bunx";
    const archFlag = arch === "monolith" ? "mono" : "micro";
    return `${runner} @ifecodes/backend-template@latest ${safeName} ${archFlag}`;
  }, [pkgManager, safeName, arch]);

  const directoryTree = useMemo(() => {
    const lines: string[] = [`${safeName}/`];

    if (scope === "team") {
      lines.push("├── .github/");
      lines.push("│   ├── workflows/ci_cd.yml");
      lines.push("│   ├── dependabot.yml");
      lines.push("│   └── pull_request_template.md");
      lines.push("├── CONTRIBUTING.md");
    }

    if (arch === "monolith") {
      lines.push("├── src/");
      lines.push("│   ├── config/");
      lines.push("│   ├── middlewares/");
      if (auth) lines.push("│   ├── models/              # Mongoose User model");
      lines.push("│   ├── modules/v1/");
      if (auth) {
        lines.push(`│   │   ├── auth/${zod ? "            # + schemas/" : ""}`);
      }
      lines.push(`│   │   └── health/${zod ? "          # + schemas/" : ""}`);
      lines.push("│   ├── utils/");
      lines.push(`│   ├── app.${ext}`);
      lines.push(`│   ├── routes.${ext}`);
      lines.push(`│   └── server.${ext}`);
    } else {
      lines.push("├── services/");
      lines.push("│   ├── gateway/             # API Gateway (Port 4000)");
      if (deployMode === "docker") {
        lines.push("│   │   └── Dockerfile");
      }
      lines.push("│   ├── health-service/      # Health Service (Port 4001)");
      if (deployMode === "docker") {
        lines.push("│   │   └── Dockerfile");
      }
      if (auth) {
        lines.push("│   └── auth-service/        # JWT + MongoDB (Port 4002)");
        if (deployMode === "docker") {
          lines.push("│       └── Dockerfile");
        }
      }
      lines.push("├── shared/");
      lines.push("│   ├── config/");
      lines.push("│   ├── utils/");
      lines.push("│   └── package.json");
      if (deployMode === "docker") {
        lines.push("├── docker-compose.yml");
      } else {
        lines.push("├── pm2.config.js");
      }
      if (pkgManager === "pnpm") {
        lines.push("├── pnpm-workspace.yaml");
      }
    }

    if (language === "ts") {
      lines.push("├── tsconfig.json");
    }
    lines.push("├── .env.example");
    lines.push("├── package.json");
    lines.push("└── README.md");
    return lines.join("\n");
  }, [safeName, scope, arch, auth, zod, ext, deployMode, pkgManager, language]);

  const appPreview = useMemo(() => {
    const imports: string[] = [
      `import express from "express";`,
      middleware.cors ? `import cors from "cors";` : "",
      middleware.helmet ? `import helmet from "helmet";` : "",
      middleware.morgan ? `import morgan from "morgan";` : "",
      middleware.rateLimit ? `import rateLimit from "express-rate-limit";` : "",
      `import swaggerUi from "swagger-ui-express";`,
    ].filter(Boolean);

    const uses: string[] = [
      `const app = express();`,
      `app.set("trust proxy", 1);`,
      `app.use(express.json());`,
      middleware.helmet ? `app.use(helmet());` : "",
      middleware.cors ? `app.use(cors());` : "",
      middleware.morgan ? `app.use(morgan("combined"));` : "",
      middleware.rateLimit
        ? `app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));`
        : "",
      `app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));`,
      auth ? `// Protected routes verified with JWT (${hasher} password hashing)` : "",
      zod ? `// Request payloads validated with Zod schemas` : "",
    ].filter(Boolean);

    return `${imports.join("\n")}\n\n${uses.join("\n")}\n\nexport default app;`;
  }, [middleware, auth, hasher, zod]);

  const envPreview = useMemo(() => {
    const lines = [
      `NODE_ENV=development`,
      `PORT=4000`,
      `LOG_LEVEL=info`,
    ];
    if (auth) {
      lines.push(`MONGO_URI=mongodb://localhost:27017/${safeName}`);
      lines.push(`JWT_SECRET=change-me-to-a-secure-random-string`);
      lines.push(`JWT_EXPIRES_IN=7d`);
    }
    if (middleware.cors) {
      lines.push(`CORS_ORIGIN=http://localhost:3000`);
    }
    return lines.join("\n");
  }, [auth, safeName, middleware.cors]);

  const deployPreview = useMemo(() => {
    if (arch === "monolith") {
      return `# Monolith runs as a single Node.js process:\n${pkgManager} install\n${pkgManager} run ${language === "ts" ? "dev" : "start"}`;
    }
    if (deployMode === "docker") {
      return `services:\n  gateway:\n    build:\n      context: .\n      dockerfile: services/gateway/Dockerfile\n    ports:\n      - "4000:4000"\n  health-service:\n    build:\n      context: .\n      dockerfile: services/health-service/Dockerfile\n    ports:\n      - "4001:4001"${
        auth
          ? `\n  auth-service:\n    build:\n      context: .\n      dockerfile: services/auth-service/Dockerfile\n    ports:\n      - "4002:4002"`
          : ""
      }`;
    }
    return `module.exports = {\n  apps: [\n    { name: "${safeName}-gateway", script: "./services/gateway/${language === "ts" ? "dist/server.js" : "src/server.js"}" },\n    { name: "${safeName}-health", script: "./services/health-service/${language === "ts" ? "dist/server.js" : "src/server.js"}" }${
      auth
        ? `,\n    { name: "${safeName}-auth", script: "./services/auth-service/${language === "ts" ? "dist/server.js" : "src/server.js"}" }`
        : ""
    }\n  ]\n};`;
  }, [arch, deployMode, auth, pkgManager, language, safeName]);

  const copyCli = () => {
    navigator.clipboard.writeText(cliCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Configuration Controls */}
      <div className="lg:col-span-5 glass rounded-2xl p-6 space-y-6">
        <div className="space-y-2">
          <label htmlFor="project-name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Project Name
          </label>
          <input
            id="project-name"
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="my-backend-api"
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-sm font-mono focus:outline-none focus:border-accent"
          />
        </div>

        {/* Package Manager */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Package Manager
          </p>
          <div className="grid grid-cols-4 gap-2">
            {(["npm", "pnpm", "yarn", "bun"] as const).map((pm) => (
              <button
                key={pm}
                type="button"
                onClick={() => setPkgManager(pm)}
                className={`py-2 rounded-xl text-xs font-mono font-semibold border transition cursor-pointer ${
                  pkgManager === pm
                    ? "bg-accent text-[#09090b] border-accent"
                    : "bg-white/[0.03] border-white/10 text-muted-foreground hover:text-foreground"
                }`}
              >
                {pm}
              </button>
            ))}
          </div>
        </div>

        {/* Language & Architecture */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Language
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "ts", label: "TS" },
                { id: "js", label: "JS" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLanguage(item.id as Language)}
                  className={`py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    language === item.id
                      ? "bg-accent/15 text-accent border-accent/50"
                      : "bg-white/[0.03] border-white/10 text-muted-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Scope
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "individual", label: "Solo" },
                { id: "team", label: "Team" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScope(item.id as Scope)}
                  className={`py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    scope === item.id
                      ? "bg-accent/15 text-accent border-accent/50"
                      : "bg-white/[0.03] border-white/10 text-muted-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Architecture */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Architecture
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "monolith", label: "Monolith" },
              { id: "microservices", label: "Microservices" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setArch(item.id as Architecture)}
                className={`py-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  arch === item.id
                    ? "bg-accent/15 text-accent border-accent/50"
                    : "bg-white/[0.03] border-white/10 text-muted-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Deploy Mode (Microservices only) */}
        {arch === "microservices" && (
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Microservice Orchestration
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "docker", label: "Docker Compose" },
                { id: "pm2", label: "PM2 Ecosystem" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDeployMode(item.id as DeployMode)}
                  className={`py-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    deployMode === item.id
                      ? "bg-accent/15 text-accent border-accent/50"
                      : "bg-white/[0.03] border-white/10 text-muted-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Auth & Validation */}
        <div className="space-y-3 pt-2 border-t border-white/[0.06]">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm font-medium">JWT Authentication (MongoDB)</span>
            <input
              type="checkbox"
              checked={auth}
              onChange={(e) => setAuth(e.target.checked)}
              className="accent-[#00d9ff] w-4 h-4"
            />
          </label>
          {auth && (
            <div className="grid grid-cols-2 gap-2 pl-2">
              {(["bcrypt", "argon2"] as const).map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setHasher(h)}
                  className={`py-1.5 rounded-lg text-xs font-mono border transition cursor-pointer ${
                    hasher === h
                      ? "bg-accent/15 text-accent border-accent/40"
                      : "bg-white/[0.02] border-white/10 text-muted-foreground"
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>
          )}
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm font-medium">Zod Request Validation</span>
            <input
              type="checkbox"
              checked={zod}
              onChange={(e) => setZod(e.target.checked)}
              className="accent-[#00d9ff] w-4 h-4"
            />
          </label>
        </div>

        {/* Middleware */}
        <div className="space-y-2 pt-2 border-t border-white/[0.06]">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Security &amp; Logging Middleware
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ["cors", "CORS"],
                ["helmet", "Helmet"],
                ["rateLimit", "Rate Limit"],
                ["morgan", "Morgan"],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="flex items-center gap-2 text-xs bg-white/[0.02] border border-white/10 rounded-lg px-3 py-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={middleware[key]}
                  onChange={(e) =>
                    setMiddleware((prev) => ({ ...prev, [key]: e.target.checked }))
                  }
                  className="accent-[#00d9ff]"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Live Output Panel */}
      <div className="lg:col-span-7 space-y-6">
        {/* CLI Command Card */}
        <div className="glass rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              1. Run Generated CLI Command
            </span>
            <button
              type="button"
              onClick={copyCli}
              className="text-xs font-semibold text-accent hover:text-cyan-300 cursor-pointer"
            >
              {copied ? "✓ Copied!" : "Copy command"}
            </button>
          </div>
          <div className="bg-black/50 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm text-accent overflow-x-auto">
            {cliCommand}
          </div>
          <div className="pt-2 space-y-2">
            <p className="text-xs text-muted-foreground">
              Only the project name and architecture (<code className="text-accent font-mono">mono</code>/<code className="text-accent font-mono">micro</code>) are passed as CLI arguments. Select these options when prompted in your terminal:
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10">
                Language: <strong className="text-foreground">{language === "ts" ? "TypeScript" : "JavaScript"}</strong>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10">
                Scope: <strong className="text-foreground">{scope === "team" ? "Team" : "Individual"}</strong>
              </span>
              {arch === "microservices" && (
                <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10">
                  Mode: <strong className="text-foreground">{deployMode === "docker" ? "Docker" : "PM2"}</strong>
                </span>
              )}
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10">
                Auth: <strong className="text-foreground">{auth ? `JWT (${hasher})` : "Off"}</strong>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10">
                Zod: <strong className="text-foreground">{zod ? "On" : "Off"}</strong>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10">
                Middleware:{" "}
                <strong className="text-foreground">
                  {[
                    middleware.cors && "CORS",
                    middleware.helmet && "Helmet",
                    middleware.rateLimit && "Rate Limit",
                    middleware.morgan && "Morgan",
                  ]
                    .filter(Boolean)
                    .join(", ") || "None"}
                </strong>
              </span>
            </div>
          </div>
        </div>

        {/* File & Code Preview Tabs */}
        <div className="glass rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap gap-2 border-b border-white/[0.06] pb-3">
            {[
              { id: "tree", label: "Directory Tree" },
              { id: "app", label: `app.${ext}` },
              { id: "env", label: ".env.example" },
              {
                id: "deploy",
                label:
                  arch === "monolith"
                    ? "Run Scripts"
                    : deployMode === "docker"
                      ? "docker-compose.yml"
                      : "pm2.config.js",
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-accent text-[#09090b]"
                    : "bg-white/[0.04] text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <pre className="bg-black/50 border border-white/10 rounded-xl p-4 font-mono text-xs sm:text-sm text-accent overflow-x-auto leading-relaxed min-h-[300px]">
            {activeTab === "tree" && directoryTree}
            {activeTab === "app" && appPreview}
            {activeTab === "env" && envPreview}
            {activeTab === "deploy" && deployPreview}
          </pre>
        </div>
      </div>
    </div>
  );
}
