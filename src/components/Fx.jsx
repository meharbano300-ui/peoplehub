import { useEffect } from "react";

// Cursor glow + card spotlight. Pure decoration: skipped on touch screens and for reduced motion.
export default function Fx() {
  useEffect(() => {
    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${e.clientX - 160}px, ${e.clientY - 160}px, 0)`;
        glow.style.opacity = "1";
        const el = e.target.closest?.(".card, .stat, .panel, .profile");
        if (el) {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${e.clientX - r.left}px`);
          el.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
      });
    };
    const leave = () => { glow.style.opacity = "0"; };
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", move); document.removeEventListener("mouseleave", leave); glow.remove(); };
  }, []);
  return null;
}
