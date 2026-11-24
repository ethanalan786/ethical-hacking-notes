export default function TermCard({
  term,
  pro,
  kid,
  example,
}: {
  term: string;
  pro?: string;
  kid: string;
  example?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-panel p-4 transition-colors hover:border-accent2/40">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h4 className="text-base font-bold text-white">{term}</h4>
        {pro && (
          <span className="rounded-full border border-accent2/30 bg-accent2/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-accent2">
            {pro}
          </span>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">{kid}</p>
      {example && (
        <p className="mt-2.5 rounded-lg bg-panel2 px-3 py-2 text-xs leading-relaxed text-muted">
          <span className="font-semibold text-accent2">Example: </span>
          {example}
        </p>
      )}
    </div>
  );
}
