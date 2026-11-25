"use client";
import { useState } from "react";

const qs = [
  { q: "What are the 3 steps of the TCP handshake?", o: ["SYN, SYN-ACK, ACK", "HELLO, BYE, ACK", "ACK, RST, SYN"], a: 0 },
  { q: "In a stealth scan, what does Nmap send after SYN-ACK?", o: ["ACK", "RST (reset)", "Nothing"], a: 1 },
  { q: "How many TCP ports exist?", o: ["1,000", "10,000", "65,535"], a: 2 },
  { q: "Best way to save scan time?", o: ["Skip UDP forever", "Stage it: fast scan, then -A on open ports", "Use -T5 always"], a: 1 },
  { q: "Why are pentesters 'loud' on purpose?", o: ["To annoy people", "To help the blue team tune alerts", "Because it's faster"], a: 1 },
];
export default function Quiz() {
  const [ans, setAns] = useState<(number | null)[]>(qs.map(() => null));
  const score = ans.filter((a, i) => a === qs[i].a).length;
  return (
    <div className="space-y-4">
      {qs.map((x, i) => (
        <div key={x.q} className="rounded-3xl bg-panel p-5 shadow ring-1 ring-border">
          <b className="font-head text-lg">{x.q}</b>
          <div className="mt-2 flex flex-wrap gap-2">
            {x.o.map((o, j) => {
              const picked = ans[i] === j;
              const cls = ans[i] === null ? "bg-panel2" : picked ? (j === x.a ? "bg-kelp text-white" : "bg-coral text-white") : j === x.a ? "ring-4 ring-kelp bg-panel2" : "bg-panel2 opacity-60";
              return <button key={o} disabled={ans[i] !== null} onClick={() => setAns(ans.map((v, k) => (k === i ? j : v)))} className={`rounded-full px-4 py-2 ${cls}`}>{o}</button>;
            })}
          </div>
        </div>
      ))}
      <p className="font-head text-2xl">Score: {score}/{qs.length} {score === qs.length ? "🏆 Scan master!" : "⭐"}</p>
      <button onClick={() => setAns(qs.map(() => null))} className="rounded-full bg-panel2 px-4 py-2">Reset</button>
    </div>
  );
}
