export default function Logo({ size = 36 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs><linearGradient id="phg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5B7CFF" /><stop offset="1" stopColor="#1F35D4" /></linearGradient></defs>
      <rect width="40" height="40" rx="12" fill="url(#phg)" />
      <rect x="11" y="9" width="6" height="22" rx="3" fill="#fff" />
      <circle cx="23" cy="16.5" r="6.5" fill="none" stroke="#fff" strokeWidth="6" />
      <circle cx="28.5" cy="30" r="3.2" fill="#FFB703" />
    </svg>
  );
}
