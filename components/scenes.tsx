/**
 * Animated SVG scenes. They use SMIL animations (<animateMotion>, <animate>)
 * so they run with zero JavaScript.
 */

function PingPongDot({
  path,
  dur,
  color,
  r = 4,
  delay = 0,
}: {
  path: string;
  dur: string;
  color: string;
  r?: number;
  delay?: number;
}) {
  return (
    <circle r={r} fill={color} opacity="0.9">
      <animateMotion
        dur={dur}
        begin={`${delay}s`}
        repeatCount="indefinite"
        keyPoints="0;1;0"
        keyTimes="0;0.5;1"
        calcMode="linear"
        path={path}
      />
    </circle>
  );
}

function OneWayDot({
  path,
  dur,
  color,
  r = 4,
  delay = 0,
}: {
  path: string;
  dur: string;
  color: string;
  r?: number;
  delay?: number;
}) {
  return (
    <circle r={r} fill={color} opacity="0.9">
      <animateMotion
        dur={dur}
        begin={`${delay}s`}
        repeatCount="indefinite"
        path={path}
      />
    </circle>
  );
}

/** Castle = the company's computers. Hacker = the tester. */
function Castle({ x, y }: { x: number; y: number }) {
  // x,y = bottom-center of castle
  return (
    <g>
      {/* body */}
      <rect x={x - 48} y={y - 95} width={96} height={95} rx={4} fill="#2a2a2a" stroke="#4a4a4a" strokeWidth="2" />
      {/* battlements */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x - 48 + i * 24} y={y - 110} width={14} height={15} fill="#2a2a2a" stroke="#4a4a4a" strokeWidth="2" />
      ))}
      {/* door */}
      <rect x={x - 12} y={y - 42} width={24} height={42} rx={10} fill="#141414" stroke="#4a4a4a" strokeWidth="2" />
      {/* windows */}
      <rect x={x - 34} y={y - 78} width={12} height={14} rx={2} fill="#60a5fa" opacity="0.5" />
      <rect x={x + 22} y={y - 78} width={12} height={14} rx={2} fill="#60a5fa" opacity="0.5" />
      <text x={x} y={y + 22} textAnchor="middle" fontSize="12" fill="#a3a3a3" fontWeight="600">
        THE COMPANY
      </text>
    </g>
  );
}

function Hacker({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y - 18} r={11} fill="#60a5fa" opacity="0.9" />
      <rect x={x - 13} y={y - 7} width={26} height={34} rx={8} fill="#60a5fa" opacity="0.25" stroke="#60a5fa" strokeWidth="2" />
      {/* hood peak */}
      <path d={`M ${x - 13} ${y - 10} L ${x} ${y - 26} L ${x + 13} ${y - 10}`} fill="none" stroke="#60a5fa" strokeWidth="2" />
      <text x={x} y={y + 42} textAnchor="middle" fontSize="12" fill="#60a5fa" fontWeight="700">
        TESTER
      </text>
      <text x={x} y={y + 58} textAnchor="middle" fontSize="10" fill="#a3a3a3">
        (the good hacker)
      </text>
    </g>
  );
}

function ClueBox({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x - 52} y={y - 17} width={104} height={34} rx={8} fill="#262626" stroke="#93c5fd" strokeWidth="1.5" />
      <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fill="#dbe7ff" fontWeight="600">
        {label}
      </text>
    </g>
  );
}

/**
 * Two-lane diagram:
 *  - top lane (passive): dots ping-pong between TESTER and public clue boxes.
 *    Nothing ever touches the castle.
 *  - bottom lane (active): red dots fly straight into the castle door.
 *    The castle flashes "they see you!".
 */
