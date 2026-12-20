import React from "react";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] py-16 px-4 bg-background/60">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-3">
              <div className="w-7 h-7 bg-gradient-to-br from-accent to-blue-500 rounded-lg flex items-center justify-center font-bold text-[#09090b] text-xs">
                B
              </div>
              <span className="font-semibold">Backend Template</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Generate production-ready Express.js APIs with TypeScript, JavaScript, Docker, PM2, JWT auth, Zod, and Swagger UI.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-xs uppercase tracking-wider text-muted-foreground">
              Resources
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/builder" className="text-muted-foreground hover:text-accent transition">
                  Blueprint Builder
                </Link>
              </li>
              <li>
                <Link href="/docs" className="text-muted-foreground hover:text-accent transition">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/guides" className="text-muted-foreground hover:text-accent transition">
                  Engineering Guides
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="text-muted-foreground hover:text-accent transition">
                  Changelog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-xs uppercase tracking-wider text-muted-foreground">
              Community
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/discussions" className="text-muted-foreground hover:text-accent transition">
                  Discussions
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/ALADETAN-IFE/backend-template"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/ALADETAN-IFE/backend-template/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition"
                >
                  Issue Tracker
                </a>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/@ifecodes/backend-template"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition"
                >
                  npm Package
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-xs uppercase tracking-wider text-muted-foreground">
              Project &amp; Legal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-accent transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-accent transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-muted-foreground hover:text-accent transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-accent transition">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            Apache-2.0 License (CLI) · MIT License (Generated Templates) · Open Source
          </p>
          <p>
            Maintained by{" "}
            <a
              href="https://ifecodes.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-cyan-300 transition"
            >
              IfeCodes
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
