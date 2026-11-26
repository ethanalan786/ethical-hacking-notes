import Callout from "@/components/Callout";
import CodeBlock from "@/components/CodeBlock";
import PhaseCard from "@/components/PhaseCard";
import Quiz from "@/components/Quiz";
import SectionHeading from "@/components/SectionHeading";
import Sidebar from "@/components/Sidebar";
import TermCard from "@/components/TermCard";
import TimelineStep from "@/components/TimelineStep";
import ToolCard from "@/components/ToolCard";
import TopNav from "@/components/TopNav";
import { HeistJourneyScene, PassiveVsActiveScene } from "@/components/scenes";

const quizQuestions = [
  {
    q: "In the 5-step hacking story, which step is 'spying from afar using only public clues'?",
    options: ["Gaining access", "Reconnaissance", "Covering tracks"],
    answer: 1,
  },
  {
    q: "Which type of recon sends messages straight to the target's computers?",
    options: ["Passive", "Active", "OSINT"],
    answer: 1,
  },
  {
    q: "What does 'enumeration' mean?",
    options: [
      "Breaking into the system",
      "Counting everything — doors, users, files — and writing it down",
      "Deleting the logs",
    ],
    answer: 1,
  },
  {
    q: "How many numbered 'doors' (ports) can a computer have?",
    options: ["1,000", "10,000", "65,535"],
    answer: 2,
  },
  {
    q: "Password spraying is best described as…",
    options: [
      "Trying hundreds of passwords on one account",
      "Trying the SAME simple password once on everyone's account",
      "Guessing passwords from leaked breach lists",
    ],
    answer: 1,
  },
  {
    q: "Searching %.company.com on crt.sh reveals…",
    options: [
      "The company's email addresses",
      "Every subdomain that ever got an SSL certificate",
      "The company's employees",
    ],
    answer: 1,
  },
  {
    q: "Wappalyzer is like…",
    options: [
      "A port scanner",
      "Reading the ingredients label of a website",
      "A password cracker",
    ],
    answer: 1,
  },
  {
    q: "A DNS 'zone transfer' is…",
    options: [
      "Moving a website to a new host",
      "Asking the internet's phone book for the company's ENTIRE address list",
      "Encrypting DNS traffic",
    ],
    answer: 1,
  },
];

const phases = [
  {
    title: "1️⃣ Spy from Afar — Reconnaissance",
    tagline: "Gathering clues before you ever knock on the door.",
    story:
      "Before robbing a museum, a good guy checks the map, asks around town, and looks at photos — all without ever stepping inside.",
    accent: "#22d3ee",
    points: [
      "Two ways to spy: the quiet way (just looking at public stuff — nobody knows) and the loud way (touching the company's computers — they can see you).",
      "The quiet way uses stuff everyone can see anyway: Google, LinkedIn, old photos, satellite pictures.",
      "Goal: build the biggest possible picture of the target before sending them even one packet (one tiny message).",
    ],
    tools: ["Google", "LinkedIn", "Twitter/X", "Facebook"],
  },
  {
    title: "2️⃣ Check Every Door — Scanning & Enumeration",
    tagline: "The most important step — count everything.",
    story:
      "Checking a castle means trying every door, every window, and writing down which ones are unlocked.",
    accent: "#a78bfa",
    points: [
      "Tools like Nmap knock on every 'door' (port) of the target and write down what's open.",
      "Enumeration = making a full list of everything: doors, users, files, versions. The more you count, the more chances you find.",
      "You keep counting even after you get in — there is always more to find.",
    ],
    tools: ["Nmap", "Nessus", "Nikto", "Metasploit", "OpenVAS"],
  },
  {
    title: "3️⃣ Pick the Lock — Gaining Access",
    tagline: "Using what you found to actually get inside.",
    story:
      "You found an unlocked window in step 2 — now you climb through it.",
    accent: "#34d399",
    points: [
      "Use a weakness (a vulnerability), a mistake someone made (a misconfiguration), or a trick on a person (social engineering) to get in.",
      "This step only works because steps 1 and 2 told you where the weak spots are.",
    ],
  },
  {
    title: "4️⃣ Stay Hidden — Maintaining Access",
    tagline: "Don't get kicked out when they reboot or log you off.",
    story:
      "You snuck into the castle — now leave secret passages so even if the guards change shifts, you still have a way in.",
    accent: "#f59e0b",
    points: [
      "Set up a hidden 'back door' (persistence) so a restart doesn't end the visit.",
      "Keep more than one way in, so losing one connection doesn't mean losing the whole castle.",
      "Way more important for 'red team' work (pretending to be the real bad guys) than for a normal check-up.",
    ],
  },
  {
    title: "5️⃣ Erase Your Footprints — Covering Tracks",
    tagline: "Clean up so nobody knows you were ever there.",
    story:
      "Wipe your fingerprints off the doorknob and erase the security-camera footage.",
    accent: "#f43f5e",
    points: [
      "Delete the 'who did what' diary (logs) so the company can't trace you.",
      "Some tools clean up by themselves — they open a secret tunnel, use it, then close it and wipe the handle.",
      "For a normal check-up this matters less; for red-team play, it's essential.",
    ],
    tools: ["PsExec"],
  },
];

