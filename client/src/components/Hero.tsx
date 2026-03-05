import { useEffect, useRef, useState } from "react";
import HeroRight from "./HeroRight";

const expertise = [
  "Hip & Knee Replacement",
  "Arthroscopy – Knee/Shoulder",
  "Complex Trauma Reconstruction",
  "Ilizarov & Limb Salvage",
];

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const [typedText, setTypedText] = useState("");
  const fullText = "Consultant Orthopaedic Surgeon";
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(interval);
    }, 45);
    return () => clearInterval(interval);
  }, [visible]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --primary: #2D8C7F;
          --primary-light: #3aa899;
          --primary-dark: #1f6860;
          --primary-muted: rgba(45, 140, 127, 0.08);
          --primary-border: rgba(45, 140, 127, 0.2);
          --ink: #0f1e1c;
          --ink-soft: #4a5e5b;
          --cream: #f7f9f8;
          --white: #ffffff;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
          font-family: 'DM Sans', sans-serif;
          background: var(--cream);
          color: var(--ink);
          overflow-x: hidden;
        }

        /* ─── HERO ─── */
        .hero {
          min-height: 100svh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          position: relative;
          overflow: hidden;
        }

        /* Subtle topo / grid texture on left panel */
        .hero-left {
          background: var(--white);
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: clamp(2rem, 2vw, 6rem) clamp(2rem, 5vw, 5rem);
          z-index: 2;
        }

        .hero-left::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(var(--primary-border) 1px, transparent 1px),
            linear-gradient(90deg, var(--primary-border) 1px, transparent 1px);
          background-size: 40px 40px;
          opacity: 0.4;
          pointer-events: none;
        }

        .hero-right {
          background: var(--primary);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        /* Decorative circles */
        .hero-right::before,
        .hero-right::after {
          content: '';
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.12);
        }
        .hero-right::before {
          width: 500px; height: 500px;
          top: -100px; right: -150px;
        }
        .hero-right::after {
          width: 320px; height: 320px;
          bottom: -80px; left: -80px;
        }

        /* ─── LEFT CONTENT ─── */
        .tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--primary);
          padding: 6px 14px;
          border: 1px solid var(--primary-border);
          border-radius: 2px;
          width: fit-content;
          margin-bottom: 2rem;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .tag.in { opacity: 1; transform: none; }

        .tag-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--primary);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .hero-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3rem, 5vw, 5rem);
          font-weight: 700;
          line-height: 1;
          letter-spacing: -0.02em;
          color: var(--ink);
          margin-bottom: 0.5rem;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s;
        }
        .hero-name.in { opacity: 1; transform: none; }

        .hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.1rem, 1.8vw, 1.5rem);
          font-weight: 300;
          color: var(--primary);
          letter-spacing: 0.02em;
          min-height: 2rem;
          margin-bottom: 1.75rem;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s ease 0.25s, transform 0.7s ease 0.25s;
        }
        .hero-title.in { opacity: 1; transform: none; }

        .cursor {
          display: inline-block;
          width: 2px;
          height: 1em;
          background: var(--primary);
          margin-left: 2px;
          vertical-align: middle;
          animation: blink 0.9s step-end infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .divider {
          width: 40px;
          height: 2px;
          background: var(--primary);
          margin-bottom: 1.75rem;
          opacity: 0;
          transition: opacity 0.6s ease 0.35s, width 0.8s ease 0.35s;
        }
        .divider.in { opacity: 1; width: 40px; }

        .hero-bio {
          font-size: 0.95rem;
          line-height: 1.75;
          color: var(--ink-soft);
          max-width: 440px;
          margin-bottom: 2.5rem;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.7s ease 0.4s, transform 0.7s ease 0.4s;
        }
        .hero-bio.in { opacity: 1; transform: none; }

        .expertise-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.6rem;
          margin-bottom: 2.75rem;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.7s ease 0.5s, transform 0.7s ease 0.5s;
        }
        .expertise-grid.in { opacity: 1; transform: none; }

        .expertise-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--ink-soft);
        }

        .expertise-item::before {
          content: '';
          width: 4px; height: 4px;
          border-radius: 50%;
          background: var(--primary);
          flex-shrink: 0;
        }

        .cta-row {
          display: flex;
          gap: 1rem;
          align-items: center;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.7s ease 0.6s, transform 0.7s ease 0.6s;
        }
        .cta-row.in { opacity: 1; transform: none; }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 28px;
          background: var(--primary);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: background 0.25s, transform 0.2s;
          border-radius: 2px;
        }
        .btn-primary:hover {
          background: var(--primary-dark);
          transform: translateY(-1px);
        }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 20px;
          background: transparent;
          color: var(--ink);
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          text-decoration: none;
          border: 1px solid rgba(15,30,28,0.15);
          cursor: pointer;
          transition: border-color 0.25s, color 0.25s;
          border-radius: 2px;
        }
        .btn-secondary:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        /* ─── RIGHT PANEL ─── */
        .right-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }

        /* Doctor image */
        .doctor-img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.9s ease 0.2s;
        }
        .doctor-img.in { opacity: 1; }

        /* Gradient overlay so stats are readable */
        .img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(45,140,127,0.25) 0%,
            transparent 40%,
            rgba(15,30,28,0.7) 100%
          );
          z-index: 1;
        }

        /* Floating stat strip at bottom */
        .stat-strip {
          position: relative;
          z-index: 2;
          display: flex;
          gap: 0;
          width: 100%;
          border-top: 1px solid rgba(255,255,255,0.15);
        }

        .stat-card {
          flex: 1;
          padding: 1.25rem 1rem;
          background: rgba(15,30,28,0.55);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-right: 1px solid rgba(255,255,255,0.1);
          text-align: center;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .stat-card:last-child { border-right: none; }
        .stat-card.in { opacity: 1; transform: none; }
        .stat-card:nth-child(1) { transition-delay: 0.5s; }
        .stat-card:nth-child(2) { transition-delay: 0.65s; }
        .stat-card:nth-child(3) { transition-delay: 0.8s; }

        .stat-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.2rem;
          font-weight: 600;
          color: #fff;
          line-height: 1;
          margin-bottom: 0.2rem;
        }

        .stat-label {
          font-size: 0.68rem;
          color: rgba(255,255,255,0.6);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        /* Floating location badge top-right */
        .location-badge {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(15,30,28,0.5);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.15);
          padding: 6px 12px;
          border-radius: 2px;
          color: rgba(255,255,255,0.75);
          font-size: 0.72rem;
          letter-spacing: 0.05em;
          opacity: 0;
          transition: opacity 0.7s ease 1s;
        }
        .location-badge.in { opacity: 1; }

        .location-icon {
          width: 12px; height: 12px;
          fill: var(--primary-light);
          flex-shrink: 0;
        }

        /* ─── NAV ─── */
        .nav {
          position: absolute;
          top: 0; left: 0; right: 0;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem clamp(2rem, 5vw, 5rem);
          background: rgba(255,255,255,0.9);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid rgba(45,140,127,0.1);
        }

        .nav-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }

        .nav-logo span { color: var(--primary); }

        .nav-phone {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: var(--ink-soft);
          text-decoration: none;
          font-weight: 500;
        }
        .nav-phone:hover { color: var(--primary); }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr;
            grid-template-rows: auto 380px;
          }
          .hero-left {
            padding-top: 7rem;
          }
          .hero-right {
            min-height: 380px;
          }
          .location-badge {
            top: 1rem;
            right: 1rem;
          }
        }

        @media (max-width: 540px) {
          .hero {
            grid-template-rows: auto 300px;
          }
          .expertise-grid {
            grid-template-columns: 1fr;
          }
          .cta-row {
            flex-direction: column;
            align-items: flex-start;
          }
          .stat-label {
            font-size: 0.6rem;
          }
          .stat-num {
            font-size: 1.8rem;
          }
        }
      `}</style>

      <div className="hero" ref={heroRef}>
        {/* LEFT */}
        <div className="hero-left">
          <div className={`tag${visible ? " in" : ""}`}>
            <span className="tag-dot" />
            MS Orthopaedics · 10+ Years Experience
          </div>

          <h1 className={`hero-name${visible ? " in" : ""}`}>Dr. Nishant<br />Verma</h1>

          <p className={`hero-title${visible ? " in" : ""}`}>
            {typedText}
            <span className="cursor" />
          </p>

          <div className={`divider${visible ? " in" : ""}`} />

          <p className={`hero-bio${visible ? " in" : ""}`}>
            Specialising in Joint Replacement &amp; Arthroscopy with advanced care
            for bone, joint, and trauma disorders. Practising at Sarovdya Hospital, Hisar — 
            with prior experience at Sant Parmanand Hospital, Delhi &amp; MAMC, Agroha.
          </p>

          <div className={`expertise-grid${visible ? " in" : ""}`}>
            {expertise.map((item) => (
              <div key={item} className="expertise-item">{item}</div>
            ))}
          </div>

          <div className={`cta-row${visible ? " in" : ""}`}>
            <a href="tel:+918837667062" className="btn-primary">
              Get in Touch
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="tel:+918837667062" className="btn-secondary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
              </svg>
              Call Now
            </a>
          </div>
        </div>

        {/* RIGHT — Doctor photo panel */}
        <HeroRight visible={visible} />
      </div>
    </>
  );
}