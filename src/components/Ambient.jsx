const TONES = ["#2F4BFF", "#0B7F7B", "#6B43E8", "#F5A200", "#D9481F"];
const BALLOON_TONES = ["#F5A200", "#E5527A", "#4C63FF", "#13A89E", "#8B5CF6", "#FF7A45"];
const SPARK_TONES = ["#F5A200", "#FFD36B", "#7C93FF", "#C9A0FF"];
const ORBS = [
  { c: "#2F4BFF", s: 420, x: "-6%", y: "-8%", d: 30 }, { c: "#6B43E8", s: 340, x: "70%", y: "6%", d: 36 },
  { c: "#0B7F7B", s: 380, x: "56%", y: "68%", d: 32 }, { c: "#F5A200", s: 260, x: "4%", y: "64%", d: 28 },
];

function Balloon({ c, style }) {
  return (
    <span className="balloon" style={style}>
      <svg viewBox="0 0 40 78" aria-hidden="true">
        <path d="M20 2C9 2 3 11 3 21c0 11 8 20 17 22 9-2 17-11 17-22C37 11 31 2 20 2z" fill={c} />
        <path d="M20 2C9 2 3 11 3 21c0 11 8 20 17 22 9-2 17-11 17-22C37 11 31 2 20 2z" fill="url(#bshade)" />
        <ellipse cx="13" cy="14" rx="4" ry="7" fill="#fff" opacity=".42" transform="rotate(24 13 14)" />
        <path d="M20 43l-3.2 4.4h6.4z" fill={c} />
        <path d="M20 47.5c-5 7 5 12 0 19s4 8 0 11" fill="none" stroke="currentColor" strokeWidth=".9" opacity=".5" />
      </svg>
    </span>
  );
}

export default function Ambient({ inside = false, dark = false, count = 22, balloons }) {
  const nb = balloons ?? (inside ? 4 : 7);
  const particles = Array.from({ length: count }, (_, i) => ({
    x: `${(i * 37 + 11) % 100}%`, s: `${4 + ((i * 7) % 10)}px`, d: `${20 + ((i * 5) % 20)}s`, delay: `-${(i * 3.3) % 24}s`,
    sway: `${(((i * 13) % 7) - 3) * 24}px`, c: dark ? ["#FFFFFF", "#FFB703", "#7C93FF"][i % 3] : TONES[i % 5], ring: i % 4 === 0,
  }));
  const balls = Array.from({ length: nb }, (_, i) => ({
    x: `${(i * 53 + 7) % 92}%`, w: `${34 + ((i * 11) % 22)}px`, d: `${26 + ((i * 7) % 16)}s`, delay: `-${(i * 6.1) % 30}s`,
    sway: `${(((i * 5) % 5) - 2) * 42}px`, c: BALLOON_TONES[i % BALLOON_TONES.length],
  }));
  const sparks = Array.from({ length: inside ? 8 : 16 }, (_, i) => ({
    x: `${(i * 29 + 6) % 96}%`, y: `${(i * 41 + 9) % 92}%`, s: `${8 + ((i * 5) % 11)}px`, d: `${3.5 + ((i * 3) % 5)}s`,
    delay: `-${(i * 1.7) % 8}s`, c: dark ? "#FFE3A0" : SPARK_TONES[i % 4],
  }));
  return (
    <div className={`ambient${inside ? " inside" : ""}${dark ? " dark" : ""}`} aria-hidden="true">
      <span className="aurora" />
      {ORBS.map((o, i) => <span key={i} className="orb" style={{ "--c": o.c, "--s": `${o.s}px`, left: o.x, top: o.y, animationDuration: `${o.d}s`, animationDelay: `-${i * 6}s` }} />)}
      {sparks.map((p, i) => <span key={`s${i}`} className="sparkle" style={{ "--x": p.x, "--y": p.y, "--s": p.s, "--d": p.d, "--delay": p.delay, "--c": p.c }} />)}
      {particles.map((p, i) => <span key={i} className={`particle${p.ring ? " ring" : ""}`} style={{ "--x": p.x, "--s": p.s, "--d": p.d, "--delay": p.delay, "--sway": p.sway, "--c": p.c }} />)}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs><linearGradient id="bshade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".25" /><stop offset="1" stopColor="#000" stopOpacity=".22" /></linearGradient></defs>
      </svg>
      {balls.map((b, i) => <Balloon key={`b${i}`} c={b.c} style={{ "--x": b.x, "--w": b.w, "--d": b.d, "--delay": b.delay, "--sway": b.sway }} />)}
    </div>
  );
}
