import TopNav from "@/components/TopNav";
import Section, { Tip } from "@/components/scan/Section";
import Radar from "@/components/scan/Radar";
import TcpUdp from "@/components/scan/TcpUdp";
import Handshake from "@/components/scan/Handshake";
import NmapBuilder from "@/components/scan/NmapBuilder";
import Staging from "@/components/scan/Staging";
import Tools from "@/components/scan/Tools";
import Quiz from "@/components/scan/Quiz";

const nav = [
  ["tcp", "TCP/UDP"],
  ["hand", "Handshake"],
  ["nmap", "Nmap"],
  ["stage", "Staging"],
  ["udp", "UDP"],
  ["tools", "Tools"],
  ["rules", "Rules"],
  ["quiz", "Quiz"],
];

export default function PartFive() {
  return (
    <div className="min-h-screen bg-bg">
      <TopNav subtitle="Part 5 · Scanning Notes" />

      <div className="bg-bg font-body text-slate-100">
        <nav className="sticky top-0 z-10 flex gap-2 overflow-x-auto border-b border-border bg-bg/90 px-4 py-3 text-slate-100 backdrop-blur">
          <a
            href="/"
            className="whitespace-nowrap rounded-full bg-sea/10 px-3 py-1 font-head text-sm hover:bg-sea hover:text-white"
          >
            ← All parts
          </a>
          {nav.map(([id, l]) => (
            <a
              key={id}
              href={`#${id}`}
              className="whitespace-nowrap rounded-full bg-sea/10 px-3 py-1 font-head text-sm hover:bg-sun hover:text-sea"
            >
              {l}
            </a>
          ))}
        </nav>

        <header className="mx-auto grid max-w-4xl items-center gap-6 px-5 py-14 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-kelp">
              Part 5 · Network Scanning
            </p>
            <h1 className="font-head text-5xl font-bold leading-tight sm:text-6xl">
              Scanning = knocking on every door 🚪
            </h1>
            <p className="mt-4 text-xl">
              Find what&apos;s open on a computer, before anyone else does.
              Notes from the lesson: Nmap, Nessus, Metasploit, Nikto, Burp
              Suite.
            </p>
            <Tip tone="coral">
              <b>Only scan what you own or have written permission to test.</b>{" "}
              Stay in scope, always.
            </Tip>
          </div>
          <Radar />
        </header>

        <Section
          id="tcp"
          emoji="📡"
          title="TCP vs UDP"
          kid="TCP is a phone call. UDP is a postcard."
        >
          <TcpUdp />
          <Tip>
            Most scanning is TCP (~95%). But <b>UDP hides things</b> like SNMP.
            Never skip it.
          </Tip>
        </Section>

        <Section
          id="hand"
          emoji="🤝"
          title="The 3-way handshake"
          kid="“Hi?” → “Hi! You there?” → “Yes!” Then you talk. Interview favourite!"
        >
          <Handshake />
          <Tip tone="sun">
            <b>Remember:</b> SYN → SYN-ACK → ACK. Open port = server answers
            with SYN-ACK. Wireshark lets you watch it live.
          </Tip>
        </Section>

        <Section
          id="nmap"
          emoji="🗺️"
          title="Nmap: the map maker"
          kid="Nmap asks every door “are you open?” and writes it on a map."
        >
          <NmapBuilder />
          <div className="grid gap-3 sm:grid-cols-2">
            <Tip>
              <b>Find live machines:</b>{" "}
              <code>nmap -sn 192.168.1.0/24</code> (a ping sweep, not always
              reliable)
            </Tip>
            <Tip>
              <b>Port states:</b> open ✅, closed ❌, filtered 🧱 (maybe
              blocked, could be a false alarm)
            </Tip>
            <Tip tone="sun">
              <b>Slow? </b>Press the up arrow or any key for progress. Add{" "}
              <code>-v</code> for verbose.
            </Tip>
            <Tip tone="sun">
              <b>Scripts live in</b>{" "}
              <code>/usr/share/nmap/scripts</code>. Example: check an old
              Windows hunch with the ms17-010 script.
            </Tip>
          </div>
        </Section>

        <Section
          id="stage"
          emoji="🏁"
          title="Staging: be lazy, be smart"
          kid="Find the open doors fast first. Then only look inside those."
        >
          <Staging />
          <Tip>
            Pro move: save with <code>-oA</code>, then write a script that
            reads open ports and runs next tools (Nikto, Dirb) automatically
            with <b>if</b> statements.
          </Tip>
        </Section>

        <Section
          id="udp"
          emoji="📮"
          title="Scanning UDP"
          kid="Postcards don't get receipts, so it's hard to know who got them."
        >
          <Tip tone="coral">
            Use <code>nmap -sU -T4 target</code> on top ports only. All 65k UDP
            ports takes <b>hours</b> and gives many false positives. Never use
            -T5.
          </Tip>
          <Tip>
            Cool find: SNMP with the <b>public</b> community string. Let Nessus
            help check UDP too.
          </Tip>
        </Section>

        <Section
          id="tools"
          emoji="🧰"
          title="The toolbox"
          kid="Each tool is a different kind of detective. Tap to open!"
        >
          <Tools />
        </Section>

        <Section
          id="rules"
          emoji="📣"
          title="Pentester rules of thumb"
          kid="Be loud, stay in the lines, and look closely."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Tip tone="sun">
              📢 <b>Be loud on purpose.</b> Pentesters want defenders to notice,
              so they can tune alerts. If scans go unseen, that&apos;s a
              finding!
            </Tip>
            <Tip tone="coral">
              🎯 <b>Stay in scope.</b> Network test ≠ web app test. Don&apos;t
              hunt XSS unless hired to.
            </Tip>
            <Tip>
              🔍 <b>Enumeration is king.</b> Next week&apos;s topic. Can&apos;t
              enumerate? Can&apos;t pentest.
            </Tip>
            <Tip tone="sun">
              ⏰ <b>Schedule smart:</b> Nessus can start at 8am with your
              “testing started” email.
            </Tip>
            <Tip>
              💰 <b>Starter kit:</b> Nessus + Burp Pro (~$2.5-3k/yr). Cobalt
              Strike isn&apos;t required. Burp Pro is not allowed in the OSCP
              exam.
            </Tip>
            <Tip tone="coral">
              ⚖️ Paying for hosting does <b>not</b> give you the right to scan
              your host provider.
            </Tip>
          </div>
        </Section>

        <Section id="quiz" emoji="🎮" title="Test yourself">
          <Quiz />
        </Section>

        <footer className="bg-sea px-5 py-8 text-center font-body text-white">
          Made for learning. Scan responsibly 💚
        </footer>
      </div>
    </div>
  );
}
