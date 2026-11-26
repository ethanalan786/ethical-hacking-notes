"use client";

import { useEffect, useState } from "react";

const defaultLinks = [
  { id: "overview", label: "Overview" },
  { id: "five-phases", label: "The 5 Phases of Hacking" },
  { id: "passive-recon", label: "Passive Recon Defined" },
  { id: "physical-social", label: "Physical & Social Recon" },
  { id: "web-host", label: "Web & Host Recon" },
  { id: "tool-reference", label: "OSINT Tool Reference" },
  { id: "walkthrough", label: "Live Walkthrough: Tesla" },
  { id: "password-patterns", label: "Reading Breach Patterns" },
  { id: "hard-words", label: "Hard Words Dictionary" },
  { id: "scope-notes", label: "Scope: Pentest vs Red Team" },
  { id: "takeaways", label: "Key Takeaways" },
  { id: "quiz", label: "Quiz" },
];

export default function Sidebar({
  links = defaultLinks,
}: {
  links?: { id: string; label: string }[];
}) {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="hidden lg:block sticky top-24 h-fit w-64 shrink-0 pr-2">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted px-3">
        On this page
      </p>
      <ul className="space-y-0.5 border-l border-border">
        {links.map((l) => (
          <li key={l.id}>
            <a
              href={`#${l.id}`}
              className={`block border-l-2 py-1.5 pl-4 pr-2 text-sm transition-colors ${
                active === l.id
                  ? "border-accent text-accent font-medium"
                  : "border-transparent text-muted hover:text-slate-200 hover:border-slate-600"
              }`}
              style={{ marginLeft: "-1px" }}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
