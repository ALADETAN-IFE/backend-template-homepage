"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const DOC_LINKS = [
  { href: "/docs", label: "Quick Start & CLI" },
  { href: "/docs/architecture", label: "Architecture" },
  { href: "/docs/authentication", label: "JWT Authentication" },
  { href: "/docs/validation-and-security", label: "Validation & Security" },
  { href: "/docs/deployment", label: "Docker, PM2 & CI/CD" },
] as const;

export default function DocsSidebarNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Documentation sections" className="flex flex-wrap lg:flex-col gap-1.5">
      {DOC_LINKS.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`px-3 py-2 rounded-lg text-sm transition ${
              active
                ? "text-accent bg-accent/10 font-medium border border-accent/20"
                : "text-muted-foreground hover:text-accent hover:bg-accent/5"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