const physicalSocialPoints = [
  {
    heading: "🏢 Looking at the building itself",
    items: [
      "Satellite pictures show the whole building, parking lot, and fences — like looking at the castle from space with a telescope.",
      "A drone (a flying camera robot) can zoom around the walls and draw a map of doors and windows.",
      "Badge readers = doors that check your ID card. Write down where they are, which doors get left propped open, and what the fences look like.",
    ],
  },
  {
    heading: "👥 Knowing the people inside",
    items: [
      "Names, job titles, phone numbers, and who-bosses-whom — like learning the names of every guard and officer.",
      "Know the bosses and the CEO by name. Say the wrong name to the wrong person and the whole trick blows up.",
      "Fun real story: one company's help-desk website listed all ~10 help-desk workers by name — free material for pretending to be 'Joe from help desk.'",
    ],
  },
  {
    heading: "📸 Photos people post themselves",
    items: [
      "Badge photos → close enough to copy the badge.",
      "Desk photos → letterhead, calendars and logos you can use to make a fake badge or fake letter.",
      "Computer screen photos → visible software names, even chat-room names.",
      "People are the weakest link — a strong castle with careless guards still gets robbed.",
    ],
  },
];

const webHostSteps = [
  {
    heading: "1️⃣ Make sure it's really theirs",
    tools: "whois · nslookup · dnsrecon",
    body: "Before touching anything, check the 'name tag' on the mailbox (whois shows who owns a domain). Sometimes the 'company's' address is really just the internet company's router — that's off-limits.",
  },
  {
    heading: "2️⃣ Find hidden side doors",
    tools: "Google dorking · dig · Nmap · Sublist3r · Bluto · crt.sh",
    body: "A company can have secret extra entrances like dev., staging. or old. before its name. Forgotten ones are usually the weakest — nobody remembers to lock them.",
  },
  {
    heading: "3️⃣ Read the ingredients label",
    tools: "Wappalyzer · BuiltWith · WhatWeb · netcat",
    body: "Every website is built from 'ingredients' (frameworks, CMS — the software that runs it). Tools like Wappalyzer read the label for you and tell you exactly what's inside — so you can check if any ingredient has a known bad recipe.",
  },
  {
    heading: "4️⃣ Check for leaked passwords",
    tools: "Have I Been Pwned · theHarvester",
    body: "Have I Been Pwned is a website that answers one question: 'Did this email show up in a past data leak?' One hit can hand you a real password pattern for free.",
  },
];

