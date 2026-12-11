import type { Diagram as Kind } from "@/lib/site";

/**
 * Line drawings that build themselves while you scroll.
 * Each part uses --o (when it starts) and the parent's --lp (0 → 1).
 * .dr = stroke that draws, .fi = fill that fades in, .pop = element that pops in.
 */
const o = (v: number) => ({ ["--o" as string]: v });

function Websites() {
  return (
    <svg viewBox="0 0 480 360" className="diagram" aria-hidden="true">
      <rect className="dr" pathLength={1} x="40" y="40" width="400" height="280" rx="16" style={o(0)} />
      <path className="dr" pathLength={1} d="M40 82H440" style={o(0.08)} />
      <circle className="pop" cx="64" cy="61" r="5" style={o(0.12)} />
      <circle className="pop" cx="82" cy="61" r="5" style={o(0.15)} />
      <circle className="pop" cx="100" cy="61" r="5" style={o(0.18)} />
      <rect className="dr" pathLength={1} x="130" y="52" width="230" height="18" rx="9" style={o(0.16)} />
      <text className="fi mono" x="144" y="65" style={o(0.24)}>yourbrand.com</text>
      <rect className="fi accent" x="68" y="106" width="344" height="78" rx="10" style={o(0.3)} />
      <path className="dr light" pathLength={1} d="M92 134H260M92 156H210" style={o(0.38)} />
      <rect className="dr" pathLength={1} x="68" y="202" width="164" height="92" rx="10" style={o(0.46)} />
      <rect className="dr" pathLength={1} x="248" y="202" width="164" height="92" rx="10" style={o(0.52)} />
      <path className="dr" pathLength={1} d="M86 226H200M86 244H176M266 226H380M266 244H352" style={o(0.6)} />
      <g className="pop" style={o(0.78)}>
        <rect x="300" y="262" width="128" height="40" rx="20" className="solid" />
        <path d="M322 282l7 7 14-14" className="tick" />
        <text x="352" y="287" className="on-solid">Live</text>
      </g>
    </svg>
  );
}

function M365() {
  const sats = [
    { x: 100, y: 90, label: "Mail", d: "M84 82h32v20H84zM84 82l16 12 16-12" },
    { x: 380, y: 90, label: "Teams", d: "M364 80h32v18h-20l-8 8v-8h-4z" },
    { x: 100, y: 270, label: "Files", d: "M84 262h12l4 5h16v17H84z" },
    { x: 380, y: 270, label: "Signature", d: "M364 280c6-10 10 6 16-4s8 6 16-2" },
  ];
  return (
    <svg viewBox="0 0 480 360" className="diagram" aria-hidden="true">
      {sats.map((s, i) => (
        <path key={s.label} className="dr dashed" pathLength={1} d={`M240 180 C ${(240 + s.x) / 2} 180 ${(240 + s.x) / 2} ${s.y} ${s.x} ${s.y}`} style={o(0.1 + i * 0.08)} />
      ))}
      <rect className="fi accent" x="200" y="140" width="80" height="80" rx="20" style={o(0)} />
      <polygon className="fi white" points="245,156 251,156 233,172 256,196 250,196 227,172" style={o(0.05)} />
      {sats.map((s, i) => (
        <g key={s.label} className="pop" style={o(0.35 + i * 0.1)}>
          <circle cx={s.x} cy={s.y} r="34" className="soft" />
          <path d={s.d} className="icon" />
          <text x={s.x} y={s.y + 54} textAnchor="middle" className="lbl">{s.label}</text>
        </g>
      ))}
      <circle r="5" className="travel accent-dot" style={{ offsetPath: "path('M240 180 C 170 180 170 90 100 90')" }} />
      <circle r="5" className="travel accent-dot" style={{ offsetPath: "path('M240 180 C 310 180 310 270 380 270')", animationDelay: "-1.4s" }} />
    </svg>
  );
}

function Network() {
  const aps = [{ x: 130, y: 130 }, { x: 330, y: 120 }, { x: 250, y: 250 }];
  return (
    <svg viewBox="0 0 480 360" className="diagram" aria-hidden="true">
      <path className="dr" pathLength={1} d="M40 40H440V320H40Z" style={o(0)} />
      <path className="dr light" pathLength={1} d="M220 40V180H40M300 180H440M180 320V230H300" style={o(0.1)} />
      {aps.map((a, i) => (
        <g key={i}>
          {[1, 2, 3].map((k) => (
            <circle key={k} cx={a.x} cy={a.y} r={k * 34} className="ring" style={{ ...o(0.3 + i * 0.12), ["--k" as string]: k }} />
          ))}
          <circle cx={a.x} cy={a.y} r="9" className="pop solid-dot" style={o(0.26 + i * 0.12)} />
        </g>
      ))}
      <g className="pop" style={o(0.8)}>
        <rect x="292" y="282" width="136" height="28" rx="14" className="solid" />
        <circle cx="310" cy="296" r="4" className="ok-dot" />
        <text x="322" y="300" className="on-solid">3/3 access points</text>
      </g>
    </svg>
  );
}

function Support() {
  const stops = [
    { x: 70, t: "09:02", l: "Ticket" },
    { x: 190, t: "09:15", l: "Remote check" },
    { x: 310, t: "10:40", l: "On site" },
    { x: 420, t: "10:55", l: "Fixed" },
  ];
  return (
    <svg viewBox="0 0 480 360" className="diagram" aria-hidden="true">
      <path className="dr light" pathLength={1} d="M70 180 C 130 80, 160 280, 190 180 S 260 80, 310 180 S 380 280, 420 180" style={o(0)} />
      <path className="dr thick" pathLength={1} d="M70 180 C 130 80, 160 280, 190 180 S 260 80, 310 180 S 380 280, 420 180" style={o(0.15)} />
      {stops.map((s, i) => (
        <g key={s.l} className="pop" style={o(0.2 + i * 0.18)}>
          <circle cx={s.x} cy="180" r="14" className={i === stops.length - 1 ? "solid-dot" : "soft-dot"} />
          {i === stops.length - 1 && <path d={`M${s.x - 6} 180l4 4 8-8`} className="tick" />}
          <text x={s.x} y={i % 2 ? 236 : 132} textAnchor="middle" className="mono lbl-t">{s.t}</text>
          <text x={s.x} y={i % 2 ? 254 : 114} textAnchor="middle" className="lbl">{s.l}</text>
        </g>
      ))}
    </svg>
  );
}

export default function Diagram({ kind }: { kind: Kind }) {
  if (kind === "websites") return <Websites />;
  if (kind === "m365") return <M365 />;
  if (kind === "network") return <Network />;
  return <Support />;
}
