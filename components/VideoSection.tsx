"use client";

import { useState, type ReactNode } from "react";

export default function VideoSection({
  id,
  time,
  title,
  children,
  defaultOpen = true,
}: {
  id: string;
  time: string;
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section id={id} className="mb-6 scroll-mt-24">
      <div className="overflow-hidden rounded-2xl border border-border bg-panel transition-colors hover:border-accent/30">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center gap-3 px-5 py-4 text-left"
        >
          <span className="shrink-0 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
            {time}
          </span>
          <span className="min-w-0 flex-1 text-base font-bold text-white">
            {title}
          </span>
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          >
            <path d="M6 8l4 4 4-4" />
          </svg>
        </button>
        {open && (
          <div className="border-t border-border px-5 py-5 md:px-6">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