const glossary = [
  {
    term: "Hacking (ethical)",
    pro: "Penetration testing",
    kid: "Being a detective for computers — finding weak spots so the owners can fix them before real bad guys do.",
    example: "A bank hires you to try breaking into their systems — with permission — so they can patch the holes you find.",
  },
  {
    term: "Reconnaissance / OSINT",
    pro: "Open-Source Intelligence",
    kid: "Spying from far away using only stuff anyone can see — search engines, social media, public records.",
    example: "Reading a company's public employee directory to learn who works there.",
  },
  {
    term: "Passive vs. Active",
    pro: "Reconnaissance types",
    kid: "Passive = watching from across the street. Active = knocking on the door — the target can see and hear you.",
    example: "Passive: reading Google Maps for the office layout. Active: running a port scan against their server.",
  },
  {
    term: "Enumeration",
    pro: "Enumeration",
    kid: "Counting everything — every door, every user, every file — and writing it all down.",
    example: "Nmap finding 3 open 'doors' (ports) out of 65,000 possible ones.",
  },
  {
    term: "Port / Port scan",
    pro: "Port & scanning",
    kid: "Computers have 65,000 numbered doors (ports). A port scan is knocking on them to see which ones answer.",
    example: "Port 80 = the website door, port 22 = the remote-control door.",
  },
  {
    term: "Subdomain",
    pro: "Subdomain",
    kid: "A side entrance to a website — a mini-address hiding before the main name.",
    example: "mail.google.com — 'mail' is the subdomain of google.com.",
  },
  {
    term: "Fingerprinting",
    pro: "Fingerprinting / banner grabbing",
    kid: "Figuring out what a website or server is made of, like checking the label on a backpack to see the brand.",
    example: "Wappalyzer tells you a site runs on WordPress and an old jQuery.",
  },
  {
    term: "Vulnerability",
    pro: "Vulnerability",
    kid: "A weak spot — a cracked window, an unlocked door, a recipe with a bad ingredient.",
    example: "An outdated plugin that lets strangers run code on the server.",
  },
  {
    term: "Exploit",
    pro: "Exploit",
    kid: "The actual trick that uses a weak spot — the key that fits the cracked window.",
    example: "A script that uses the old-plugin bug to sneak commands onto the server.",
  },
  {
    term: "Social engineering",
    pro: "Social engineering",
    kid: "Tricking people instead of computers — like pretending to be the pizza guy to get someone to open the door.",
    example: "Calling an employee pretending to be 'IT support' to get their password.",
  },
  {
    term: "Persistence",
    pro: "Persistence",
    kid: "Leaving a secret back door so even if they reboot or kick you out, you can always sneak back in.",
    example: "Planting a tiny program that re-opens your connection every time the server restarts.",
  },
  {
    term: "Logs",
    pro: "Logs / audit trails",
    kid: "The company's 'who did what and when' diary — and covering tracks means tearing out the pages.",
    example: "Deleting the record that your login happened at 3:12 AM.",
  },
  {
    term: "SIEM",
    pro: "Security Information & Event Management",
    kid: "A super-guarded security camera system that watches all the logs for suspicious activity.",
    example: "If a company has a tuned SIEM, loud tools get noticed — quiet ones might not.",
  },
  {
    term: "Brute force",
    pro: "Brute-force attack",
    kid: "Trying every possible key on the lock until one works — slow, loud, and it sets off alarms.",
    example: "Trying password123, then password124, then password125... thousands of times.",
  },
  {
    term: "Password spraying",
    pro: "Password spraying",
    kid: "The sneaky version — try the SAME simple password ('Summer2024!') on everyone's account once each, so nobody's alarm goes off.",
    example: "Everyone at a company gets tried with 'companyname123' — one try each, no lockouts.",
  },
  {
    term: "Breach / Credentials",
    pro: "Data breach / credentials",
    kid: "When a website's password list leaks online — a treasure map of real usernames and passwords.",
    example: "Have I Been Pwned shows an email was leaked in a 2018 breach.",
  },
  {
    term: "Bug bounty",
    pro: "Bug bounty program",
    kid: "A company saying 'please try to break us — legally — and we'll pay you for every hole you find.'",
    example: "Tesla pays researchers who find security bugs on their systems.",
  },
  {
    term: "Pentest vs. Red team vs. APT",
    pro: "Pentest / Red team / APT",
    kid: "Pentest = check the locks. Red team = pretend to be the real bad guys fully. APT = an elite spy group that stays hidden for months or years.",
    example: "A pentester checks one building; a red team tries to sneak past guards, cameras and everything.",
  },
  {
    term: "Zone transfer",
    pro: "DNS zone transfer (AXFR)",
    kid: "Asking the internet's phone book for the company's ENTIRE address list in one copy — sometimes they hand it over by accident.",
    example: "dig axfr @nameserver company.com might dump every subdomain at once.",
  },
];

