export default function PhaseCard({
  index,
  title,
  tagline,
  story,
  points,
  tools,
  accent,
}: {
  index: number;
  title: string;
  tagline: string;
  story?: string;
  points: string[];
  tools?: string[];
  accent: string;
}) {
  return (
    <div className="group relative rounded-2xl border border-border bg-panel p-5 md:p-6 transition-all hover:border-accent/40 hover:-translate-y-0.5 hover:shadow-glow">
      <div
        className="absolute -top-3 -left-3 flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold text-bg shadow-lg"
        style={{ backgroundColor: accent }}
      >
        {String(index).padStart(2, "0")}
      </div>
      <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-1 text-sm text-muted">{tagline}</p>
      {story && (
        <p className="mt-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[13px] italic leading-relaxed text-slate-300">
          🧒 {story}
        </p>
      )}

      <ul className="mt-4 space-y-2">
        {points.map((p, i) => (
          <li key={i} className="flex gap-2 text-sm text-slate-300">
            <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent/70" />
            <span>{p}</span>
          </li>
        ))}
      </ul>

      {tools && tools.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tools.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-panel2 px-2 py-0.5 text-[11px] font-mono text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
