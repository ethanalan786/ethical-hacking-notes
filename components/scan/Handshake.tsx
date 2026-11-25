"use client";
import { useState } from "react";

type Msg = { from: "you" | "srv"; label: string; say: string };
const normal: Msg[] = [
  { from: "you", label: "SYN", say: "Hi! Can we talk?" },
  { from: "srv", label: "SYN-ACK", say: "Yes! I hear you. Can you hear me?" },
  { from: "you", label: "ACK", say: "Yep! Connected 🎉" },
];
const stealth: Msg[] = [
  { from: "you", label: "SYN", say: "Hi! Can we talk?" },
  { from: "srv", label: "SYN-ACK", say: "Yes! Port is OPEN." },
  { from: "you", label: "RST", say: "Just kidding, bye! 🏃 (Nmap now knows it's open)" },
];

export default function Handshake() {
  const [mode, setMode] = useState<"normal" | "stealth">("normal");
  const [step, setStep] = useState(0);
  const msgs = mode === "normal" ? normal : stealth;
  const set = (m: "normal" | "stealth") => { setMode(m); setStep(0); };

  return (
    <div className="rounded-3xl bg-panel p-5 shadow-lg ring-1 ring-border">
      <div className="flex gap-2">
        {(["normal", "stealth"] as const).map((m) => (
          <button key={m} onClick={() => set(m)}
            className={`rounded-full px-4 py-2 font-head text-lg ${mode === m ? "bg-kelp text-white" : "bg-panel2"}`}>
            {m === "normal" ? "🤝 Real handshake" : "🥷 Stealth scan (-sS)"}
          </button>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-2 text-center font-head text-xl">
        <div>🕵️ You / Nmap</div><div>🖥️ Server</div>
      </div>
      <div className="mt-3 min-h-[11rem] space-y-3">
        {msgs.slice(0, step).map((m, i) => (
          <div key={`${mode}-${i}`} className={`flex ${m.from === "you" ? "justify-start" : "justify-end"}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${m.from === "you" ? "animate-pop bg-sun/40" : "animate-popR bg-kelp/20"} ${m.label === "RST" ? "!bg-coral/30" : ""}`}>
              <b className="font-head text-lg">{m.label} {m.from === "you" ? "➡️" : "⬅️"}</b>
              <div>{m.say}</div>
            </div>
          </div>
        ))}
        {step === 0 && <p className="pt-8 text-center text-muted">Press “Next packet” to start 👇</p>}
      </div>
      <div className="mt-3 flex gap-2">
        <button disabled={step >= 3} onClick={() => setStep(step + 1)}
          className="rounded-full bg-coral px-5 py-2 font-head text-lg text-white disabled:opacity-40">Next packet</button>
        <button onClick={() => setStep(0)} className="rounded-full bg-panel2 px-5 py-2 font-head text-lg">Replay</button>
      </div>
      {step === 3 && (
        <p className="mt-4 rounded-2xl bg-sun/30 p-3">
          {mode === "normal"
            ? "✅ Full connection made. This is what your browser does for every website."
            : "🔍 Nmap never finishes the call. It only needs the SYN-ACK to know the door is open. It's called “stealth” but modern defenders still see it. It's the default scan now, no -sS needed."}
        </p>
      )}
    </div>
  );
}
