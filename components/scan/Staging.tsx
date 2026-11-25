"use client";
import { useState } from "react";

export default function Staging() {
  const [run, setRun] = useState(0);
  return (
    <div className="rounded-3xl bg-panel p-5 shadow-lg ring-1 ring-border">
      <p>Imagine finding which rooms in a giant hotel have lights on 🏨💡</p>
      <button onClick={() => setRun(run + 1)} className="mt-3 rounded-full bg-coral px-5 py-2 font-head text-lg text-white">
        {run ? "Race again 🔁" : "Start the race 🏁"}
      </button>
      {run > 0 && (
        <div key={run} className="mt-5 space-y-5">
          <div>
            <b>🐢 One-step: <code>nmap -A -p- target</code></b>
            <div className="mt-1 h-6 overflow-hidden rounded-full bg-panel2">
              <div className="h-full rounded-full bg-coral" style={{ animation: "fill 12s linear forwards" }} />
            </div>
            <small>Deep-checks ALL 65,535 ports. Slow.</small>
          </div>
          <div>
            <b>🐇 Staged: step 1 fast, step 2 deep</b>
            <div className="mt-1 flex h-6 gap-1 overflow-hidden rounded-full bg-panel2">
              <div className="h-full bg-sun" style={{ width: 0, animation: "fill 3s linear forwards", maxWidth: "25%" }} />
              <div className="h-full bg-kelp" style={{ width: 0, animation: "fill 1.5s linear 3s forwards", maxWidth: "10%" }} />
            </div>
            <small>1) <code>nmap -T4 -p- target</code> → finds 53, 80, 443. 2) <code>nmap -T4 -A -p53,80,443 target</code></small>
          </div>
          <p className="rounded-2xl bg-kelp/15 p-3">🏆 Staging wins: find the open doors first, then inspect only those.</p>
        </div>
      )}
    </div>
  );
}
