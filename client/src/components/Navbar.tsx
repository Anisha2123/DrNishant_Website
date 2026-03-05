/**
 * Navbar.tsx — Dr. Nishant Verma
 * Transparent on top → solid on scroll
 * Mobile: full-screen overlay menu
 */
import { useEffect, useRef, useState } from "react";

const links = [
  { label: "About",       href: "#about"       },
  { label: "Expertise",   href: "#expertise"   },
  { label: "Experience",  href: "#experience"  },
  { label: "Education",   href: "#education"   },
  { label: "Why Us",      href: "#why"         },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const menuRef = useRef<HTMLDivElement>(null);

  /* scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* close on outside click */
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  /* lock body scroll when menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --p:   #2D8C7F;
          --pl:  #3aa899;
          --pd:  #1f6860;
          --pb:  rgba(45,140,127,0.2);
          --ink: #0f1e1c;
          --soft:#4a5e5b;
        }

        *,*::before,*::after { box-sizing:border-box; margin:0; padding:0; }

        /* ══════════════════════════════
           NAV SHELL
        ══════════════════════════════ */
        .nb {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          height: 68px;
          display: flex;
          align-items: center;
          padding: 0 clamp(1.25rem, 5vw, 4.5rem);
          transition:
            background  0.4s ease,
            box-shadow  0.4s ease,
            border-color 0.4s ease;
          background: transparent;
          border-bottom: 1px solid transparent;
        }

        /* scrolled state */
        .nb.scrolled {
          background: rgba(247,249,248,0.92);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-color: var(--pb);
          box-shadow: 0 1px 0 var(--pb);
        }

        /* ── inner flex ── */
        .nb-inner {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }

        /* ══════════════════════════════
           LOGO
        ══════════════════════════════ */
        .nb-logo {
          display: flex;
          flex-direction: column;
          text-decoration: none;
          flex-shrink: 0;
          line-height: 1;
        }
        .nb-logo-top {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.22rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          /* adapts: white on hero (transparent nav), ink on scroll */
          color: #fff;
          transition: color 0.35s ease;
        }
        .nb.scrolled .nb-logo-top { color: var(--ink); }
        .nb-logo-top em {
          font-style: normal;
          color: var(--pl);
        }
        .nb-logo-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.6rem;
          font-weight: 400;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          margin-top: 2px;
          transition: color 0.35s ease;
        }
        .nb.scrolled .nb-logo-sub { color: var(--soft); }

        /* ══════════════════════════════
           DESKTOP LINKS
        ══════════════════════════════ */
        .nb-links {
          display: flex;
          align-items: center;
          gap: 0;
          list-style: none;
        }

        .nb-link {
          position: relative;
          padding: 0 1rem;
        }

        .nb-link a {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.8rem;
          font-weight: 400;
          letter-spacing: 0.02em;
          color: rgba(255,255,255,0.65);
          text-decoration: none;
          display: block;
          padding: 6px 0;
          transition: color 0.22s ease;
        }
        .nb.scrolled .nb-link a { color: var(--soft); }
        .nb-link a:hover,
        .nb-link.active a {
          color: #fff;
        }
        .nb.scrolled .nb-link a:hover,
        .nb.scrolled .nb-link.active a { color: var(--p); }

        /* animated underline */
        .nb-link a::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          height: 1px; width: 0;
          background: var(--pl);
          transition: width 0.3s ease;
        }
        .nb-link a:hover::after,
        .nb-link.active a::after { width: 100%; }

        /* ══════════════════════════════
           DIVIDER DOT
        ══════════════════════════════ */
        .nb-sep {
          width: 1px;
          height: 18px;
          background: rgba(255,255,255,0.12);
          margin: 0 0.5rem;
          transition: background 0.35s ease;
        }
        .nb.scrolled .nb-sep { background: var(--pb); }

        /* ══════════════════════════════
           RIGHT ACTIONS
        ══════════════════════════════ */
        .nb-actions {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          flex-shrink: 0;
        }

        /* phone ghost button */
        .nb-phone {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          font-weight: 500;
          color: rgba(255,255,255,0.75);
          text-decoration: none;
          padding: 8px 14px;
          border: 1px solid rgba(255,255,255,0.18);
          transition: color 0.22s, border-color 0.22s, background 0.22s;
        }
        .nb.scrolled .nb-phone {
          color: var(--ink);
          border-color: var(--pb);
        }
        .nb-phone:hover {
          color: #fff;
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.3);
        }
        .nb.scrolled .nb-phone:hover {
          color: var(--p);
          background: rgba(45,140,127,0.06);
          border-color: var(--p);
        }

        /* primary CTA */
        .nb-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.03em;
          color: #fff;
          text-decoration: none;
          padding: 9px 20px;
          background: var(--p);
          border: 1px solid var(--p);
          transition: background 0.22s, transform 0.18s;
        }
        .nb-cta:hover {
          background: var(--pd);
          transform: translateY(-1px);
        }

        /* ══════════════════════════════
           HAMBURGER
        ══════════════════════════════ */
        .nb-burger {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          width: 38px; height: 38px;
          background: none;
          border: 1px solid rgba(255,255,255,0.18);
          cursor: pointer;
          padding: 0;
          transition: border-color 0.25s;
          flex-shrink: 0;
        }
        .nb.scrolled .nb-burger { border-color: var(--pb); }
        .nb-burger:hover { border-color: var(--pl); }

        .nb-bar {
          width: 18px; height: 1.5px;
          background: rgba(255,255,255,0.8);
          border-radius: 1px;
          transition: background 0.25s, transform 0.35s ease, opacity 0.25s ease;
        }
        .nb.scrolled .nb-bar { background: var(--ink); }

        /* open state transforms */
        .nb-burger.open .nb-bar:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
        .nb-burger.open .nb-bar:nth-child(2) { opacity: 0; }
        .nb-burger.open .nb-bar:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

        /* ══════════════════════════════
           MOBILE MENU OVERLAY
        ══════════════════════════════ */
        .nb-overlay {
          position: fixed;
          inset: 0;
          z-index: 999;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .nb-overlay.open {
          pointer-events: all;
          opacity: 1;
        }

        /* backdrop */
        .nb-overlay-bg {
          position: absolute;
          inset: 0;
          background: rgba(10,22,20,0.55);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
        }

        /* panel */
        .nb-panel {
          position: absolute;
          top: 0; right: 0;
          width: min(340px, 88vw);
          height: 100%;
          background: #fff;
          border-left: 1px solid var(--pb);
          display: flex;
          flex-direction: column;
          padding: 0;
          transform: translateX(100%);
          transition: transform 0.38s cubic-bezier(0.4, 0, 0.2, 1);
          overflow-y: auto;
        }
        .nb-overlay.open .nb-panel {
          transform: translateX(0);
        }

        /* panel header */
        .nb-panel-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem 1.75rem;
          border-bottom: 1px solid var(--pb);
          flex-shrink: 0;
        }
        .nb-panel-logo-top {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem; font-weight: 700;
          color: var(--ink); letter-spacing: -0.02em;
        }
        .nb-panel-logo-top em { font-style: normal; color: var(--pl); }
        .nb-panel-logo-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.58rem; letter-spacing: 0.14em;
          text-transform: uppercase; color: var(--soft);
          margin-top: 2px;
        }

        /* close btn */
        .nb-close {
          width: 34px; height: 34px;
          display: flex; align-items: center; justify-content: center;
          background: none;
          border: 1px solid var(--pb);
          cursor: pointer;
          color: var(--soft);
          transition: color 0.2s, border-color 0.2s;
        }
        .nb-close:hover { color: var(--p); border-color: var(--p); }

        /* panel nav items */
        .nb-panel-links {
          flex: 1;
          padding: 1rem 0;
          list-style: none;
        }
        .nb-panel-item {
          border-bottom: 1px solid rgba(45,140,127,0.08);
          opacity: 0;
          transform: translateX(12px);
          transition: opacity 0.35s ease, transform 0.35s ease;
        }
        .nb-overlay.open .nb-panel-item { opacity: 1; transform: none; }
        .nb-overlay.open .nb-panel-item:nth-child(1) { transition-delay: 0.06s; }
        .nb-overlay.open .nb-panel-item:nth-child(2) { transition-delay: 0.10s; }
        .nb-overlay.open .nb-panel-item:nth-child(3) { transition-delay: 0.14s; }
        .nb-overlay.open .nb-panel-item:nth-child(4) { transition-delay: 0.18s; }
        .nb-overlay.open .nb-panel-item:nth-child(5) { transition-delay: 0.22s; }

        .nb-panel-item a {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.1rem 1.75rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem; font-weight: 400;
          color: var(--ink);
          text-decoration: none;
          transition: color 0.2s, background 0.2s;
        }
        .nb-panel-item a:hover {
          color: var(--p);
          background: rgba(45,140,127,0.04);
        }
        .nb-panel-item a:hover .nb-panel-arrow { opacity: 1; }
        .nb-panel-arrow {
          width: 16px; height: 16px;
          color: var(--p); opacity: 0;
          transition: opacity 0.2s;
        }

        /* panel footer actions */
        .nb-panel-foot {
          padding: 1.5rem 1.75rem;
          border-top: 1px solid var(--pb);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          flex-shrink: 0;
          opacity: 0;
          transition: opacity 0.4s ease 0.28s;
        }
        .nb-overlay.open .nb-panel-foot { opacity: 1; }

        .nb-panel-cta {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 13px 20px;
          background: var(--p); color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem; font-weight: 500;
          text-decoration: none;
          transition: background 0.22s;
        }
        .nb-panel-cta:hover { background: var(--pd); }

        .nb-panel-phone {
          display: flex; align-items: center; justify-content: center; gap: 7px;
          padding: 11px 20px;
          border: 1px solid var(--pb);
          color: var(--soft);
          font-family: 'DM Sans', sans-serif;
          font-size: 0.8rem;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s;
        }
        .nb-panel-phone:hover { border-color: var(--p); color: var(--p); }

        /* panel location tag */
        .nb-panel-loc {
          display: flex; align-items: center; gap: 7px;
          font-size: 0.7rem; color: var(--soft);
          padding: 0 1.75rem 1.25rem;
        }
        .nb-panel-loc-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--p);
          animation: nbPulse 2s infinite;
          flex-shrink: 0;
        }
        @keyframes nbPulse { 0%,100%{opacity:1}50%{opacity:0.25} }

        /* ══════════════════════════════
           RESPONSIVE
        ══════════════════════════════ */
        @media (max-width: 900px) {
          .nb-links, .nb-sep, .nb-phone { display: none; }
          .nb-burger { display: flex; }
        }

        @media (max-width: 520px) {
          .nb-cta span { display: none; }
          .nb-cta { padding: 9px 14px; }
        }
      `}</style>

      {/* ── NAV BAR ── */}
      <nav className={`nb${scrolled ? " scrolled" : ""}`}>
        <div className="nb-inner">

          {/* Logo */}
          <a href="#" className="nb-logo">
            <span className="nb-logo-top">Dr. Nishant <em>Verma</em></span>
            <span className="nb-logo-sub">MS Orthopaedics · Hisar</span>
          </a>

          {/* Desktop links */}
          <ul className="nb-links">
            {links.map((l, i) => (
              <li
                key={l.label}
                className={`nb-link${activeIdx === i ? " active" : ""}`}
                onClick={() => setActiveIdx(i)}
              >
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>

          <div className="nb-sep" />

          {/* Desktop actions */}
          <div className="nb-actions">
            <a href="tel:+918837667062" className="nb-phone">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
              </svg>
              +91-88376 67062
            </a>
            <a href="#" className="nb-cta">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
              </svg>
              <span>Book Appointment</span>
            </a>
          </div>

          {/* Hamburger */}
          <button
            className={`nb-burger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span className="nb-bar" />
            <span className="nb-bar" />
            <span className="nb-bar" />
          </button>

        </div>
      </nav>

      {/* ── MOBILE OVERLAY ── */}
      <div
        className={`nb-overlay${menuOpen ? " open" : ""}`}
        ref={menuRef}
      >
        {/* backdrop */}
        <div className="nb-overlay-bg" onClick={() => setMenuOpen(false)} />

        {/* slide-in panel */}
        <div className="nb-panel">

          {/* panel header */}
          <div className="nb-panel-head">
            <div>
              <div className="nb-panel-logo-top">Dr. Nishant <em>Verma</em></div>
              <div className="nb-panel-logo-sub">MS Orthopaedics</div>
            </div>
            <button className="nb-close" onClick={() => setMenuOpen(false)} aria-label="Close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>

          {/* nav links */}
          <ul className="nb-panel-links">
            {links.map(l => (
              <li key={l.label} className="nb-panel-item">
                <a href={l.href} onClick={() => setMenuOpen(false)}>
                  {l.label}
                  <svg className="nb-panel-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </li>
            ))}
          </ul>

          {/* location */}
          <div className="nb-panel-loc">
            <span className="nb-panel-loc-dot" />
            Sarovdya Hospital, Hisar, Haryana
          </div>

          {/* CTA buttons */}
          <div className="nb-panel-foot">
            <a href="#" className="nb-panel-cta" onClick={() => setMenuOpen(false)}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
              </svg>
              Book Appointment
            </a>
            <a href="tel:+918837667062" className="nb-panel-phone">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
              </svg>
              +91-8837667062
            </a>
          </div>

        </div>
      </div>
    </>
  );
}