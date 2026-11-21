import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useLocation } from "react-router-dom";
import { LocalTime } from "./Portrait";
import { site } from "../data/site";

// ponytail: free public counter (abacus), no backend of our own. Swap for a Vercel function + KV if it ever flakes.
const COUNTER = "https://abacus.jasoncameron.dev";
const KEY = "aboubakarisar-tech/visitors";

/* Counts each browser once: the first visit takes a number, later visits just read the total. */
function useVisitors() {
  const [data, setData] = useState<{ you: number; total: number } | null>(null);
  useEffect(() => {
    let mine: number | null = null;
    try { mine = Number(localStorage.getItem("visitor-no")) || null; } catch { /* storage blocked */ }
    const isNew = mine === null && import.meta.env.PROD;
    fetch(`${COUNTER}/${isNew ? "hit" : "get"}/${KEY}`)
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(({ value }: { value: number }) => {
        if (isNew) try { localStorage.setItem("visitor-no", String(value)); } catch { /* storage blocked */ }
        setData({ you: mine ?? value, total: value });
      })
      .catch(() => {});
  }, []);
  return data;
}

/* Mechanical counter: each digit rolls up from 0 once it scrolls into view. */
function Odometer({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), { threshold: 1 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={ref} className="odometer" aria-hidden="true">
      {String(value).padStart(4, "0").split("").map((d, i) => (
        <span key={i} className="odo-digit">
          <span style={{ "--d": shown ? Number(d) : 0, transitionDelay: `${i * 110}ms` } as CSSProperties}>0 1 2 3 4 5 6 7 8 9</span>
        </span>
      ))}
    </span>
  );
}

function VisitorCount() {
  const v = useVisitors();
  if (!v) return null;
  const returning = v.you !== v.total;
  return (
    <p className="visitor">
      <span className="sr-only">{returning ? `Welcome back, visitor number ${v.you} of ${v.total}` : `You are visitor number ${v.you}`}</span>
      <span aria-hidden="true">{returning ? "Welcome back, visitor" : "You're visitor"} №</span>
      <Odometer value={v.you} />
      {returning && <span aria-hidden="true">of {v.total.toLocaleString("en-US")}</span>}
    </p>
  );
}

export default function Footer() {
  const { pathname } = useLocation();
  const [grid, setGrid] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.grid = grid ? "on" : "off";
  }, [grid]);

  // "G" toggles the layout grid, unless the visitor is typing.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "g" || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.target instanceof HTMLElement && event.target.closest("input, textarea, [contenteditable]")) return;
      setGrid(on => !on);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <footer className="site-footer">
      <div className="grid-overlay" aria-hidden="true">
        <div className="wrap grid">{Array.from({ length: 12 }, (_, i) => <span key={i} />)}</div>
      </div>
      <div className="wrap">
        {pathname !== "/contact" && (
          <div className="footer-cta">
            <p className="meta">(05) Contact</p>
            <h2 className="footer-title">Have something worth building?</h2>
            <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        )}
        <div className="footer-grid grid">
          <div className="footer-links">
            <a className="link" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="link" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="link" href={site.contra} target="_blank" rel="noopener noreferrer">Contra</a>
            <a className="link" href={site.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
            <Link className="link" to="/contact">Contact</Link>
          </div>
          <p className="footer-closing">Designed and built with <svg className="heart-sticker" viewBox="-2.5 -1 31 26" role="img" aria-label="love"><path d="M13 21.5 3.6 12.6a5.6 5.6 0 0 1 7.9-7.9L13 6.2l1.5-1.5a5.6 5.6 0 0 1 7.9 7.9Z" /></svg> in Pakistan.</p>
          <div className="footer-tools meta">
            <button type="button" aria-pressed={grid} onClick={() => setGrid(!grid)} title="Shortcut: G">{grid ? "Hide grid" : "Show grid"}</button>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>Back to top ↑</button>
          </div>
          <div className="footer-legal meta">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <VisitorCount />
            <LocalTime />
          </div>
        </div>
      </div>
    </footer>
  );
}
