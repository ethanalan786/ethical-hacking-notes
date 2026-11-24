export default function ToolCard({
  name,
  type,
  description,
  passive,
}: {
  name: string;
  type: string;
  description: string;
  passive: boolean;
}) {
  return (
    <div className="rounded-xl border border-border bg-panel p-4 hover:border-accent/40 transition-colors">
      <div className="flex items-center justify-between gap-2">
        <h4 className="font-mono text-sm font-semibold text-white">{name}</h4>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
            passive
              ? "bg-ok/10 text-ok border border-ok/30"
              : "bg-warn/10 text-warn border border-warn/30"
          }`}
        >
          {passive ? "Passive" : "Borderline / Active"}
        </span>
      </div>
      <p className="mt-1 text-[11px] uppercase tracking-wide text-accent2">
        {type}
      </p>
      <p className="mt-2 text-sm text-slate-300">{description}</p>
    </div>
  );
}
