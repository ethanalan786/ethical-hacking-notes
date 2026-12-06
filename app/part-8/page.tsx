import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";
import Quiz from "@/components/Quiz";
import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";
import VideoSection from "@/components/VideoSection";

const sidebarLinks = [
  { id: "overview", label: "Week 8 Overview" },
  { id: "housekeeping", label: "Housekeeping" },
  { id: "isos", label: "Download ISOs" },
  { id: "server-setup", label: "Server 2016 Install" },
  { id: "win10-setup", label: "Windows 10 Install" },
  { id: "ad-install", label: "Install Active Directory" },
  { id: "create-user", label: "Create Domain User" },
  { id: "join-domain", label: "Join Windows 10 to Domain" },
  { id: "smb-share", label: "Create SMB Share" },
  { id: "llmnr", label: "LLMNR/NBTNS Poisoning" },
  { id: "responder", label: "Responder Setup" },
  { id: "capture-hash", label: "Capture & Crack Hash" },
  { id: "defenses", label: "Defenses" },
  { id: "ama", label: "AMA Highlights" },
  { id: "quiz", label: "Quiz" },
];

const quizQuestions = [
  {
    q: "LLMNR and NBTNS are used when…",
    options: [
      "DNS works perfectly",
      "DNS fails to resolve a hostname",
      "The machine is offline",
    ],
    answer: 1,
  },
  {
    q: "When LLMR/NBTNS triggers, the victim sends…",
    options: [
      "Only a username",
      "A cleartext password",
      "A username and NTLMv2 hash",
    ],
    answer: 2,
  },
  {
    q: "To install Active Directory on Server 2016, you add which role?",
    options: [
      "DNS Server",
      "DHCP Server",
      "Active Directory Domain Services",
    ],
    answer: 2,
  },
  {
    q: "When promoting a server to a domain controller, you choose…",
    options: [
      "Add a domain controller to an existing domain",
      "Create a new forest",
      "Join an existing forest",
    ],
    answer: 1,
  },
  {
    q: "VMware installation quirk — what should you remove?",
    options: [
      "The virtual hard disk",
      "The autoinstall floppy device",
      "The network adapter",
    ],
    answer: 1,
  },
  {
    q: "Responder is run with which command?",
    options: [
      "python responder.py -I eth0 -rdw",
      "python responder.py --listen",
      "python responder.py -a -b -c",
    ],
    answer: 0,
  },
  {
    q: "Hashcat mode for NTLMv2 hashes is…",
    options: ["1000", "5600", "1800"],
    answer: 1,
  },
  {
    q: "Best times to run Responder on a pentest…",
    options: [
      "Only at midnight",
      "When people arrive in the morning and return from lunch",
      "Never, it's too noisy",
    ],
    answer: 1,
  },
  {
    q: "To prevent LLMR poisoning, you can…",
    options: [
      "Disable LLMR and NBTNS via GPO",
      "Only use shorter passwords",
      "Disable DHCP",
    ],
    answer: 0,
  },
  {
    q: "Attack 2 (NTLM relay) lets you…",
    options: [
      "Crack the hash offline",
      "Use the hash to authenticate to SMB without knowing the password",
      "Delete all domain users",
    ],
    answer: 1,
  },
];

const bullets =
  "list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-300";

