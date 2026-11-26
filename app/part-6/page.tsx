import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";
import SectionHeading from "@/components/SectionHeading";
import Quiz from "@/components/Quiz";
import Sidebar from "@/components/Sidebar";
import TermCard from "@/components/TermCard";
import TimelineStep from "@/components/TimelineStep";
import TopNav from "@/components/TopNav";

const sidebarLinks = [
  { id: "overview", label: "Overview" },
  { id: "process", label: "The Pentest Order" },
  { id: "netdiscover", label: "Step 1: Find Machines" },
  { id: "scanning", label: "Step 2: Scan Ports" },
  { id: "kioptrix-results", label: "Kioptrix Results" },
  { id: "web-checks", label: "Step 3: Web Checks" },
  { id: "vuln-lookup", label: "Step 4: Look Up CVEs" },
  { id: "smb", label: "Step 5: SMB Enumeration" },
  { id: "reporting", label: "What to Report" },
  { id: "documentation", label: "Documentation Habits" },
  { id: "htb-example", label: "Live Example: HTB" },
  { id: "cheat-sheet", label: "Tool Cheat Sheet" },
  { id: "takeaways", label: "Memory Tricks" },
  { id: "quiz", label: "Quiz" },
];

const quizQuestions = [
  {
    q: "netdiscover finds live machines by sending…",
    options: ["Ping packets", "ARP requests", "DNS queries"],
    answer: 1,
  },
  {
    q: "What does `nmap -p-` do?",
    options: [
      "Scan only port 80",
      "Scan all 65,535 ports",
      "Scan the top 1,000 ports quietly",
    ],
    answer: 1,
  },
  {
    q: "`nmap -A` turns on…",
    options: [
      "Only OS detection",
      "OS detection, version detection, script scanning, and traceroute",
      "Aggressive brute-forcing",
    ],
    answer: 1,
  },
  {
    q: "What's the smart nmap strategy?",
    options: [
      "Run -A on all 65,535 ports at once",
      "Fast sweep first, then -A only on the ports found open",
      "Only scan UDP",
    ],
    answer: 1,
  },
  {
    q: "`curl -I http://<IP>` returns…",
    options: [
      "The full webpage HTML",
      "Just the response headers",
      "The server's SSL certificate",
    ],
    answer: 1,
  },
  {
    q: "dirbuster works by…",
    options: [
      "Exploiting a buffer overflow",
      "Brute-forcing URLs with a wordlist of common names",
      "Reading SSL certificates",
    ],
    answer: 1,
  },
  {
    q: "Before trusting that an exploit applies, you must match…",
    options: [
      "Just the software name",
      "OS + software + exact version",
      "Only the target's IP address",
    ],
    answer: 1,
  },
  {
    q: "`smbclient -L <IP>` does what?",
    options: [
      "Lists SMB shares on the target",
      "Uploads a file to a share",
      "Brute-forces SMB passwords",
    ],
    answer: 0,
  },
];

const processSteps = [
  {
    step: 1,
    title: "Discover",
    kid: "Find which machines exist on a network.",
  },
  {
    step: 2,
    title: "Scan",
    kid: "Find which doors (ports) are open on those machines.",
  },
  {
    step: 3,
    title: "Enumerate",
    kid: "Look closely at what's running behind each open door.",
  },
  {
    step: 4,
    title: "Exploit",
    kid: "Actually break in — covered in a later video, not this one.",
  },
  {
    step: 5,
    title: "Report",
    kid: "Write up everything found, even things you didn't exploit.",
  },
];

const kioptrixPorts = [
  { port: "22", service: "SSH", version: "OpenSSH 2.9p2" },
  {
    port: "80",
    service: "HTTP (web)",
    version: "Apache 1.3.20, mod_ssl 2.8.4, OpenSSL 0.9.6b, on Red Hat Linux",
  },
  { port: "111", service: "RPC bind", version: "—" },
  { port: "139", service: "SMB (file sharing)", version: "Samba" },
  { port: "443", service: "HTTPS", version: "same as port 80" },
  { port: "32768", service: "another RPC service", version: "—" },
];

