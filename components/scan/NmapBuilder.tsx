"use client";
import { useState } from "react";

const flags = [
  { id: "T4", flag: "-T4", emoji: "🏃", what: "Speed 4 of 5. T1 = turtle 🐢, T5 = rocket 🚀. Faster = might miss stuff or get noticed." },
  { id: "p", flag: "-p-", emoji: "🚪", what: "Check ALL 65,535 doors. Default only checks the top 1,000. A hidden door at port 47000 would be missed!" },
  { id: "A", flag: "-A", emoji: "🔬", what: "Aggressive combo: OS guess (-O) + version (-sV) + scripts + traceroute. Very detailed but slow." },
  { id: "U", flag: "-sU", emoji: "📮", what: "Scan UDP instead of TCP. Slow and full of false alarms, but don't skip it." },
  { id: "O", flag: "-oA client", emoji: "💾", what: "Save results in all formats (client.nmap, .xml, .gnmap). Great for scripts later." },
  { id: "S", flag: "--script ssl-enum-ciphers", emoji: "🔐", what: "Run a helper script. This one grades a site's HTTPS ciphers (A is great, C/D is weak)." },
];

export default function NmapBuilder() {
  const [on, setOn] = useState<string[]>(["T4", "p"]);
  const [target, setTarget] = useState("<your-own-lab-ip>");
  const toggle = (id: string) => setOn((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const cmd = ["nmap", ...flags.filter((f) => on.includes(f.id)).map((f) => f.flag), target].join(" ");

  return (
    <div className="rounded-3xl bg-panel p-5 shadow-lg ring-1 ring-border">
      <p className="font-head text-xl">Tap blocks to build your command 🧱</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {flags.map((f) => (
          <button key={f.id} onClick={() => toggle(f.id)} aria-pressed={on.includes(f.id)}
            className={`rounded-2xl border-4 p-3 text-left transition ${on.includes(f.id) ? "border-kelp bg-kelp/15" : "border-border"}`}>
            <b className="font-head text-lg">{f.emoji} <code>{f.flag}</code></b>
            <div className="text-sm">{f.what}</div>
          </button>
        ))}
      </div>
      <label className="mt-4 block text-sm font-bold">Target (only scan things you own or have written permission for!)
        <input value={target} onChange={(e) => setTarget(e.target.value)} className="mt-1 w-full rounded-xl border-2 border-border bg-bg px-3 py-2 font-mono text-slate-200" />
      </label>
      <pre className="mt-4 overflow-x-auto rounded-2xl bg-sea p-4 font-mono text-sun">$ {cmd}</pre>
      {on.includes("A") && on.includes("p") && (
        <p className="mt-3 rounded-2xl bg-coral/15 p-3">⚠️ <b>-A on every port is slow</b> (could be an hour+). Try staging, see below!</p>
      )}
    </div>
  );
}
