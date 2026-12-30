import Link from "next/link";
import TopNav from "@/components/TopNav";

const parts = [
  {
    href: "/part-4",
    number: "Part 4",
    title: "The 5 Phases of Hacking & Passive Recon",
    description:
      "The five-step heist story of hacking, a deep dive into quiet spying (OSINT), the detective toolkit, a live Tesla walkthrough, and the hard-words dictionary.",
    status: "Available",
  },
  {
    href: "/part-5",
    number: "Part 5",
    title: "Scanning: Nmap, Nessus, Metasploit & More",
    description:
      "Knocking on every door — TCP vs UDP, the 3-way handshake, building Nmap commands, staging scans, the pentester toolbox, rules of thumb, and a quiz.",
    status: "Available",
  },
  {
    href: "/part-6",
    number: "Part 6",
    title: "Enumeration & Pentest Walkthrough",
    description:
      "The full pentest order — discovering hosts with netdiscover, scanning with nmap and Nessus, web checks with curl/nikto/dirbuster, SSL grading, exploit lookups, SMB enumeration, and the Kioptrix + Hack The Box walkthroughs.",
    status: "Available",
  },
  {
    href: "/part-7",
    number: "Part 7",
    title: "Shells, Payloads & Exploitation",
    description:
      "Reverse vs bind shells, staged vs non-staged payloads, live Metasploit exploits (openfuck, Samba trans2open), a full HTB Lame walkthrough, and credential stuffing + password spraying when nothing else works.",
    status: "Available",
  },
  {
    href: "/part-8",
    number: "Part 8",
    title: "Active Directory Lab & LLMNR Poisoning",
    description:
      "Build a three-VM AD lab (Server 2016 DC, Windows 10 client, Kali attacker), set up domain users and SMB shares, and capture NTLMv2 hashes via LLMR/NBTNS poisoning with Responder.",
    status: "Available",
  },
  {
    href: "/part-9",
    number: "Part 9",
    title: "AD Exploitation & NTLM Relay",
    description:
      "Leverage cracked credentials to gain domain admin via PSExec, CrackMapExec, token impersonation, process migration, pass-the-hash, and NTLM relay attacks.",
    status: "Available",
  },
  {
    href: "/part-10",
    number: "Part 10",
    title: "AD Exploitation Part 3",
    description:
      "Exploit MS17-010 (EternalBlue), perform Kerberoasting to crack service tickets, and extract GPP/C passwords from Group Policy Preferences on HackTheBox machines Blue and Active.",
    status: "Available",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-bg">
      <TopNav subtitle="Study Notes" />

      <main className="mx-auto max-w-4xl px-4 py-16 md:px-8">
        <p className="mb-3 inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
          Super Simple Study Notes
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
          Ethical Hacking <span className="gradient-text">Notes</span>
        </h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Pick a part below to open its notes. Everything here is for{" "}
          <strong className="text-white">
            systems you own or have written permission to test
          </strong>{" "}
          — bug bounty programs, paid security jobs, or your own toy lab.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {parts.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group rounded-2xl border border-border bg-panel p-6 transition-colors hover:border-accent/50 hover:bg-panel/80"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {p.number}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                    p.status === "Available"
                      ? "border border-ok/30 bg-ok/10 text-ok"
                      : "border border-border bg-bg text-muted"
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-white transition-colors group-hover:text-accent">
                {p.title}
              </h2>
              <p className="mt-2 text-sm text-slate-300">{p.description}</p>
              <p className="mt-4 text-sm font-medium text-accent">
                {p.status === "Available" ? "Open notes →" : "Stay tuned →"}
              </p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
