export default function Radar() {
  return (
    <div className="relative mx-auto grid h-64 w-64 place-items-center sm:h-80 sm:w-80" aria-hidden>
      {[0, 0.8, 1.6].map((d) => (
        <span key={d} className="absolute inset-0 animate-ping2 rounded-full border-4 border-kelp" style={{ animationDelay: `${d}s` }} />
      ))}
      <div className="grid h-24 w-24 place-items-center rounded-full bg-sea text-5xl animate-bob">🕵️</div>
      {[["🌐", "left-2 top-6"], ["🖥️", "right-0 top-24"], ["🔓", "bottom-4 left-10"]].map(([e, p]) => (
        <span key={e} className={`absolute text-3xl ${p}`}>{e}</span>
      ))}
    </div>
  );
}
