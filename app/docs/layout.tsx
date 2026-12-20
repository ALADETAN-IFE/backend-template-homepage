import React from "react";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const DOC_LINKS = [
  { href: "/docs", label: "Quick Start & CLI" },
  { href: "/docs/architecture", label: "Architecture" },
  { href: "/docs/authentication", label: "JWT Authentication" },
  { href: "/docs/validation-and-security", label: "Validation & Security" },
  { href: "/docs/deployment", label: "Docker, PM2 & CI/CD" },
];

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <div className="flex-1 pt-28 pb-24 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
            <div className="glass rounded-2xl p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Documentation
              </p>
              <nav aria-label="Documentation sections" className="flex flex-wrap lg:flex-col gap-1.5">
                {DOC_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-accent hover:bg-accent/5 transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="rounded-2xl p-5 bg-gradient-to-br from-accent/[0.08] to-blue-500/[0.04] border border-accent/20 space-y-3">
              <p className="text-sm font-semibold">Interactive Preview</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Configure your exact stack and preview generated files in the browser.
              </p>
              <Link
                href="/builder"
                className="inline-flex items-center justify-center w-full px-4 py-2 bg-accent text-[#09090b] font-semibold rounded-xl text-xs hover:bg-cyan-300 transition"
              >
                Open Blueprint Builder →
              </Link>
            </div>
          </aside>

          {/* Main Doc Content */}
          <main className="lg:col-span-9 min-w-0">{children}</main>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