export function PassiveVsActiveScene() {
  const hackerX = 80;
  const hackerY = 175;
  const castleX = 660;
  const castleY = 175;

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-[#101010] p-3">
      <svg
        viewBox="0 0 740 330"
        className="mx-auto block h-auto w-full min-w-[620px]"
        role="img"
        aria-label="Animated diagram: passive recon reads public clues, active recon touches the target"
      >
        {/* lane labels */}
        <text x={20} y={30} fontSize="12" fill="#34d399" fontWeight="700">
          PASSIVE — spy reads public clues, castle never knows 🕵️
        </text>
        <text x={20} y={305} fontSize="12" fill="#f43f5e" fontWeight="700">
          ACTIVE — knocks on the door, castle can see &amp; hear you 🔔
        </text>

        {/* passive lane: clue boxes */}
        <ClueBox x={250} y={72} label="🔍 Search engines" />
        <ClueBox x={390} y={72} label="📱 Social media" />
        <ClueBox x={530} y={72} label="🛰️ Satellite maps" />

        {/* passive dots: tester <-> clue boxes */}
        <PingPongDot path="M 95 118 Q 160 55 200 66" dur="4s" color="#34d399" delay={0} />
        <PingPongDot path="M 95 118 Q 240 45 340 66" dur="5s" color="#93c5fd" delay={1.2} />
        <PingPongDot path="M 95 118 Q 320 40 480 66" dur="6s" color="#60a5fa" delay={2.4} />
        {/* info dots flowing back to tester */}
        <PingPongDot path="M 200 66 Q 160 55 95 118" dur="4.6s" color="#34d399" r={3} delay={0.8} />
        <PingPongDot path="M 480 66 Q 320 40 95 118" dur="6.6s" color="#60a5fa" r={3} delay={1.6} />

        {/* passive lane caption near castle: nothing touches it */}
        <text x={660} y={45} textAnchor="middle" fontSize="11" fill="#34d399">
          🚫 zero packets touch the castle
        </text>

        {/* active lane: dashed red path tester -> castle door */}
        <line
          x1={hackerX + 15}
          y1={hackerY + 62}
          x2={castleX - 48}
          y2={castleY + 55}
          stroke="#f43f5e"
          strokeWidth="2"
          strokeDasharray="6 6"
          opacity="0.6"
        />
        <OneWayDot path={`M ${hackerX + 15} ${hackerY + 62} L ${castleX - 48} ${castleY + 55}`} dur="2.2s" color="#f43f5e" delay={0} />
        <OneWayDot path={`M ${hackerX + 15} ${hackerY + 62} L ${castleX - 48} ${castleY + 55}`} dur="2.2s" color="#f43f5e" delay={1.1} />

        {/* castle "alarm" flash */}
        <rect x={castleX - 60} y={castleY - 122} width={120} height={130} rx={10} fill="#f43f5e">
          <animate attributeName="opacity" values="0;0.35;0" dur="2.2s" repeatCount="indefinite" />
        </rect>
        <text x={castleX} y={castleY + 88} textAnchor="middle" fontSize="11" fill="#f43f5e" fontWeight="700">
          👀 THEY SEE YOU!
          <animate attributeName="opacity" values="1;1;0.15;1" dur="2.2s" repeatCount="indefinite" />
        </text>

        <Hacker x={hackerX} y={hackerY} />
        <Castle x={castleX} y={castleY} />
      </svg>
    </div>
  );
}

/**
 * The 5 phases drawn as a winding journey path with a moving dot.
 */
const journeyStops = [
  { x: 90, y: 70, n: "1", label: "Spy from afar", sub: "recon" },
  { x: 225, y: 118, n: "2", label: "Check every door", sub: "scanning" },
  { x: 365, y: 62, n: "3", label: "Find a weak spot", sub: "vulnerability" },
  { x: 505, y: 118, n: "4", label: "Sneak in & stay", sub: "access" },
  { x: 645, y: 66, n: "5", label: "Erase footprints", sub: "covering tracks" },
];

export function HeistJourneyScene() {
  const path =
    "M 40 92 C 110 30 170 30 235 78 C 300 126 340 126 400 74 C 460 22 520 22 580 74 C 630 116 660 80 700 60";

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-[#101010] p-3">
      <svg
        viewBox="0 0 740 160"
        className="mx-auto block h-auto w-full min-w-[620px]"
        role="img"
        aria-label="Animated path showing the five phases of hacking as a journey"
      >
        {/* winding path */}
        <path d={path} fill="none" stroke="#444444" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />

        {/* moving dot = the tester's progress */}
        <g>
          <circle r={9} fill="#60a5fa" opacity="0.25">
            <animateMotion dur="14s" repeatCount="indefinite" path={path} />
          </circle>
          <circle r={5} fill="#60a5fa">
            <animateMotion dur="14s" repeatCount="indefinite" path={path} />
          </circle>
        </g>

        {journeyStops.map((s) => (
          <g key={s.n}>
            <circle cx={s.x} cy={s.y} r={17} fill="#1d1d1d" stroke="#60a5fa" strokeWidth="2" />
            <text x={s.x} y={s.y + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="#60a5fa">
              {s.n}
            </text>
            <text x={s.x} y={s.y - 26} textAnchor="middle" fontSize="12" fontWeight="700" fill="#f2f2f2">
              {s.label}
            </text>
            <text x={s.x} y={s.y + 36} textAnchor="middle" fontSize="10" fill="#a3a3a3">
              {s.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
