import { ReactNode } from "react";

type Variant = "ethics" | "info" | "warn" | "tip" | "kid" | "story";

const styles: Record<
  Variant,
  { wrap: string; icon: string; label: string }
> = {
  ethics: {
    wrap: "border-danger/30 bg-danger/[0.06]",
    icon: "🛑",
    label: "Stay Ethical",
  },
  warn: {
    wrap: "border-warn/30 bg-warn/[0.06]",
    icon: "⚠️",
    label: "Careful",
  },
  info: {
    wrap: "border-accent/30 bg-accent/[0.06]",
    icon: "💡",
    label: "Good to know",
  },
  tip: {
    wrap: "border-accent2/30 bg-accent2/[0.06]",
    icon: "🎯",
    label: "Field tip",
  },
  kid: {
    wrap: "border-accent2/30 bg-accent2/[0.06]",
    icon: "🧒",
    label: "In kid words",
  },
  story: {
    wrap: "border-ok/30 bg-ok/[0.06]",
    icon: "📖",
    label: "The grown-up word",
  },
};

export default function Callout({
  variant = "info",
  title,
  children,
}: {
  variant?: Variant;
  title?: string;
  children: ReactNode;
}) {
  const s = styles[variant];
  return (
    <div className={`rounded-xl border ${s.wrap} p-4 md:p-5 my-5`}>
      <div className="flex items-start gap-3">
        <span className="text-lg leading-none mt-0.5">{s.icon}</span>
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide uppercase text-slate-300 mb-1">
            {title ?? s.label}
          </p>
          <div className="text-sm text-slate-300/90 [&>p]:mb-2 [&>p:last-child]:mb-0">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
