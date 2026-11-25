export default function TopNav({
  subtitle = "5 Phases & Passive Recon (OSINT)",
}: {
  subtitle?: string;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent2 text-sm font-bold text-bg">
            λ
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">
              Ethical Hacking Notes
            </p>
            <p className="text-[11px] text-muted">
              {subtitle}
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-ok/30 bg-ok/10 px-3 py-1 text-[11px] font-medium text-ok">
          <span className="h-1.5 w-1.5 rounded-full bg-ok" /> For authorized,
          ethical use only
        </span>
      </div>
    </header>
  );
}
