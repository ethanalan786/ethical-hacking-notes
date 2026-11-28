type Command = { cmd: string; what: string };

type Tool = {
  emoji: string;
  name: string;
  kid: string;
  what: string;
  install: Command[];
  usage: Command[];
  tips: string[];
};

const tools: Tool[] = [
  {
    emoji: "🧰",
    name: "Nessus",
    kid: "A robot inspector that checks every door for known weak locks.",
    what: "The most popular vulnerability scanner. Point it at a host or network and it checks open ports, services, and software versions against a huge database of known weaknesses — then writes a report sorted by how serious each finding is (Critical → Info). It's the tool most real pentest jobs start with.",
    install: [
      {
        cmd: "# Debian/Ubuntu — download the .deb from tenable.com/downloads/nessus\nwget https://www.tenable.com/downloads/nessus\nsudo dpkg -i Nessus-*.deb",
        what: "Installs Nessus and its scanner engine (nessusd).",
      },
      {
        cmd: "# Start it\nsudo systemctl start nessusd\n\n# Check it's running\nsudo systemctl status nessusd\n\n# Make it start on boot\nsudo systemctl enable nessusd\n\n# Stop it when done\nsudo systemctl stop nessusd",
        what: "nessusd is the background service that does the scanning — the web interface talks to it.",
      },
      {
        cmd: "# Open the web interface\nhttps://localhost:8834",
        what: "First visit asks you to create an account and enter an activation code. Grab a free Essentials code from your Tenable account (covers up to 16 IPs).",
      },
    ],
    usage: [
      {
        cmd: "# In the web UI:\n# Policies → New Policy → Basic Network Scan\n#   Discovery: enable 'all ports' so nothing hides\n#   Assessment: enable all plugins for a thorough check\n# Scans → New Scan → pick your policy → add target IPs → Launch",
        what: "A policy is a saved recipe for HOW to scan; a scan is one run against one target list.",
      },
      {
        cmd: "# Plugin feed updates automatically on start.\n# To check: top menu → Plugins",
        what: "Nessus is only as smart as its vulnerability database — always keep plugins current.",
      },
      {
        cmd: "# Scheduling & reporting:\n# Scan → Schedule it (e.g. 8am 'testing started' email)\n# After it finishes: Export → PDF / CSV / HTML report",
        what: "Reports sort findings by severity — start at Critical, then work down. Info-level items (missing headers etc.) usually get grouped into one report note.",
      },
    ],
    tips: [
      "Free Essentials edition covers small labs (16 assets) — plenty for practice.",
      "First scans are slow — that's normal, it's checking every port and plugin.",
      "Scan only what you're allowed to. Nessus against systems you don't own is a fast way to get blocked or worse.",
    ],
  },
  {
    emoji: "💥",
    name: "Metasploit",
    kid: "A giant toolbox with a tool for almost everything.",
    what: "An exploitation framework — thousands of ready-made modules for scanning, attacking, and post-exploitation. You describe what you want ('scan this port', 'try this exploit') and it picks the right module. Everything happens inside one console called msfconsole.",
    install: [
      {
        cmd: "# Kali has it preinstalled. Otherwise:\ncurl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb > msfinstall\nchmod 755 msfinstall\n./msfinstall\n\n# Or the package version:\nsudo apt install metasploit-framework",
        what: "The omnibus installer gives you the newest version and auto-updates.",
      },
      {
        cmd: "# Start the console\nmsfconsole\n\n# First launch sets up the database (postgres) automatically.\n# If it complains, run: sudo systemctl start postgresql",
        what: "msfconsole is where everything happens. It takes ~10 seconds to boot.",
      },
      {
        cmd: "# Keep it updated\nmsfupdate\n\n# Version check inside the console:\nmsf6 > version",
        what: "New exploits land constantly — update before a real engagement.",
      },
    ],
    usage: [
      {
        cmd: "msf6 > search portscan\nmsf6 > use auxiliary/scanner/portscan/syn\nmsf6 > info\nmsf6 > show options",
        what: "The loop is always: search → use → info/options → set → run. `info` tells you what the module does; `show options` shows what you must fill in.",
      },
      {
        cmd: "msf6 auxiliary(scanner/portscan/syn) > set RHOSTS 192.168.1.10\nmsf6 ... > set PORTS 1-65535\nmsf6 ... > run",
        what: "RHOST = one target, RHOSTS = many. This SYN scan is the 'loud but fast' port scanner.",
      },
      {
        cmd: "msf6 > search vsftpd\nmsf6 > use exploit/unix/ftp/vsftpd_234_backdoor\nmsf6 exploit(...) > show options\nmsf6 exploit(...) > set RHOST 192.168.1.10\nmsf6 exploit(...) > exploit",
        what: "Exploit modules run the actual attack. Only use these on systems you own or are paid to test — this is the 'breaking in' step.",
      },
      {
        cmd: "msf6 > sessions\nmsf6 > sessions -i 1",
        what: "When an exploit works you get a 'session' — a shell on the target. `sessions` lists them, `-i` interacts with one.",
      },
    ],
    tips: [
      "Module types: auxiliary = scanning/info gathering, exploit = attacks, post = what you do after you're in.",
      "Tab-completion works everywhere — type `use aux<TAB>` and let it finish.",
      "For payloads (the 'what runs on the target' part) look at msfvenom — but that's a lesson for later.",
    ],
  },
  {
    emoji: "🕸️",
    name: "Nikto",
    kid: "Checks a website like a nosy neighbour checks for unlocked windows.",
    what: "A web server scanner. It probes the target for ~6,700 things: outdated server software, dangerous files left behind, missing security headers, default pages, and known server misconfigurations. Fast to run, great first look at a website before deeper testing.",
    install: [
      {
        cmd: "# Kali: preinstalled. Debian/Ubuntu:\nsudo apt install nikto",
        what: "Single package, no service to start — it's a command-line tool.",
      },
      {
        cmd: "# Quick health check — scan a test site you're allowed to touch\nnikto -h https://your-test-site.com",
        what: "That's it. Nikto starts probing immediately and prints findings as it goes.",
      },
    ],
    usage: [
      {
        cmd: "nikto -h example.com\nnikto -h 192.168.1.10 -p 8080\nnikto -h example.com -ssl",
        what: "-h = host. -p = port (default tries 80/443). -ssl forces HTTPS when the port doesn't make it obvious.",
      },
      {
        cmd: "# Tame the noise / speed it up\nnikto -h example.com -maxtime 600\nnikto -h example.com -Tuning 123456789\nnikto -h example.com -nointeractive",
        what: "-maxtime caps runtime in seconds. -Tuning picks which test groups to run (1=file checks, 2=misconfig, 4=server info...).",
      },
      {
        cmd: "# Save a report\nnikto -h example.com -output report.txt -Format txt\nnikto -h example.com -output report.html -Format htm\nnikto -h example.com -output report.xml -Format xml",
        what: "Always save output on a real job — you'll need it for the report. Formats: txt, htm, csv, xml.",
      },
      {
        cmd: "# Authenticated scan (logged-in testing)\nnikto -h example.com -id username:password",
        what: "-id passes basic-auth credentials so Nikto can see pages behind the login wall.",
      },
    ],
    tips: [
      "Lots of Nikto output is Info/Low — missing headers like X-Frame-Options or HSTS are common and usually get grouped into ONE report item, not five.",
      "It's loud: Nikto hits hundreds of paths. Only run it on in-scope targets.",
      "Good pairing: let Nessus find the weak software, let Nikto confirm what's exposed on the web side.",
    ],
  },
  {
    emoji: "🦟",
    name: "Burp Suite",
    kid: "A magnifying glass that sits between your browser and a website.",
    what: "An intercepting proxy for web applications. Your browser talks to Burp first, Burp forwards to the site — so you can see, pause, and modify every single request and response. The free Community edition covers manual testing; Professional (~$400/yr) adds the automated scanner, which is the industry standard for web app pentests.",
    install: [
      {
        cmd: "# Download from portswigger.net/burp/communitydownload\n# (Linux .sh / Windows .exe / macOS .dmg)\n# Kali: preinstalled\n\n# Launch it\nburpsuite",
        what: "Community edition is free forever. Professional is a paid license with the scanner.",
      },
      {
        cmd: "# 1. Proxy → Proxy settings → confirm it listens on 127.0.0.1:8080\n# 2. In Burp: Proxy → Intercept → turn Intercept ON\n# 3. Browser proxy settings → HTTP/HTTPS proxy = 127.0.0.1, port 8080\n#    (or use the FoxyProxy browser extension to toggle it)",
        what: "Now every request your browser makes flows through Burp where you can read or edit it.",
      },
      {
        cmd: "# For HTTPS sites Burp must decrypt traffic:\n# Visit http://burp/cert while proxied → download the CA cert\n# Import it into your browser/OS trust store as a trusted authority",
        what: "Without the cert, HTTPS pages will show certificate errors.",
      },
    ],
    usage: [
      {
        cmd: "# Proxy tab:\n#   Intercept  → on/off switch; Forward to send, Drop to kill a request\n#   HTTP history → every request/response Burp has seen\n# Target tab:\n#   Right-click a host → 'Add to scope' → now tools ignore everything else",
        what: "Scope is your fence — keep it tight so scans and results only cover the agreed target.",
      },
      {
        cmd: "# Manual testing workflow:\n#   Repeater    → send one request, tweak it, send again (testing one thing at a time)\n#   Intruder    → automate variations (the brute-force / fuzzing tool)\n#   Decoder     → URL/HTML/Base64 encode & decode",
        what: "Repeater for precision, Intruder for volume.",
      },
      {
        cmd: "# Automated scan (Professional):\n#   Dashboard → New scan → set target + scope\n#   Crawl first (maps the app), then Audit (tests it)\n#   Or right-click a request → Scan",
        what: "Crawl maps every page/form; Audit then attacks what it found. Keep thread count low or you can crash a small site.",
      },
      {
        cmd: "# Reporting:\n#   Right-click issues in Issue activity → 'Report selected issues'\n#   Exports a clean HTML/PDF pentest report",
        what: "Burp's report generator is one of the main reasons pros pay for it.",
      },
    ],
    tips: [
      "Always crawl before you scan — an audit on an unmapped app misses half the site.",
      "Keep proxy threads modest on production-ish targets; aggressive scanning can DoS a small app.",
      "Community edition is fine for learning manual testing; you'll know you need Pro when you want the scanner.",
    ],
  },
];

