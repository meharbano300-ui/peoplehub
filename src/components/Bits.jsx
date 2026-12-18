import { useEffect, useState } from "react";
import { AlertTriangle, ChevronLeft, ChevronRight, Inbox, Loader2, Minus, Search, TrendingDown, TrendingUp, X } from "lucide-react";

export const TONES = ["blue", "teal", "violet", "amber", "coral"];
export const initials = (name) =>
  name.split(" ").filter((w) => w && !/^(Mr|Mrs|Ms|Dr)\.?$/.test(w)).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const stagger = (i) => ({ "--i": Math.min(i, 12) });

export function Avatar({ name, id = 0, size = "" }) {
  return <span className={`avatar tone-${TONES[id % TONES.length]} ${size}`} aria-hidden="true">{initials(name)}</span>;
}

export function CountUp({ value, suffix = "" }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || !value) return setN(value);
    let raf, start;
    const tick = (t) => {
      start ??= t;
      const p = Math.min((t - start) / 900, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{n}{suffix}</>;
}

export function Trend({ value, unit = "", label = "" }) {
  if (!value) return <span className="trend flat"><Minus size={13} />No change {label}</span>;
  const up = value > 0, Icon = up ? TrendingUp : TrendingDown;
  return <span className={`trend ${up ? "up" : "down"}`}><Icon size={13} />{up ? "+" : "−"}{Math.abs(value)}{unit} {label}</span>;
}

export function Loading({ label = "Loading…" }) {
  return <div className="status" role="status"><Loader2 className="spin" size={28} /><p>{label}</p></div>;
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="status status-error" role="alert">
      <AlertTriangle size={28} /><p>{message}</p>
      {onRetry && <button className="btn btn-primary" onClick={onRetry}>Try again</button>}
    </div>
  );
}

export function Empty({ title, children }) {
  return <div className="status"><Inbox size={28} /><strong>{title}</strong>{children && <p>{children}</p>}</div>;
}

export function PageHead({ title, sub, children }) {
  return (
    <div className="page-head">
      <div><h1>{title}</h1>{sub && <p className="muted">{sub}</p>}</div>
      {children && <div className="head-actions">{children}</div>}
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder, label }) {
  return (
    <div className="search">
      <Search size={18} />
      <input type="search" placeholder={placeholder} aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} />
      {value && <button className="icon-btn" aria-label="Clear search" onClick={() => onChange("")}><X size={16} /></button>}
    </div>
  );
}

export function Pager({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <nav className="pager" aria-label="Pagination">
      <button className="btn btn-ghost" disabled={page === 1} onClick={() => onChange(page - 1)}><ChevronLeft size={16} /> Previous</button>
      <span>Page {page} of {pages}</span>
      <button className="btn btn-ghost" disabled={page === pages} onClick={() => onChange(page + 1)}>Next <ChevronRight size={16} /></button>
    </nav>
  );
}
