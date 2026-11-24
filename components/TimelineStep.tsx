import { ReactNode } from "react";

export default function TimelineStep({
  step,
  title,
  children,
  isLast,
}: {
  step: number;
  title: string;
  children: ReactNode;
  isLast?: boolean;
}) {
  return (
    <div className="relative pl-10">
      {!isLast && (
        <span className="absolute left-[15px] top-8 bottom-0 w-px bg-border" />
      )}
      <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-accent/40 bg-panel2 text-xs font-bold text-accent">
        {step}
      </span>
      <h4 className="text-base font-semibold text-white">{title}</h4>
      <div className="mt-1.5 text-sm text-slate-300 space-y-2 [&>p]:leading-relaxed">
        {children}
      </div>
    </div>
  );
}
