"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export default function DiscussionPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://giscus.app/client.js"]',
    );
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.setAttribute(
      "data-repo",
      process.env.NEXT_PUBLIC_GISCUS_REPO ||
        "ALADETAN-IFE/ifecodes-backend-temlate-discussions",
    );
    script.setAttribute(
      "data-repo-id",
      process.env.NEXT_PUBLIC_GISCUS_REPO_ID || "R_kgDOQ9O8Nw",
    );
    script.setAttribute(
      "data-category",
      process.env.NEXT_PUBLIC_GISCUS_CATEGORY || "General",
    );
    script.setAttribute(
      "data-category-id",
      process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || "DIC_kwDOQ9O8N84C1LMT",
    );
    script.setAttribute("data-mapping", "pathname");
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "1");
    script.setAttribute("data-input-position", "top");
    script.setAttribute("data-theme", "preferred_color_scheme");
    script.setAttribute("data-lang", "en");
    script.setAttribute("data-loading", "lazy");
    script.crossOrigin = "anonymous";
    script.async = true;

    const container = document.querySelector(".giscus-container");
    if (container) {
      container.appendChild(script);
    }

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== "https://giscus.app") return;
      if (event.data && event.data.giscus && event.data.giscus.discussion) {
        setTimeout(() => {
          setIsLoading(false);
        }, 1500);
      }
    };

    window.addEventListener("message", handleMessage);

    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 4000);

    return () => {
      window.removeEventListener("message", handleMessage);
      clearTimeout(timeout);
      const scriptToRemove = document.querySelector(
        'script[src="https://giscus.app/client.js"]',
      );
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-32 pb-24 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <header className="space-y-4 border-b border-white/[0.06] pb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Community Forum
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Discussions
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Ask questions about Express.js scaffolding, propose new CLI templates,
              share production architectures, and collaborate with other developers
              using <code className="text-accent font-mono text-sm">@ifecodes/backend-template</code>.
            </p>
          </header>

          {/* Substantive Pre-Thread Community Guidelines & Topics */}
          <section className="grid md:grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-bold">Popular Discussion Topics</h2>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5 leading-relaxed">
                <li>Choosing between Monolith and Microservices for new APIs.</li>
                <li>Extending the API Gateway with custom proxy rules.</li>
                <li>Configuring Docker Compose vs. PM2 for staging and production.</li>
                <li>Integrating custom databases or ORMs alongside JWT Auth.</li>
              </ul>
            </div>

            <div className="glass rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-bold">Before You Post</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                For faster answers, check our{" "}
                <Link href="/docs" className="text-accent hover:underline">
                  Documentation
                </Link>{" "}
                and{" "}
                <Link href="/guides" className="text-accent hover:underline">
                  Engineering Guides
                </Link>{" "}
                first. When asking for help, include your Node.js version, package
                manager, and whether you chose Monolith or Microservices mode.
              </p>
            </div>
          </section>

          {/* Giscus Comments */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">
              Community Thread
            </h2>
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-12 space-y-4 glass rounded-2xl">
                <div className="w-10 h-10 border-4 border-accent/30 border-t-accent rounded-full animate-spin" />
                <p className="text-sm text-muted-foreground">
                  Loading GitHub Discussions...
                </p>
              </div>
            )}
            <div
              className={`giscus-container ${
                isLoading
                  ? "opacity-0"
                  : "opacity-100 transition-opacity duration-300"
              }`}
            />
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