function Cmd({ cmd, what }: Command) {
  return (
    <div className="mt-3">
      <pre className="overflow-x-auto rounded-xl bg-[#101010] p-3 font-mono text-[12px] leading-relaxed text-sun">
        {cmd}
      </pre>
      <p className="mt-1.5 text-sm text-slate-300">{what}</p>
    </div>
  );
}

export default function Tools() {
  return (
    <div className="grid gap-4">
      {tools.map((t) => (
        <details
          key={t.name}
          className="group rounded-3xl bg-panel p-5 shadow-lg ring-1 ring-border open:ring-kelp"
        >
          <summary className="flex cursor-pointer list-none items-center gap-3">
            <span className="text-4xl transition group-open:rotate-12">
              {t.emoji}
            </span>
            <span>
              <b className="font-head text-2xl">{t.name}</b>
              <br />
              <span className="text-slate-300">{t.kid}</span>
            </span>
          </summary>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {t.what}
          </p>

          <h4 className="mt-5 font-head text-lg text-kelp">⚙️ Install &amp; start</h4>
          {t.install.map((c) => (
            <Cmd key={c.cmd} {...c} />
          ))}

          <h4 className="mt-5 font-head text-lg text-kelp">🧭 Basic usage</h4>
          {t.usage.map((c) => (
            <Cmd key={c.cmd} {...c} />
          ))}

          <h4 className="mt-5 font-head text-lg text-kelp">💡 Good to know</h4>
          <ul className="mt-2 space-y-1.5">
            {t.tips.map((tip) => (
              <li key={tip} className="flex gap-2 text-sm text-slate-300">
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-sun" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