const toolReference = [
  {
    name: "hunter.io",
    type: "Email pattern finder",
    description:
      "Type a company name, get its email recipe (like first.last@company.com) plus real addresses and job titles it has seen. Free tier = a few searches per month.",
    passive: true,
  },
  {
    name: "theHarvester",
    type: "OSINT collector",
    description:
      "Gathers emails, subdomains and hosts for a domain from search engines. Give it a domain, a limit, and a source like Google — better results if you add API keys.",
    passive: true,
  },
  {
    name: "Have I Been Pwned",
    type: "Leak checker",
    description:
      "Answers one question: 'Did this email show up in a known data leak?' Great for a quick check before digging deeper.",
    passive: true,
  },
  {
    name: "Bluto",
    type: "All-in-one internet detective",
    description:
      "Does DNS recon, guesses subdomains by brute force, tries a zone transfer, and pulls from Google/Bing/LinkedIn/HIBP in one go. Because it guesses and probes, it makes noise — this is the loud kind.",
    passive: false,
  },
  {
    name: "crt.sh",
    type: "Certificate log search",
    description:
      "Every time a company gets an SSL certificate (the padlock), it gets logged publicly. Search %.company.com and you see every subdomain that ever got a padlock — including secret ones like sso-dev.",
    passive: true,
  },
  {
    name: "Netcraft",
    type: "Site profiler",
    description: "Shows a site's history and tech details without ever touching the target.",
    passive: true,
  },
  {
    name: "Wappalyzer",
    type: "Browser extension — label reader",
    description:
      "A little browser add-on that reads the site's 'ingredients label': frameworks, library versions, CDN, analytics. Even spots outdated jQuery versions worth checking for known bugs.",
    passive: true,
  },
  {
    name: "BuiltWith",
    type: "Tech lookup (website)",
    description:
      "Same idea as Wappalyzer but on a website — no need to visit the target. Shows CMS, email security, CDN, payments, SSL providers all at once.",
    passive: true,
  },
  {
    name: "WhatWeb",
    type: "Active fingerprinting scanner",
    description:
      "Knocks directly on the target to read its label. This is the loud kind — only use it on systems you're allowed to touch.",
    passive: false,
  },
  {
    name: "Google dorking",
    type: "Secret Google tricks",
    description:
      "Special search commands like site:, -www and filetype:pdf that surface hidden subdomains and documents companies never meant to show Google.",
    passive: true,
  },
  {
    name: "Wayback Machine",
    type: "Time machine for websites",
    description:
      "Shows what a site looked like years ago — old versions sometimes still have holes. Also check old public bug-bounty reports for issues that might still be hiding elsewhere.",
    passive: true,
  },
  {
    name: "Satellite / map imagery",
    type: "Space-telescope recon",
    description:
      "Zoom into office locations for parking layout, nearby coffee shops (good hiding spots), gates and guards. Always check the photo's date — a 2013 picture isn't the current security setup.",
    passive: true,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-bg">
      <TopNav subtitle="Part 4 · 5 Phases & Passive Recon (OSINT)" />

      <div className="mx-auto flex max-w-7xl gap-10 px-4 py-10 md:px-8">
        <Sidebar />

        <main className="min-w-0 flex-1 max-w-3xl">
          {/* ============ OVERVIEW ============ */}
          <section id="overview" className="scroll-mt-24 mb-16">
            <p className="mb-3 inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              Super Simple Study Notes
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              The <span className="gradient-text">5 Steps of Hacking</span>{" "}
              Explained Like a Detective Story
            </h1>
            <p className="mt-4 max-w-2xl text-slate-300">
              Imagine a super-smart detective whose job is finding weak spots
              in computers — <em>before</em> the real bad guys do. This is what
              a hacker does, and there&apos;s a 5-step recipe every time. Then
              we zoom into Step 1: spying from far away using only public
              clues (called <strong>passive reconnaissance</strong> or{" "}
              <strong>OSINT</strong>).
            </p>

            <Callout variant="ethics" title="The golden rule">
              <p>
                Everything here is for{" "}
                <strong className="text-white">
                  systems you own or have written permission to test
                </strong>{" "}
                — bug bounty programs, paid security jobs, or your own toy
                lab. Breaking into things you don&apos;t own and don&apos;t
                have permission for is against the law. Be the detective who
                helps, not the thief.
              </p>
            </Callout>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["5️⃣", "Steps in the plan"],
                ["2", "Ways to spy: quiet vs. loud"],
                ["12+", "Fun tools we meet"],
                ["1", "Live detective case study"],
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

          {/* ============ 5 PHASES ============ */}
          <section className="mb-16">
            <SectionHeading
              id="five-phases"
              eyebrow="The big picture"
              title="The 5 Steps of Hacking — a Heist Story"
              subtitle="Watch the little dot travel the path — that's one full job, start to finish."
            />

            <div className="mb-6">
              <HeistJourneyScene />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {phases.map((p, i) => (
                <PhaseCard
                  key={p.title}
                  index={i + 1}
                  title={p.title}
                  tagline={p.tagline}
                  story={p.story}
                  points={p.points}
                  tools={p.tools}
                  accent={p.accent}
                />
              ))}
            </div>

            <Callout variant="story" title="Where the real course spends its time">
              <p>
                Steps <strong>2 and 3</strong> (checking doors and picking
                locks) get the most attention in a real security course.
                Steps 4 and 5 matter less for a normal check-up, and matter
                a LOT once you move into{" "}
                <strong>red team</strong> work — pretending to be the real
                bad guys.
              </p>
            </Callout>
          </section>

          {/* ============ PASSIVE RECON DEFINED ============ */}
          <section className="mb-16">
            <SectionHeading
              id="passive-recon"
              eyebrow="Step 1, zoomed in"
              title="Quiet Spying vs. Loud Spying"
              subtitle="Watch the animation — the green dots never touch the castle. The red dots knock on its door."
            />

            <div className="mb-6">
              <PassiveVsActiveScene />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-ok/30 bg-ok/[0.05] p-5">
                <h3 className="font-semibold text-ok">
                  🕵️ Passive = quiet spying
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Reading clues that are <strong>already public</strong> —
                  search engines, social profiles, old photos, public records.
                  The company never knows you were looking. Like spying on a
                  house from across the street with binoculars.
                </p>
                <p className="mt-2 text-xs text-muted">
                  Pro word: <strong>passive reconnaissance</strong> / OSINT
                </p>
              </div>
              <div className="rounded-xl border border-warn/30 bg-warn/[0.05] p-5">
                <h3 className="font-semibold text-warn">
                  🔔 Active = loud knocking
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Sending messages <strong>straight to the target&apos;s
                  computers</strong> — port scans, fingerprinting tools,
                  password guessing. They can see you and might write it in
                  their diary (logs). Really, this is Step 2 territory.
                </p>
                <p className="mt-2 text-xs text-muted">
                  Pro word: <strong>active reconnaissance / scanning</strong>
                </p>
              </div>
            </div>

            <Callout variant="kid" title="The blurry middle">
              <p>
                Some tricks sit in the grey zone — like reading a website&apos;s
                headers gently, or using a light scanner. Whether that counts
                as &quot;quiet enough&quot; depends on how hard it knocks and
                what the job&apos;s permission slip (scope) allows.
              </p>
            </Callout>
          </section>

          {/* ============ PHYSICAL & SOCIAL ============ */}
          <section className="mb-16">
            <SectionHeading
              id="physical-social"
              eyebrow="Quiet spying, flavor 1"
              title="Spying on the Real-World Stuff"
              subtitle="For jobs where you might need to walk through the front door — but these clues help with computer jobs too."
            />

            <div className="space-y-6">
              {physicalSocialPoints.map((block) => (
                <div
                  key={block.heading}
                  className="rounded-xl border border-border bg-panel p-5"
                >
                  <h3 className="font-semibold text-white">
                    {block.heading}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {block.items.map((it) => (
                      <li
                        key={it}
                        className="flex gap-2 text-sm text-slate-300"
                      >
                        <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent2" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <Callout variant="warn" title="Copying badges (RFID cloning)">
              <p>
                Sometimes physical jobs use a special device that copies the
                radio signal from an employee badge — like photocopying a
                keycard so you can open the same doors. You can buy these
                ready-made or build them from online instructions, but they
                don&apos;t work on every badge type. This is hands-on expert
                work — treat it like learning to pick a real lock.
              </p>
            </Callout>
          </section>

          {/* ============ WEB & HOST ============ */}
          <section className="mb-16">
            <SectionHeading
              id="web-host"
              eyebrow="Quiet spying, flavor 2"
              title="Spying on the Website & Computers"
              subtitle="The four sub-steps, in the order the instructor does them."
            />

            <div className="space-y-5">
              {webHostSteps.map((s, i) => (
                <TimelineStep
                  key={s.heading}
                  step={i + 1}
                  title={s.heading}
                  isLast={i === webHostSteps.length - 1}
                >
                  <p className="text-xs font-mono text-accent2">{s.tools}</p>
                  <p>{s.body}</p>
                </TimelineStep>
              ))}
            </div>
          </section>

          {/* ============ TOOL REFERENCE ============ */}
          <section className="mb-16">
            <SectionHeading
              id="tool-reference"
              eyebrow="Toolbox"
              title="The Detective Toolkit"
              subtitle="Every tool from the lesson, what it does in kid words, and whether it's the quiet or loud kind."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {toolReference.map((t) => (
                <ToolCard key={t.name} {...t} />
              ))}
            </div>
          </section>

          {/* ============ LIVE WALKTHROUGH ============ */}
          <section className="mb-16">
            <SectionHeading
              id="walkthrough"
              eyebrow="Real case study"
              title="Live Detective Work: Tesla"
              subtitle="Tesla was picked because its bug-bounty program says 'yes, you may test us!' Here's every step, in order, in simple words."
            />

            <div className="space-y-7">
              <TimelineStep step={1} title="Pick a target that said yes">
                <p>
                  Browsed Bug Crowd&apos;s list of companies that invite
                  testing, and picked Tesla — big enough to be interesting,
                  small enough to explore in one sitting.
                </p>
              </TimelineStep>

              <TimelineStep step={2} title="Learn the email recipe">
                <p>
                  Searched <code className="text-accent">tesla.com</code> on
                  hunter.io. It revealed the email recipe —{" "}
                  <code className="text-accent">first.last@tesla.com</code> —
                  plus 344 real addresses and some job titles, all downloadable
                  as a spreadsheet.
                </p>
              </TimelineStep>

              <TimelineStep step={3} title="Check old password leaks">
                <p>
                  The instructor keeps a giant collection of passwords leaked
                  in past data breaches, plus a small script that searches it
                  for any address at a given company and sorts the finds into
                  separate files.
                </p>
                <p>
                  Running it on Tesla found very few hits — meaning Tesla&apos;s
                  accounts are locked down tighter than most companies&apos;.
                </p>
              </TimelineStep>

              <TimelineStep step={4} title="Spot the password pattern">
                <p>
                  Even a few leaked entries can reveal a pattern. If the same
                  person&apos;s password shows up several times with a number
                  that keeps going up (like name1, name2, name3), that&apos;s
                  their personal formula — worth trying elsewhere.
                </p>
              </TimelineStep>

              <TimelineStep step={5} title="Read the company's own website">
                <p>
                  The public Contact page listed press emails and every store
                  location — each with a map view. Free physical-spying
                  material.
                </p>
              </TimelineStep>

              <TimelineStep step={6} title="Play tourist at headquarters">
                <p>
                  Zoomed into HQ on satellite and street-view images: parking
                  layout, a sandwich shop across the street (perfect hiding
                  spot), guard booths and fences.
                </p>
                <p>
                  Important: checked the photo&apos;s date. Old satellite
                  pictures might show security that no longer exists — treat
                  them as clues, not facts.
                </p>
              </TimelineStep>

              <TimelineStep step={7} title="Stalk one employee (legally)">
                <p>
                  Picked a name from the hunter.io list and searched it to see
                  what public social profiles appeared — to guess who&apos;s a
                  good &quot;pretend to be IT&quot; target and who isn&apos;t.
                  (Not every target needs to be the CEO.)
                </p>
              </TimelineStep>

              <TimelineStep step={8} title="Use secret Google commands">
                <CodeBlock label="search operators" code={`site:tesla.com
site:tesla.com -www
site:tesla.com filetype:pdf
site:tesla.com filetype:docx`} />
                <p>
                  <code className="text-accent">site:</code> plus{" "}
                  <code className="text-accent">-www</code> revealed hidden
                  subdomains (ir., forms., etc.). The filetype tricks surfaced
                  thousands of public PDFs and Word docs — exactly where
                  companies accidentally leave sensitive files for Google to
                  find.
                </p>
              </TimelineStep>

              <TimelineStep step={9} title="Run theHarvester">
                <CodeBlock
                  label="terminal"
                  code={`theHarvester -d tesla.com -l 500 -b google`}
                />
                <p>
                  It returned more email candidates and a batch of subdomains
                  (employee-feedback, edr, ir, shop, energy-support) — each
                  one worth a look for forgotten dev or staging entrances.
                </p>
              </TimelineStep>

              <TimelineStep step={10} title="Check an email against the leak database">
                <p>
                  Tried one freshly-found address on Have I Been Pwned — it
                  came back pwned, tied to a named 2018 breach. Proof that
                  one hit is all it takes, and that checking addresses one by
                  one is why bulk-checking tools exist.
                </p>
              </TimelineStep>

              <TimelineStep step={11} title="Run Bluto — the all-in-one detective">
                <CodeBlock label="terminal" code={`pip install bluto\n\nbluto -d tesla.com`} />
                <p>
                  Bluto walked through name servers, mail servers, tried a
                  zone transfer (the &quot;give me your whole address list&quot;
                  trick — blocked, but always worth asking), tested for DNS
                  wildcards, and pulled from Google/Bing/LinkedIn/HIBP in one
                  pass.
                </p>
                <Callout variant="warn" title="This one knocks loudly">
                  <p>
                    Bluto guesses subdomains and probes the live internet
                    plumbing — only run it on targets you're explicitly
                    allowed to test. Tesla&apos;s bug-bounty permission made
                    it fine here.
                  </p>
                </Callout>
              </TimelineStep>

              <TimelineStep step={12} title="Search the padlock logs">
                <p>
                  On crt.sh, searching{" "}
                  <code className="text-accent">%.tesla.com</code> (the
                  wildcard — &quot;anything ending in tesla.com&quot;) surfaced
                  certificates for subdomains like{" "}
                  <code className="text-accent">sso-dev</code>,{" "}
                  <code className="text-accent">my</code>, and{" "}
                  <code className="text-accent">static</code> — some dead now,
                  but proof they existed.
                </p>
              </TimelineStep>

              <TimelineStep step={13} title="Read the site's label with Wappalyzer">
                <p>
                  The browser extension reported the ingredients: a GSAP
                  animation library, jQuery 1.12.4 (old — worth checking for
                  known bugs), HTTP/2, AWS hosting, Apache server, and Google
                  Tag Manager.
                </p>
              </TimelineStep>

              <TimelineStep step={14} title="Note: WhatWeb is the loud kind">
                <p>
                  WhatWeb sends requests straight at the target to read its
                  label — the instructor flags this as stepping from quiet
                  spying into loud scanning.
                </p>
              </TimelineStep>

              <TimelineStep step={15} title="Cross-check with BuiltWith" isLast>
                <p>
                  BuiltWith revealed the stack without visiting Tesla at all:
                  Salesforce, Crazy Egg, Google Analytics, a Qualtrics widget,
                  Adobe + Drupal, payment and CDN providers, SSL providers —
                  and notably{" "}
                  <strong>Proofpoint</strong> for email security. Good to know
                  before trying any email tricks later.
                </p>
              </TimelineStep>
            </div>
          </section>

          {/* ============ PASSWORD PATTERNS ============ */}
          <section className="mb-16">
            <SectionHeading
              id="password-patterns"
              eyebrow="Using what leaks tell you"
              title="Username Guessing & Password Spraying"
              subtitle="Two sneaky tricks that work because people are predictable."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-panel p-5">
                <h3 className="font-semibold text-white">
                  ⏱️ Username guessing via timing
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Some login pages (the classic Outlook Web Access is the
                  example) answer <strong>faster</strong> when the username is
                  real and slower when it's fake — like a door that swings
                  open quicker for people on the guest list. Feed it a list of
                  likely names (from the email recipe you found) and the fast
                  answers reveal real accounts — without needing any password
                  yet.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-panel p-5">
                <h3 className="font-semibold text-white">
                  💦 Password spraying
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Once you know which usernames are real, try just a few very
                  common passwords across <em>everyone</em> — like
                  &quot;Summer2024!&quot; or the company name plus digits —
                  instead of trying a hundred passwords on one account. One
                  try per person means nobody&apos;s alarm (account lockout)
                  goes off, unlike a brute-force attack.
                </p>
              </div>
            </div>

            <Callout variant="tip" title="Patterns beat guessing">
              <p>
                When leak data shows the same person&apos;s password several
                times, watch how it changed between leaks. A name followed by
                a number that keeps rising is their personal formula — and
                people reuse formulas, slightly changed, on their work
                accounts.
              </p>
            </Callout>

            <Callout variant="ethics" title="This is still just detective work">
              <p>
                Everything in this section is about understanding exposure and
                preparing for a later, explicitly allowed testing phase. It is
                not permission to log into any account you don&apos;t own —
                even with a password you found in a leak.
              </p>
            </Callout>
          </section>

          {/* ============ HARD WORDS DICTIONARY ============ */}
          <section className="mb-16">
            <SectionHeading
              id="hard-words"
              eyebrow="Grow-up words"
              title="The Hard Words Dictionary"
              subtitle="Every scary term from this lesson, translated. Learn the kid version first — the real word will stick once you know what it means."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {glossary.map((g) => (
                <TermCard key={g.term} {...g} />
              ))}
            </div>
          </section>

          {/* ============ SCOPE NOTES ============ */}
          <section className="mb-16">
            <SectionHeading
              id="scope-notes"
              eyebrow="Job rules"
              title="Different Jobs, Different Rules"
              subtitle="The permission slip (scope) changes what you're allowed to do."
            />
            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-panel p-5">
                <h3 className="font-semibold text-white">
                  🖥️ Checking computers ≠ checking the website
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  If you&apos;re handed a list of company computers and one of
                  them happens to host the website, a{" "}
                  <strong>network check</strong> still aims for remote control
                  of that machine — not hunting for website bugs. A real
                  website job is a different, bigger permission slip.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-panel p-5">
                <h3 className="font-semibold text-white">
                  🎭 Red team ≠ normal check-up
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  A &quot;red team&quot; job that says &quot;no tricking
                  employees&quot; isn&apos;t real red teaming — real red
                  teaming pretends to be the actual bad guys, tricks included.
                  The job sheet should say clearly which one you&apos;re doing.
                </p>
              </div>
            </div>
          </section>

          {/* ============ TAKEAWAYS ============ */}
          <section className="mb-24">
            <SectionHeading
              id="takeaways"
              eyebrow="Wrap-up"
              title="What to Remember"
            />
            <div className="rounded-2xl border border-border bg-panel p-6 md:p-8 card-grid-bg">
              <ul className="space-y-3">
                {[
                  "Hacking is all about counting — the more clues you gather in Steps 1–2, the easier every later step becomes.",
                  "Quiet spying never touches the target; the moment a tool sends a message to their computers, you've gone loud.",
                  "People are the weakest link — a careless photo or a public staff list leaks more than any scanner ever will.",
                  "There's a giant toolbox for detective work; nobody knows all of it. Build your own repeatable routine instead.",
                  "Checking password leaks and spotting patterns is some of the highest-value, quietest spying there is.",
                  "Always match your tricks to your permission slip: computer job vs. website job vs. real-life job all have different rules.",
                ].map((t, i) => (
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
                Only use all of this on systems you own or are explicitly,
                legally allowed to test — like a signed job or a bug-bounty
                program. Breaking in without permission is a crime in most
                countries, no matter how curious or skilled you are.
              </p>
            </Callout>
          </section>

          {/* ============ QUIZ ============ */}
          <section className="mb-24">
            <SectionHeading
              id="quiz"
              eyebrow="Test yourself"
              title="Part 4 Quiz"
              subtitle="8 questions covering the 5 phases, quiet vs loud spying, and the detective toolkit."
            />
            <Quiz questions={quizQuestions} />
          </section>
        </main>
      </div>
    </div>
  );
}