const vulnTools = [
  {
    term: "Google",
    pro: "Quick first check",
    kid: "Search the exact version string — sometimes the answer is one search away.",
    example: "\"Apache 1.3.20 exploit\" — fast, but verify it's not a Windows-only bug on a Linux box.",
  },
  {
    term: "CVEdetails.com",
    pro: "CVE database",
    kid: "Lists every official vulnerability ID (CVE) for a piece of software, sortable by severity — closer to 10 = more dangerous.",
    example: "Look up Apache 1.3.20 → see every CVE that ever affected it.",
  },
  {
    term: "Exploit-DB",
    pro: "exploit-db.com",
    kid: "A huge library of actual working exploit code for known vulnerabilities.",
    example: "Find a ready-made script instead of writing your own.",
  },
  {
    term: "searchsploit",
    pro: "Offline Exploit-DB",
    kid: "The offline copy of Exploit-DB, built into Kali — no internet needed.",
    example: "searchsploit apache 1.3.20",
  },
];

const severityRows = [
  {
    finding: "Default Apache test page left exposed",
    severity: "Low",
    why: "Leaks server/OS type, signals general poor hygiene",
  },
  {
    finding: "Server header discloses software + version",
    severity: "Low",
    why: "Information disclosure",
  },
  {
    finding: "Generic 404 error page (not custom)",
    severity: "Low",
    why: "Information disclosure",
  },
  {
    finding: "Missing security headers (XSS protection, anti-clickjacking)",
    severity: "Low (web app only)",
    why: "Nitpicky for a network pentest, relevant for a web app assessment",
  },
  {
    finding: "Weak/broken SSL ciphers (grade F)",
    severity: "Medium-ish, usually just noted",
    why: "Hard to realistically exploit in the test window",
  },
  {
    finding: "Anonymous SMB share listing allowed",
    severity: "Finding",
    why: "Shouldn't be visible to unauthenticated users",
  },
  {
    finding: "SMB signing not required",
    severity: "Finding (bigger in AD environments)",
    why: "Enables credential relay attacks",
  },
  {
    finding: "Outdated Apache/mod_ssl/OpenSSL with matching known exploit",
    severity: "High/Critical",
    why: "Real potential for remote code execution",
  },
];

const cheatSheet = [
  { tool: "netdiscover", purpose: "Find live hosts via ARP", example: "netdiscover -r 192.168.1.0/24" },
  { tool: "nmap", purpose: "Port scanning + service/OS detection", example: "nmap -T4 -A -p- <IP>" },
  { tool: "Nessus", purpose: "Automated vulnerability scanner", example: "GUI — \"Basic Network Scan\"" },
  { tool: "curl -I", purpose: "Grab just HTTP response headers", example: "curl -I http://<IP>" },
  { tool: "nikto", purpose: "Automated web server vuln/misconfig scanner", example: "nikto -h <IP>" },
  { tool: "dirbuster", purpose: "Brute-force hidden directories/files", example: "GUI — target URL + wordlist" },
  { tool: "nmap --script ssl-enum-ciphers", purpose: "Grade SSL/TLS cipher strength", example: "-p 443 <IP>" },
  { tool: "searchsploit", purpose: "Offline Exploit-DB search", example: "searchsploit <software> <version>" },
  { tool: "smbclient -L", purpose: "List SMB shares", example: "smbclient -L <IP>" },
  { tool: "msfconsole + smb_version", purpose: "Identify exact SMB/Samba version", example: "use auxiliary/scanner/smb/smb_version" },
  { tool: "/etc/hosts edit", purpose: "Manually resolve a custom hostname to an IP", example: "add a line: <IP> name.htb" },
];

const memoryTricks = [
  "Enumeration = looking, not touching. Exploitation comes later.",
  "Nessus = broad & automatic. nmap = precise & manual. Use both.",
  "-A on nmap = turn everything on at once (slow but thorough) — use it only on ports you already know are open.",
  "Low findings add up. Headers, E-Tags, default pages — small leaks, but worth noting; they hint at bigger sloppiness elsewhere.",
  "Always match ALL conditions (OS + software + exact version) before trusting an exploit is relevant.",
  "Get permission before firing real exploits — a wrong guess can crash a server.",
];

