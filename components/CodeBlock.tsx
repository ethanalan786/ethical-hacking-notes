"use client";

import { useState } from "react";

export default function CodeBlock({
  code,
  label,
}: {
  code: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard may be unavailable; fail silently
    }
  }

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-border bg-[#0a0d14] shadow-glow">
      <div className="flex items-center justify-between border-b border-border bg-panel2 px-4 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-warn/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-ok/70" />
          {label && (
            <span className="ml-3 text-[11px] text-muted font-mono">
              {label}
            </span>
          )}
        </div>
        <button
          onClick={copy}
          className="text-[11px] font-medium text-muted hover:text-accent transition-colors px-2 py-1 rounded-md hover:bg-white/5"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
        <code className="font-mono text-accent/90 whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}
