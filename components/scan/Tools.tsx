const tools = [
  { e: "🧰", n: "Nessus", kid: "A robot inspector that checks every door for known weak locks.", steps: ["Download the .deb (pick the right 32/64-bit!)", "sudo dpkg -i Nessus-*.deb", "sudo /etc/init.d/nessusd start", "Open https://localhost:8834, make account, enter code", "New Scan → Basic Network Scan → name + target → Discovery: all ports → Launch"], tip: "Free Essentials/Home covers up to 16 IPs. Keep plugins updated. Slow? Normal." },
  { e: "💥", n: "Metasploit", kid: "A giant toolbox with a tool for almost everything.", steps: ["msfconsole", "search portscan", "use auxiliary/scanner/portscan/syn", "options (see what's required)", "set RHOSTS <ip> then set PORTS 1-65535", "run"], tip: "Types: auxiliary (scan/info), exploit (attack), post (after you're in). RHOST = one target, RHOSTS = many." },
  { e: "🕸️", n: "Nikto", kid: "Checks a website like a nosy neighbour checks for unlocked windows.", steps: ["nikto -h https://your-test-site", "Read: certificate, missing security headers, old software"], tip: "Missing headers (X-Frame-Options, HSTS) are usually LOW findings, group them in one report item." },
  { e: "🦟", n: "Burp Suite", kid: "A magnifying glass that sits between your browser and a website.", steps: ["Browser proxy → 127.0.0.1 port 8080", "Intercept on: see/change requests", "Right-click site → Add to scope", "Filter: only in-scope items", "Scan → Crawl + Audit"], tip: "Pro (~$400/yr) has the active scanner and is a must for web apps. Crawl first, then scan. Keep threads low so you don't crash the site." },
];
export default function Tools() {
  return (
    <div className="grid gap-4">
      {tools.map((t) => (
        <details key={t.n} className="group rounded-3xl bg-panel p-5 shadow-lg ring-1 ring-border open:ring-kelp">
          <summary className="flex cursor-pointer list-none items-center gap-3">
            <span className="text-4xl transition group-open:rotate-12">{t.e}</span>
            <span><b className="font-head text-2xl">{t.n}</b><br /><span>{t.kid}</span></span>
          </summary>
          <ol className="mt-4 list-decimal space-y-1 pl-6">
            {t.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <p className="mt-3 rounded-2xl bg-sun/30 p-3">💡 {t.tip}</p>
        </details>
      ))}
    </div>
  );
}