export default function PartSix() {
  return (
    <div className="min-h-screen bg-bg">
      <TopNav subtitle="Part 6 · Enumeration & Pentest Walkthrough" />

      <div className="mx-auto flex max-w-7xl gap-10 px-4 py-10 md:px-8">
        <Sidebar links={sidebarLinks} />

        <main className="min-w-0 flex-1 max-w-3xl">
          {/* ============ OVERVIEW ============ */}
          <section id="overview" className="scroll-mt-24 mb-16">
            <p className="mb-3 inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              Part 6 · Study Notes
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Network <span className="gradient-text">Enumeration</span> &amp;
              Pentesting Walkthrough
            </h1>
            <p className="mt-4 max-w-2xl text-slate-300">
              Before you can break into a house, you walk around it first:
              count the doors, check which windows are open, read the mailbox
              label to see who lives there. <strong>Enumeration</strong> is
              that walk-around step for a computer or network — looking at
              everything it&apos;s running and exposing, before trying to break
              in. This entire chapter is about{" "}
              <strong>looking, not breaking in</strong>.
            </p>

            <Callout variant="ethics" title="Practice machines only">
              <p>
                Everything here is done on machines the tester is authorized to
                attack — <strong>Kioptrix</strong> (a deliberately vulnerable
                training VM) and <strong>Hack The Box</strong> (a legal
                practice platform). Never run these tools against a system you
                don&apos;t own or don&apos;t have written permission to test.
                Doing so is illegal.
              </p>
            </Callout>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["5", "Steps in the pentest order"],
                ["3", "Covered here: look, don't break"],
                ["11", "Tools in the cheat sheet"],
                ["2", "Live targets: Kioptrix & HTB"],
              ].map(([n, l]) => (
                <div
                  key={l}
                  className="rounded-xl border border-border bg-panel p-4 text-center"
                >
                  <p className="text-2xl font-bold text-white">{n}</p>
                  <p className="mt-1 text-[11px] text-muted leading-tight">
                    {l}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ============ PROCESS ============ */}
          <section className="mb-16">
            <SectionHeading
              id="process"
              eyebrow="Big picture"
              title="The Pentest Order"
              subtitle="Every real engagement follows the same five steps — this chapter covers steps 1–3 only."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {processSteps.map((s) => (
                <div
                  key={s.step}
                  className={`rounded-xl border p-5 ${
                    s.step <= 3
                      ? "border-ok/30 bg-ok/[0.05]"
                      : "border-border bg-panel opacity-70"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                        s.step <= 3
                          ? "bg-ok/15 text-ok"
                          : "bg-panel2 text-muted"
                      }`}
                    >
                      {s.step}
                    </span>
                    <h3 className="font-semibold text-white">{s.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{s.kid}</p>
                </div>
              ))}
            </div>
            <Callout variant="info" title="Why the order matters">
              <p>
                Each step feeds the next: you can&apos;t scan machines you
                haven&apos;t discovered, can&apos;t enumerate doors that aren&apos;t
                open, and can&apos;t exploit what you haven&apos;t enumerated.
                Skipping ahead wastes time and gets noisy.
              </p>
            </Callout>
          </section>

          {/* ============ STEP 1: NETDISCOVER ============ */}
          <section className="mb-16">
            <SectionHeading
              id="netdiscover"
              eyebrow="Step 1"
              title="Find Machines on the Network — netdiscover"
              subtitle="Shout 'is anybody home?' down every house number on the street and listen for replies."
            />
            <CodeBlock
              label="terminal"
              code={`ifconfig                      # find your own IP first
netdiscover -r 192.168.202.0/24`}
            />
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent2" />
                <span>
                  <code className="text-accent">-r</code> = range.{" "}
                  <code className="text-accent">/24</code> means &quot;scan all
                  256 addresses in this block&quot; — a whole subnet.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent2" />
                <span>
                  Technically it sends <strong>ARP requests</strong> across the
                  IP range and lists every device that answers.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent2" />
                <span>
                  The attacker&apos;s own IP, the router (often{" "}
                  <code className="text-accent">.1</code> or{" "}
                  <code className="text-accent">.2</code>), and broadcast (
                  <code className="text-accent">.254</code>) usually answer by
                  default — the interesting result is any{" "}
                  <strong>other</strong> live IP (here, <code>.130</code>, the
                  target).
                </span>
              </li>
            </ul>
          </section>

          {/* ============ STEP 2: SCANNING ============ */}
          <section className="mb-16">
            <SectionHeading
              id="scanning"
              eyebrow="Step 2"
              title="Scan for Open Ports & Vulnerabilities"
              subtitle="Two tools, two styles: Nessus is fire-and-forget, nmap is the detailed manual scanner."
            />

            <div className="space-y-7">
              <TimelineStep step={1} title="Nessus — the automatic scanner">
                <p>
                  A paid tool (free trial scans up to 16 hosts). You create a
                  scan: give it the target IP, choose &quot;scan all ports,&quot;
                  choose to check for known web vulnerabilities, click{" "}
                  <strong>Launch</strong> — and it runs on its own against a
                  huge database of known security flaws (CVEs).
                </p>
                <p>
                  Why: thorough but slow, and it sometimes reports{" "}
                  <strong>false positives</strong> — humans still have to
                  confirm findings manually.
                </p>
                <Callout variant="tip" title="Pro tip">
                  <p>
                    Nessus scans can be <strong>scheduled</strong> — kick one
                    off at 8 AM instead of babysitting it.
                  </p>
                </Callout>
              </TimelineStep>

              <TimelineStep step={2} title="nmap — the detailed manual scan">
                <CodeBlock
                  label="terminal"
                  code={`nmap -T4 -p- 192.168.202.130        # fast scan, ALL ports, no service detection yet
nmap -T4 -A -p 22,80,111,139,443,32768 192.168.202.130   # deep scan on found ports`}
                />
                <ul className="space-y-1.5 text-sm text-slate-300">
                  <li>
                    <code className="text-accent">-T4</code> = speed setting
                    (faster timing template).
                  </li>
                  <li>
                    <code className="text-accent">-p-</code> = scan all
                    65,535 ports, not just the common ~1,000.
                  </li>
                  <li>
                    <code className="text-accent">-A</code> = Aggressive: OS
                    detection, version detection, script scanning, and
                    traceroute all at once.
                  </li>
                </ul>
                <p>
                  <strong>Why scan twice?</strong> First a fast sweep to find
                  which ports are open, then the heavy{" "}
                  <code className="text-accent">-A</code> scan only on those
                  ports — much faster than <code>-A</code> on all 65,535.
                </p>
                <p>
                  <strong>Don&apos;t forget UDP:</strong>{" "}
                  <code className="text-accent">
                    nmap -sU -T4 -p 1-1000 &lt;IP&gt;
                  </code>{" "}
                  — many scans only check TCP and miss UDP services entirely.
                </p>
              </TimelineStep>
            </div>
          </section>

          {/* ============ KIOPTRIX RESULTS ============ */}
          <section className="mb-16">
            <SectionHeading
              id="kioptrix-results"
              eyebrow="What nmap found"
              title="Kioptrix Port Table"
              subtitle="The target's open doors, services, and exact versions."
            />
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-panel2 text-left">
                    <th className="px-4 py-2.5 font-semibold text-white">Port</th>
                    <th className="px-4 py-2.5 font-semibold text-white">Service</th>
                    <th className="px-4 py-2.5 font-semibold text-white">Version</th>
                  </tr>
                </thead>
                <tbody>
                  {kioptrixPorts.map((r) => (
                    <tr key={r.port} className="border-b border-border/60 last:border-0">
                      <td className="px-4 py-2.5 font-mono text-accent">{r.port}</td>
                      <td className="px-4 py-2.5 text-slate-200">{r.service}</td>
                      <td className="px-4 py-2.5 text-slate-300">{r.version}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Callout variant="info" title="Reading the table">
              <p>
                Ports <strong>111 + 139</strong> together are a classic pairing
                — RPC bind often shows up alongside SMB/Samba. And OS guesses
                from nmap (like &quot;Linux kernel 2.4&quot;) are often wrong —
                treat them as a hint, not fact.
              </p>
            </Callout>
          </section>

          {/* ============ STEP 3: WEB CHECKS ============ */}
          <section className="mb-16">
            <SectionHeading
              id="web-checks"
              eyebrow="Step 3"
              title="Checking the Web Server"
              subtitle="curl for headers, nikto for the automated web scan, dirbuster for hidden pages, and nmap for TLS strength."
            />
            <div className="space-y-7">
              <TimelineStep step={1} title="curl — grab just the headers">
                <CodeBlock label="terminal" code={`curl -I http://192.168.202.130`} />
                <p>
                  <code className="text-accent">-I</code> fetches only the
                  response headers, not the whole page — a quick way to see
                  what software is running.
                </p>
                <p>
                  Here it revealed:{" "}
                  <code className="text-accent">
                    Server: Apache/1.3.20 (Unix) mod_ssl/2.8.4 OpenSSL/0.9.6b
                  </code>
                  . The server is literally telling an attacker exactly what
                  software and version it runs — a weakness called{" "}
                  <strong>information disclosure</strong>. Specific old version
                  numbers = specific known vulnerabilities to look up.
                </p>
              </TimelineStep>

              <TimelineStep step={2} title="nikto — 100 common mistakes at once">
                <CodeBlock label="terminal" code={`nikto -h 192.168.202.130`} />
                <p>
                  Kid version: a robot that knocks on a website&apos;s door and
                  checks for common mistakes — old software, missing safety
                  headers, leftover files.
                </p>
                <p>
                  It flagged: outdated Apache/mod_ssl/OpenSSL, ETag information
                  leakage, missing security headers, the risky{" "}
                  <code className="text-accent">TRACE</code> HTTP method, and
                  discoverable directories (like <code>/manual</code>,{" "}
                  <code>/usage</code>).
                </p>
                <Callout variant="warn" title="Judgment call">
                  <p>
                    Not every nikto finding belongs in every report. Missing
                    headers and E-Tags are real but low-severity — worth
                    noting on a deep web app assessment, often skipped on a
                    broader external network assessment unless nothing bigger
                    turns up.
                  </p>
                </Callout>
              </TimelineStep>

              <TimelineStep step={3} title="dirbuster — try every room name">
                <p>
                  Brute-forces URLs by trying thousands of common
                  directory/file names from a wordlist, watching for success
                  codes (like HTTP 200). GUI tool —{" "}
                  <code className="text-accent">dirbuster</code>.
                </p>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  <li>
                    <strong>Target:</strong>{" "}
                    <code className="text-accent">http://192.168.202.130:80</code>
                  </li>
                  <li>
                    <strong>Wordlist:</strong>{" "}
                    <code className="text-accent">
                      /usr/share/wordlists/dirbuster/directory-list-lowercase-2.3-small.txt
                    </code>{" "}
                    — bigger lists exist (&quot;medium,&quot; &quot;large&quot;);
                    bigger = more thorough but slower.
                  </li>
                  <li>
                    <strong>File extensions:</strong>{" "}
                    <code className="text-accent">php</code> for this Apache/PHP
                    stack; on IIS/Windows try{" "}
                    <code className="text-accent">asp, aspx, asmx</code> instead.
                  </li>
                  <li>
                    <strong>Recursive mode:</strong> if it finds a directory,
                    it also brute-forces inside that directory.
                  </li>
                </ul>
                <p>
                  It found a hidden <code>/usage</code> statistics page leaking
                  visited URLs — another information disclosure finding, and a
                  sign the admin forgot to lock it down.
                </p>
              </TimelineStep>

              <TimelineStep step={4} title="ssl-enum-ciphers — grade the door lock" isLast>
                <CodeBlock
                  label="terminal"
                  code={`nmap --script ssl-enum-ciphers -p 443 192.168.202.130`}
                />
                <p>
                  Tests every SSL/TLS cipher suite the server offers and grades
                  each (A = strong, F = broken/deprecated). The target&apos;s
                  best cipher was only a <strong>&quot;D&quot;</strong>, with
                  most graded <strong>&quot;F&quot;</strong> — outdated
                  encryption with known attacks (POODLE, BEAST/Bar Mitzvah,
                  SSL DROWN).
                </p>
                <p>
                  These are real findings worth reporting, but usually not
                  worth <em>attempting</em> — they typically need a
                  man-in-the-middle position and huge amounts of time. Also
                  mentioned: Qualys SSL Labs (web-based, needs an
                  internet-facing site) and testssl.sh.
                </p>
              </TimelineStep>
            </div>
          </section>

          {/* ============ STEP 4: VULN LOOKUP ============ */}
          <section className="mb-16">
            <SectionHeading
              id="vuln-lookup"
              eyebrow="Step 4"
              title="Look Up Found Software for Known Vulnerabilities"
              subtitle="Once you know exact software + version numbers, you research them."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {vulnTools.map((v) => (
                <TermCard key={v.term} {...v} />
              ))}
            </div>
            <CodeBlock
              label="terminal"
              code={`searchsploit apache 1.3.20
searchsploit apache 1.3   # broader search catches more results`}
            />
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent2" />
                <span>
                  Exploit files may be written in C (compile it yourself),
                  Perl, or Ruby — a Ruby exploit usually means it&apos;s
                  already built into Metasploit as a ready-to-use module.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent2" />
                <span>
                  <strong>Always read the exploit&apos;s requirements.</strong>{" "}
                  One &quot;Apache 1.3.20&quot; exploit turned out to only
                  affect <strong>Windows</strong> servers — useless on this
                  Linux/Red Hat target. Match OS + software + exact version,
                  not just the headline name.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-ok" />
                <span>
                  <strong>&quot;Bingo&quot; moment:</strong> mod_ssl 2.8.4 +
                  Apache 1.3.20 + Red Hat matched the exact conditions of a
                  known mod_ssl buffer overflow exploit — a strong candidate
                  to try later, during actual exploitation.
                </span>
              </li>
            </ul>
          </section>

          {/* ============ STEP 5: SMB ============ */}
          <section className="mb-16">
            <SectionHeading
              id="smb"
              eyebrow="Step 5"
              title="Enumerating File Sharing — SMB"
              subtitle="Samba shares can leak files, users, and version info — sometimes without a password."
            />
            <div className="space-y-7">
              <TimelineStep step={1} title="List the shares">
                <CodeBlock label="terminal" code={`smbclient -L 192.168.202.130`} />
                <p>
                  <code className="text-accent">-L</code> = list the available
                  shares (like folders) on the SMB server. Logging in as a
                  blank/anonymous user and seeing share names at all is{" "}
                  <strong>itself a finding</strong> — a real server shouldn&apos;t
                  let random unauthenticated people see what&apos;s there.
                </p>
              </TimelineStep>

              <TimelineStep step={2} title="Try connecting anonymously">
                <CodeBlock
                  label="terminal"
                  code={`smbclient //192.168.202.130/admin$ -U ""
smbclient //192.168.202.130/IPC$ -U ""`}
                />
                <ul className="space-y-1.5 text-sm text-slate-300">
                  <li>
                    <code>admin$</code> — hidden admin share → got{" "}
                    &quot;wrong password&quot;, locked down (good).
                  </li>
                  <li>
                    <code>IPC$</code> — special &quot;pipe&quot; share →
                    anonymous login <strong>succeeded</strong>, though listing
                    files inside was denied.
                  </li>
                </ul>
              </TimelineStep>

              <TimelineStep step={3} title="Find the exact Samba version">
                <CodeBlock
                  label="msfconsole"
                  code={`use auxiliary/scanner/smb/smb_version
set rhosts 192.168.202.130
run`}
                />
                <p>
                  Metasploit&apos;s built-in scanner identified{" "}
                  <strong>Samba 2.2.1a</strong>. Nessus had separately flagged
                  &quot;SMB signing not required&quot; — serious in
                  Windows/Active Directory environments because it enables{" "}
                  <strong>credential relay attacks</strong> (reusing someone&apos;s
                  login attempt without ever knowing their password).
                </p>
              </TimelineStep>

              <TimelineStep step={4} title="Match it to an exploit" isLast>
                <CodeBlock
                  label="terminal"
                  code={`searchsploit samba 2.2

# or inside msfconsole:
search trans2open
info exploit/linux/samba/trans2open`}
                />
                <p>
                  Found a match for Samba 2.2.0–2.2.8 — a known{" "}
                  <strong>trans2open</strong> buffer overflow. The{" "}
                  <code>info</code> output explained exactly what it needs
                  (specific x86 Linux builds, specific stack protections
                  disabled) — important, because the tester didn&apos;t know
                  the exact OS architecture.
                </p>
                <Callout variant="ethics" title="Golden rule">
                  <p>
                    Always get <strong>explicit permission</strong> before
                    running any real exploit — especially one that could crash
                    a server (a denial-of-service side effect). Never knock
                    over a client&apos;s network by accident.
                  </p>
                </Callout>
              </TimelineStep>
            </div>
          </section>

          {/* ============ REPORTING ============ */}
          <section className="mb-16">
            <SectionHeading
              id="reporting"
              eyebrow="Step 5 of the order"
              title="Deciding What to Report"
              subtitle="Every single discovery gets written into a report, usually scored by severity."
            />
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-panel2 text-left">
                    <th className="px-4 py-2.5 font-semibold text-white">Example finding</th>
                    <th className="px-4 py-2.5 font-semibold text-white">Severity</th>
                    <th className="px-4 py-2.5 font-semibold text-white">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {severityRows.map((r) => (
                    <tr key={r.finding} className="border-b border-border/60 align-top last:border-0">
                      <td className="px-4 py-2.5 text-slate-200">{r.finding}</td>
                      <td className="px-4 py-2.5">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            r.severity.startsWith("High")
                              ? "bg-danger/15 text-danger border border-danger/30"
                              : r.severity.startsWith("Medium")
                                ? "bg-warn/15 text-warn border border-warn/30"
                                : "bg-panel2 text-muted border border-border"
                          }`}
                        >
                          {r.severity}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-slate-300">{r.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Callout variant="tip" title="Bundle the small stuff">
              <p>
                If several similar low-severity issues show up repeatedly
                (lots of little info leaks), bundle them into{" "}
                <strong>one combined finding</strong> with several screenshots,
                instead of a dozen separate low-priority entries. And only
                things actually confirmed as exploitable in-scope get written
                up as &quot;exploited&quot; — others get &quot;identified but not
                exploited/attempted,&quot; with a clear recommendation (e.g.
                &quot;patch this software&quot;).
              </p>
            </Callout>
          </section>

          {/* ============ DOCUMENTATION ============ */}
          <section className="mb-16">
            <SectionHeading
              id="documentation"
              eyebrow="Field habits"
              title="Documentation Habits"
              subtitle="Notes organized like a real report save hours later."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-panel p-5">
                <h3 className="font-semibold text-white">📝 Note-taking</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent2" />
                    <span>
                      <strong>KeepNote</strong> (free, Linux/Windows) or{" "}
                      <strong>CherryTree</strong> as alternatives.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent2" />
                    <span>
                      Structure notes like a real report: organize by category
                      → a &quot;Vulnerabilities&quot; section → one child page
                      per finding → include target IP, severity, and a
                      screenshot.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-border bg-panel p-5">
                <h3 className="font-semibold text-white">📸 Screenshot tips</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent2" />
                    <span>
                      <strong>Crop tightly</strong> — just enough to prove the
                      finding, not the whole screen.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent2" />
                    <span>
                      <strong>Invert the colors</strong> (black terminal →
                      white) before pasting: saves printer ink and looks more
                      professional.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent2" />
                    <span>
                      Use built-in <strong>highlight/border/blur</strong> tools
                      to point at the important part or hide sensitive info.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* ============ HTB EXAMPLE ============ */}
          <section className="mb-16">
            <SectionHeading
              id="htb-example"
              eyebrow="Second live example"
              title="Hack The Box: an 'active' machine"
              subtitle="The same process repeated on a random HTB box — it works the same way everywhere."
            />
            <div className="space-y-7">
              <TimelineStep step={1} title="Fast port sweep">
                <CodeBlock label="terminal" code={`nmap -T4 -p- <IP>`} />
                <p>
                  Found port 80 (filtered) and port 22 open, plus a filtered
                  port 6080.
                </p>
              </TimelineStep>
              <TimelineStep step={2} title="Visit the site">
                <p>
                  The site redirected to a signup page offering SFTP credentials
                  and a &quot;personal homepage.&quot; Viewing the page source
                  revealed it used <strong>Jekyll</strong> (a static site
                  generator) and referenced a hidden admin link resolving to{" "}
                  <code className="text-accent">127.htb</code> on port 6080.
                </p>
              </TimelineStep>
              <TimelineStep step={3} title="The /etc/hosts trick">
                <p>
                  Since <code>127.htb</code> isn&apos;t a real internet domain,
                  the tester added it to their local{" "}
                  <code className="text-accent">/etc/hosts</code> file so their
                  own browser would resolve that name to the target&apos;s IP —
                  a very common pentesting trick for testing internal/custom
                  hostnames.
                </p>
                <CodeBlock
                  label="/etc/hosts"
                  code={`# add a line like:
<IP> 127.htb`}
                />
                <p>
                  <code>/etc/hosts</code> lets you manually map a name to an IP
                  on your own machine, overriding normal DNS — just for you.
                </p>
              </TimelineStep>
              <TimelineStep step={4} title="The admin page is guarded">
                <p>
                  The admin page was blocked (&quot;only enabled for trusted
                  networks&quot;) — consistent with why nmap had shown port
                  6080 as <em>filtered</em> rather than open.
                </p>
              </TimelineStep>
              <TimelineStep step={5} title="SFTP drops you in public_html">
                <p>
                  Logged into the SFTP account found earlier → it dropped them
                  straight into their own personal web folder (
                  <code className="text-accent">public_html</code>), with write
                  access.
                </p>
              </TimelineStep>
              <TimelineStep step={6} title="Proof-of-concept — then stop" isLast>
                <p>
                  Uploaded/overwrote <code>index.html</code> with junk content,
                  reloaded the site, and confirmed the change appeared live —
                  proving full upload/write control over a file served directly
                  by Apache.
                </p>
                <Callout variant="info" title="Why they stopped there">
                  <p>
                    A file upload that Apache will directly serve is a classic
                    stepping stone toward a web shell / remote code execution —
                    but achieving that crosses into{" "}
                    <strong>exploitation</strong>, which this
                    &quot;enumeration-only&quot; session intentionally avoided,
                    both for the lesson&apos;s structure and to respect Hack
                    The Box&apos;s terms of service around live-streaming full
                    solves.
                  </p>
                </Callout>
              </TimelineStep>
            </div>
          </section>

          {/* ============ CHEAT SHEET ============ */}
          <section className="mb-16">
            <SectionHeading
              id="cheat-sheet"
              eyebrow="Reference"
              title="Tool Cheat Sheet"
              subtitle="Everything from this chapter, one row each."
            />
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-panel2 text-left">
                    <th className="px-4 py-2.5 font-semibold text-white">Tool</th>
                    <th className="px-4 py-2.5 font-semibold text-white">Purpose</th>
                    <th className="px-4 py-2.5 font-semibold text-white">Example</th>
                  </tr>
                </thead>
                <tbody>
                  {cheatSheet.map((r) => (
                    <tr key={r.tool} className="border-b border-border/60 align-top last:border-0">
                      <td className="px-4 py-2.5 font-mono text-accent whitespace-nowrap">{r.tool}</td>
                      <td className="px-4 py-2.5 text-slate-200">{r.purpose}</td>
                      <td className="px-4 py-2.5 font-mono text-xs text-muted">{r.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ============ TAKEAWAYS ============ */}
          <section className="mb-24">
            <SectionHeading
              id="takeaways"
              eyebrow="Wrap-up"
              title="Memory Tricks"
            />
            <div className="rounded-2xl border border-border bg-panel p-6 md:p-8 card-grid-bg">
              <ul className="space-y-3">
                {memoryTricks.map((t, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent/15 text-[11px] font-bold text-accent">
                      {i + 1}
                    </span>
                    <span className="text-sm text-slate-200">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Callout variant="ethics" title="One last reminder">
              <p>
                This content is for authorized, legal penetration testing
                education only. Running these tools, exploit lookups, or any
                brute-forcing against systems you do not own or have explicit
                written permission to test is illegal in most jurisdictions.
              </p>
            </Callout>
          </section>

          {/* ============ QUIZ ============ */}
          <section className="mb-24">
            <SectionHeading
              id="quiz"
              eyebrow="Test yourself"
              title="Part 6 Quiz"
              subtitle="8 questions covering host discovery, port scanning, web checks, and SMB enumeration."
            />
            <Quiz questions={quizQuestions} />
          </section>
        </main>
      </div>
    </div>
  );
}