export default function PartEight() {
  return (
    <div className="min-h-screen bg-bg">
      <TopNav subtitle="Part 8 · Active Directory Lab" />

      <div className="mx-auto flex max-w-7xl gap-10 px-4 py-10 md:px-8">
        <Sidebar links={sidebarLinks} />

        <main className="min-w-0 flex-1 max-w-3xl">
          {/* ============ OVERVIEW ============ */}
          <section id="overview" className="scroll-mt-24 mb-10">
            <p className="mb-3 inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              Part 8 · Study Notes
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Active Directory <span className="gradient-text">Lab Setup</span> &amp;
              LLMNR Poisoning
            </h1>
            <p className="mt-4 max-w-2xl text-slate-300">
              Week 8 builds the internal lab: Windows Server 2016 DC, Windows 10
              client, and Kali attacker. We set up Active Directory, create
              users, share folders, and then capture NTLMv2 hashes via LLMR/NBTNS
              poisoning with Responder.
            </p>
            <Callout variant="ethics" title="Lab environment only">
              This is your own three-VM lab. Never run Responder on a network
              you don&apos;t own or have explicit permission to test.
            </Callout>
          </section>

          {/* ============ HOUSEKEEPING ============ */}
          <VideoSection id="housekeeping" title="Housekeeping">
            <ul className={bullets}>
              <li>Tomorrow (8pm ET): Joe returns for <strong>exploit development part 2</strong> — more assembly, system calls, Hello World in ASM, egg hunting.</li>
              <li>Catch up on exploit dev via YouTube before tomorrow.</li>
              <li><strong>No stream Wednesday, May 29th</strong> — instructor out of town.</li>
              <li>Course wrap goal: end of May; might do double stream Mon/Tue that week.</li>
              <li>June: new content (TBD).</li>
            </ul>
          </VideoSection>

          {/* ============ ISOS ============ */}
          <VideoSection id="isos" title="Download ISOs">
            <ul className={bullets}>
              <li><strong>Windows Server 2016</strong> evaluation (180 days) — Microsoft Evaluation Center → select ISO → continue → fill info (can be fake) → download.</li>
              <li><strong>Windows 10 Enterprise</strong> — same process (Enterprise or Pro can join domains; Home cannot).</li>
              <li>You&apos;ll run 3 VMs at once: if you don&apos;t have RAM/CPU, watch and learn.</li>
            </ul>
          </VideoSection>

          {/* ============ SERVER SETUP ============ */}
          <VideoSection id="server-setup" title="Server 2016 Install">
            <ul className={bullets}>
              <li>VMware (Workstation/Player): create new VM → typical configuration.</li>
              <li>Select Server 2016 ISO → next.</li>
              <li><strong>Product key:</strong> leave blank (eval ISO).</li>
              <li>Edition: <strong>Windows Server 2016 Standard Core</strong>.</li>
              <li>Name: optional (you&apos;ll rename later).</li>
              <li>Location: choose where to store VM files (SSD if possible).</li>
              <li>Disk: <strong>60 GB</strong>, split into multiple files (takes only what you use, allows expansion).</li>
              <li><strong>Uncheck</strong> &quot;Power on this virtual machine&quot; → finish.</li>
              <li><strong>Quirk:</strong> edit VM settings → remove the <strong>autoinstall floppy</strong> device (causes install issues with no license).</li>
              <li>Power on → quickly hit a key to boot from ISO (else PXE boots).</li>
              <li>Install now → select <strong>Standard evaluation (Desktop Experience)</strong> (gives you a GUI).</li>
              <li>Custom install → drive → New → let it auto-partition → next.</li>
            </ul>
          </VideoSection>

          {/* ============ WIN10 SETUP ============ */}
          <VideoSection id="win10-setup" title="Windows 10 Install">
            <ul className={bullets}>
              <li>Create second VM → typical → select Windows 10 Enterprise ISO.</li>
              <li>Same steps: no product key, 60 GB disk split, <strong>don&apos;t power on after creation</strong>.</li>
              <li>Edit settings → remove <strong>autoinstall floppy</strong> → power on → hit key to boot from ISO.</li>
              <li>Install now → custom → New → auto-partition → next.</li>
              <li>Out-of-box setup: local account name (e.g. &quot;Frank&quot;), password (e.g. <code>Password1!</code>), security questions, <strong>decline Cortana</strong>, <strong>decline activity history/telemetry</strong>.</li>
              <li><strong>Tip:</strong> Server 2016 installs faster than Windows 10.</li>
            </ul>
          </VideoSection>

          {/* ============ AD INSTALL ============ */}
          <VideoSection id="ad-install" title="Install Active Directory">
            <ul className={bullets}>
              <li>On Server 2016, <strong>Server Manager</strong> → Add Roles and Features → next.</li>
              <li>Role-based or feature-based installation → next.</li>
              <li>Select server from pool: select <strong>Hydra</strong> (or whatever you named it).</li>
              <li>Check <strong>Active Directory Domain Services</strong> → Add Features → next.</li>
              <li>Next through prerequisites (.NET, Group Policy Management) → Install.</li>
              <li>Post-deployment notice: <strong>Promote this server to a domain controller</strong> → click.</li>
              <li>Choose <strong>Add a new forest</strong> (no existing domain yet).</li>
              <li>Root domain name: <code className="text-accent">marvel.local</code> (theme = Marvel Universe).</li>
              <li>Forest functional level: Windows Server 2016.</li>
              <li><strong>DSRM password</strong> (Directory Services Restore Mode) — set to something memorable (e.g. <code>Password1!</code>).</li>
              <li>Leave DNS delegation blank → next.</li>
              <li>NetBIOS name auto-populates (MARVEL) → next.</li>
              <li>Paths (SYSVOL, NTDS) default → next → review → Install.</li>
              <li>Server reboots and is now a domain controller.</li>
            </ul>
          </VideoSection>

          {/* ============ CREATE USER ============ */}
          <VideoSection id="create-user" title="Create Domain User">
            <ul className={bullets}>
              <li>Log in as <code>MARVEL\Administrator</code>.</li>
              <li>Open <strong>Server Manager</strong> → Tools → <strong>Active Directory Users and Computers</strong>.</li>
              <li>Expand forest → Marvel.local → Users.</li>
              <li>Right-click Users → New → User.</li>
              <li><strong>First name:</strong> Frank, <strong>Last name:</strong> Castle → <strong>User logon name:</strong> F Castle → next.</li>
              <li>Password: <code>Password1!</code> (simple for lab).</li>
              <li>Check <strong>Password never expires</strong> (we&apos;re lazy admins) → next → finish.</li>
              <li>User created: <strong>F Castle</strong>.</li>
            </ul>
          </VideoSection>

          {/* ============ JOIN DOMAIN ============ */}
          <VideoSection id="join-domain" title="Join Windows 10 to Domain">
            <ul className={bullets}>
              <li>On Windows 10, install <strong>VMware Tools</strong> → reboot → full screen.</li>
              <li>Rename PC: right-click Windows icon → System → Rename this PC → <strong>Punisher</strong> → reboot.</li>
              <li>Open Settings → Network & Internet → Access work or school → Connect → <strong>Join this device to a local Active Directory domain</strong>.</li>
              <li>Domain: <code className="text-accent">marvel.local</code> → won&apos;t find it yet (DNS issue).</li>
              <li>On Server 2016, run <code>ipconfig</code> → note IP (e.g. 192.168.202.133).</li>
              <li>On Windows 10, open Network & Internet Settings → Change adapter options → right-click Ethernet → Properties → IPv4 → Preferred DNS → set to server IP (e.g. 192.168.202.133) → add <code>8.8.8.8</code> as alternate → OK.</li>
              <li>Try join again: <code>marvel.local</code> → popup → user: <code>F Castle</code>, password: <code>Password1!</code> → next → reboot.</li>
              <li>After reboot, log in as <code>MARVEL\F Castle</code> → lab complete.</li>
            </ul>
          </VideoSection>

          {/* ============ SMB SHARE ============ */}
          <VideoSection id="smb-share" title="Create SMB Share">
            <ul className={bullets}>
              <li>On Server 2016, Server Manager → File and Storage Services → Shares.</li>
              <li>Under Shares, New Share → SMB Share Quick.</li>
              <li>Custom path → browse to C:\ → <strong>New folder</strong> → name it <code>hackme</code> → Select Folder → next.</li>
              <li>Share name: <code>hackme</code> → path will be <code>\\HYDRA\hackme</code>.</li>
              <li>Check <strong>Enable access-based enumeration</strong> (shows only files user can access) → next.</li>
              <li>Permissions: Customize → Administrators and Marvel users have Read & execute → OK → next → Create.</li>
              <li>On Windows 10 (logged in as F Castle), open This PC → Map network drive → Drive Z → Folder: <code>\\hydra\hackme</code> → Finish → sign in → done.</li>
            </ul>
          </VideoSection>

          {/* ============ LLMNR ============ */}
          <VideoSection id="llmnr" title="LLMNR/NBTNS Poisoning Explained">
            <ul className={bullets}>
              <li><strong>LLMNR</strong> = Link-Local Multicast Name Resolution. <strong>NBTNS</strong> = NetBIOS Name Service (older).</li>
              <li>Both are <strong>fallback name resolution</strong> when DNS fails.</li>
              <li>When a victim can&apos;t resolve a hostname (e.g. mistyped share name), it broadcasts: &quot;Does anyone know how to connect to hackm?&quot;</li>
              <li>An attacker (sitting MITM) replies: &quot;I do — send me your hash and I&apos;ll connect you.&quot;</li>
              <li>The victim sends its <strong>username and NTLMv2 hash</strong> (sometimes NTLMv1).</li>
              <li><strong>Attack 1:</strong> capture hash → crack offline with hashcat/John → use password to move laterally.</li>
              <li><strong>Attack 2:</strong> <strong>NTLM relay</strong> — use the hash to authenticate to SMB without knowing the password (next week).</li>
              <li>Tool: <strong>Responder</strong> (installed in week 1 when Impacket was swapped).</li>
            </ul>
          </VideoSection>

          {/* ============ RESPONDER ============ */}
          <VideoSection id="responder" title="Responder Setup">
            <ul className={bullets}>
              <li>Scenario: you&apos;re on the internal network (via VPN or physical drop) with zero privilege.</li>
              <li><strong>Strategy:</strong> before running scans (nmap, Nessus), start Responder first — scans generate traffic, traffic = opportunities to catch hashes.</li>
              <li>Best times: <strong>morning login</strong> and <strong>post-lunch return</strong>.</li>
              <li>On Kali: <code>locate responder.py</code> → should be in <code>/usr/share/responder/</code>.</li>
              <li>Run Responder:</li>
            </ul>
            <CodeBlock
              label="Kali"
              code={`cd /usr/share/responder\npython responder.py -I eth0 -rdw`}
            />
            <ul className={`${bullets} mt-4`}>
              <li><code>-I eth0</code> = interface, <code>-r</code> = analyze mode, <code>-d</code> = disable NBTNS (default on), <code>-w</code> = start WPAD rogue proxy.</li>
              <li>Responder listens on: LLMR, NBTNS, DNS, HTTP, HTTPS, WPAD, IMAP, POP3 — SMB included.</li>
              <li>You&apos;ll see events scroll by; occasionally you&apos;ll get a hash.</li>
            </ul>
          </VideoSection>

          {/* ============ CAPTURE HASH ============ */}
          <VideoSection id="capture-hash" title="Capture & Crack Hash">
            <ul className={bullets}>
              <li>In a real network, users will trigger broadcasts eventually (mistyped share names, misconfigured devices).</li>
              <li>To trigger manually: on Windows 10, type attacker&apos;s IP into the address bar (e.g. <code>\\192.168.202.128</code>) → enter.</li>
              <li>Windows tries to connect → can&apos;t → broadcasts → Responder captures hash.</li>
              <li>Responder shows: <code>[NTLMv2]</code> with username, domain, and hash.</li>
              <li>Copy the hash to a file (e.g. <code>hash.txt</code>).</li>
              <li><strong>Cracking with hashcat:</strong></li>
            </ul>
            <CodeBlock
              label="Kali"
              code={`# Mode 5600 = NTLMv2\nhashcat -m 5600 hash.txt /usr/share/wordlists/rockyou.txt`}
            />
            <ul className={`${bullets} mt-4`}>
              <li>If you&apos;re on a VM without GPU support, add <code>--force</code> — slow. Better to use a GPU host.</li>
              <li>Instructor used Windows + GPU for speed; John the Ripper also works on NTLMv2.</li>
              <li>Result: cracked <code>Password1!</code> for F Castle.</li>
              <li><strong>Real-world tip:</strong> if you find misconfigured devices (printers, VPNs) that let you store an SMB share and have a &quot;test&quot; button, point it to your IP → credentials fly to you. Often domain accounts with higher privileges.</li>
            </ul>
          </VideoSection>

          {/* ============ DEFENSES ============ */}
          <VideoSection id="defenses" title="Defenses">
            <ul className={bullets}>
              <li><strong>Disable LLMR/NBTNS</strong> via Group Policy (disable NetBIOS over TCP/IP, disable DNS client).</li>
              <li><strong>Network Access Control (NAC)</strong> — if rogue devices can&apos;t get on the network, the attack can&apos;t run (bypasses exist).</li>
              <li><strong>Strong passwords:</strong> {">"}12 characters, no common words/phrases. Longer is better — 40-char passphrase won&apos;t crack.</li>
              <li>Even &quot;creative&quot; passwords like Bible verses fall to common word lists.</li>
            </ul>
          </VideoSection>

          {/* ============ AMA ============ */}
          <VideoSection id="ama" title="AMA Highlights">
            <ul className={bullets}>
              <li><strong>Why Server 2016 instead of 2019?</strong> 2016 is more common in environments; better to teach on what you&apos;ll actually see. 2012 is still out there too.</li>
              <li><strong>Defcon:</strong> been once, didn&apos;t enjoy it much; will attend if accepted as speaker at BSides Las Vegas.</li>
              <li><strong>News sources:</strong> Twitter, community Discords, Ars Technica.</li>
              <li><strong>Security analyst interview tips:</strong> links available — ask again later.</li>
              <li><strong>Cert path:</strong> EWPT → eCPPT → OSCP is solid solo path.</li>
              <li><strong>Cracking hardware:</strong> GPU (even mid-range) blows through rockyou.txt in seconds; VM without GPU takes hours. AWS GPU instances available for on-demand cracking.</li>
              <li><strong>Wordlist:</strong> instructor uses <code>real_unique_uniq.txt</code> (15 GB); custom rule sets work even better.</li>
            </ul>
          </VideoSection>

          {/* ============ QUIZ ============ */}
          <section id="quiz" className="scroll-mt-24">
            <h2 className="mb-6 text-2xl font-bold text-white">
              Week 8 <span className="gradient-text">Quiz</span>
            </h2>
            <Quiz questions={quizQuestions} />
          </section>
        </main>
      </div>
    </div>
  );
}
