export default function Section({ id, emoji, title, kid, children }: {
  id: string; emoji: string; title: string; kid?: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-4xl scroll-mt-20 px-5 py-12">
      <h2 className="font-head text-3xl font-semibold sm:text-4xl">
        <span className="mr-2">{emoji}</span>{title}
      </h2>
      {kid && <p className="mt-2 rounded-2xl bg-sun/30 px-4 py-3 text-lg text-sea">🧒 <b>Kid version:</b> {kid}</p>}
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}

export function Tip({ children, tone = "kelp" }: { children: React.ReactNode; tone?: "kelp" | "coral" | "sun" }) {
  const c = { kelp: "border-kelp bg-kelp/10", coral: "border-coral bg-coral/10", sun: "border-sun bg-sun/20" }[tone];
  return <div className={`rounded-2xl border-l-8 p-4 text-base ${c}`}>{children}</div>;
}
