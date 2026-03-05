/**
 * HeroRight.tsx — Right panel of Dr. Nishant Verma hero section
 *
 * Drop-in replacement for the right column of HeroSection.
 * Usage in HeroSection.tsx — replace the entire <div className="hero-right"> block with:
 *   <HeroRight visible={visible} />
 *
 * ⚡ Add to index.html <head> for fastest image load:
 *   <link rel="preload" as="image" href="/hero_img.jpeg" fetchpriority="high" />
 */
import { useEffect, useState } from "react";

interface Props {
  /** Pass the same `visible` state from parent so animations stay in sync */
  visible?: boolean;
}

export default function HeroRight({ visible: visibleProp }: Props) {
  // Standalone mode — manage own visibility if not provided
  const [vis, setVis] = useState(false);
  const visible = visibleProp ?? vis;

  useEffect(() => {
    if (visibleProp !== undefined) return;
    const t = setTimeout(() => setVis(true), 120);
    return () => clearTimeout(t);
  }, [visibleProp]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500&display=swap');

        /* ─── RIGHT PANEL ─── */
        .hr-panel {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          /* DARK background so animations and rings pop */
          background: #081210;
          overflow: hidden;
          padding: 4rem 3.5rem 5rem;
          min-height: 100%;
        }

        /* ── teal glow spots ── */
        .hr-glow {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(60px);
        }
        .hr-glow1 {
          width: 380px; height: 380px;
          top: -100px; right: -80px;
          background: radial-gradient(circle, rgba(45,140,127,0.35), transparent 65%);
          animation: hrFloat 9s ease-in-out infinite;
        }
        .hr-glow2 {
          width: 260px; height: 260px;
          bottom: -60px; left: -60px;
          background: radial-gradient(circle, rgba(45,140,127,0.22), transparent 65%);
          animation: hrFloat 12s ease-in-out infinite reverse;
        }
        @keyframes hrFloat {
          0%,100% { transform: translateY(0) scale(1); }
          50%      { transform: translateY(-20px) scale(1.06); }
        }

        /* subtle dot grid */
        .hr-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle, rgba(45,140,127,0.12) 1px, transparent 1px);
          background-size: 30px 30px;
          pointer-events: none;
          z-index: 0;
        }

        /* ── PHOTO SCENE ── */
        .hr-scene {
          position: relative;
          /* Desktop: comfortable portrait size */
          width: clamp(200px, 22vw, 290px);
          z-index: 2;
          opacity: 0;
          transform: translateY(24px) scale(0.96);
          transition: opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s;
        }
        .hr-scene.in { opacity: 1; transform: none; }

        /* ── rings ── */
        /* large dashed orbit — spins slowly */
        .hr-ring-dash {
          position: absolute;
          inset: -42px;
          border-radius: 50%;
          border: 1.5px dashed rgba(45,140,127,0.45);
          animation: hrOrbit 20s linear infinite;
        }
        @keyframes hrOrbit { to { transform: rotate(360deg); } }

        /* orbit dot markers */
        .hr-ring-dash::before,
        .hr-ring-dash::after {
          content: '';
          position: absolute;
          width: 9px; height: 9px;
          border-radius: 50%;
          background: #3ab4a5;
          box-shadow: 0 0 8px rgba(58,180,165,0.8);
        }
        .hr-ring-dash::before { top: -4.5px; left: 50%; transform: translateX(-50%); }
        .hr-ring-dash::after  { bottom: -4.5px; left: 50%; transform: translateX(-50%); }

        /* medium solid ring — counter-spins */
        .hr-ring-solid {
          position: absolute;
          inset: -18px;
          border-radius: 50%;
          border: 1px solid rgba(45,140,127,0.25);
          animation: hrOrbit 14s linear infinite reverse;
        }

        /* inner glow ring */
        .hr-ring-glow {
          position: absolute;
          inset: -5px;
          border-radius: 50%;
          border: 1px solid rgba(45,140,127,0.15);
          box-shadow: 0 0 20px rgba(45,140,127,0.1) inset;
        }

        /* ── portrait ── */
        .hr-portrait {
          position: relative;
          width: 100%;
          aspect-ratio: 3 / 4;
          border-radius: 130px 130px 90px 90px;
          overflow: hidden;
          background: #122420;
          /* white inner ring + teal outer ring */
          box-shadow:
            0 0 0 4px #fff,
            0 0 0 6px rgba(45,140,127,0.5),
            0 30px 80px rgba(0,0,0,0.55),
            0 0 60px rgba(45,140,127,0.15);
        }
        .hr-portrait img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
          transition: transform 8s ease;
        }
        .hr-portrait:hover img { transform: scale(1.04); }
        /* grade overlay */
        .hr-portrait::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            175deg,
            rgba(45,140,127,0.06) 0%,
            transparent 40%,
            rgba(0,0,0,0.22) 100%
          );
          pointer-events: none;
        }

        /* ── FLOATING CARDS ── */
        .hr-card {
          position: absolute;
          background: rgba(10,28,24,0.82);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(45,140,127,0.3);
          border-radius: 8px;
          padding: 0.75rem 0.95rem;
          z-index: 10;
          opacity: 0;
          transition: opacity 0.6s ease, transform 0.6s ease;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(45,140,127,0.08);
        }

        /* experience — top left */
        .hr-card-exp {
          top: 8%;
          left: -68px;
          min-width: 112px;
          transform: translateX(-14px);
          transition-delay: 0.72s;
        }
        .hr-card-exp.in { opacity: 1; transform: translateX(0); }

        /* specialties — mid right */
        .hr-card-spec {
          top: 40%;
          right: -68px;
          min-width: 112px;
          transform: translateX(14px);
          transition-delay: 0.9s;
        }
        .hr-card-spec.in { opacity: 1; transform: translateX(0); }

        /* hospital — bottom centre */
        .hr-card-hosp {
          bottom: -24px;
          left: 50%;
          transform: translateX(-50%) translateY(12px);
          min-width: 196px;
          transition-delay: 1.06s;
        }
        .hr-card-hosp.in { opacity: 1; transform: translateX(-50%) translateY(0); }

        /* card internals */
        .hr-card-icon {
          width: 24px; height: 24px;
          border-radius: 50%;
          background: rgba(45,140,127,0.18);
          border: 1px solid rgba(45,140,127,0.35);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 6px;
        }
        .hr-card-icon svg { width: 11px; height: 11px; }

        .hr-card-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.85rem;
          font-weight: 700;
          color: #3ab4a5;
          line-height: 1;
        }
        .hr-card-lbl {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.6rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.45);
          margin-top: 3px;
        }

        /* hospital row */
        .hr-hosp-row {
          display: flex; align-items: center; gap: 9px;
        }
        .hr-hosp-dot {
          width: 8px; height: 8px; flex-shrink: 0;
          border-radius: 50%;
          background: #3ab4a5;
          box-shadow: 0 0 6px rgba(58,180,165,0.7);
          animation: hrPulse 2s ease-in-out infinite;
        }
        @keyframes hrPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.85)} }
        .hr-hosp-name {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.73rem;
          font-weight: 500;
          color: rgba(255,255,255,0.9);
        }
        .hr-hosp-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.6rem;
          color: rgba(255,255,255,0.38);
          margin-top: 2px;
        }

        /* ─────────────────────────────
           RESPONSIVE
        ───────────────────────────── */

        /* Tablet landscape / small desktop */
        @media (max-width: 1024px) {
          .hr-scene { width: clamp(190px, 20vw, 260px); }
          .hr-card-exp  { left: -56px; }
          .hr-card-spec { right: -56px; }
        }

        /* Tablet portrait / large phone */
        @media (max-width: 768px) {
          .hr-panel { padding: 3.5rem 2rem 4rem; }
          .hr-scene { width: min(220px, 55vw); }
          .hr-card-exp  { left: -48px; }
          .hr-card-spec { right: -48px; }
        }

        /* Phone — compact, image stays small */
        @media (max-width: 480px) {
          .hr-panel { padding: 3rem 1.25rem 3.5rem; }

          /* Small, centred portrait on phone */
          .hr-scene { width: min(160px, 46vw); }

          /* Pull cards in tightly so nothing clips viewport */
          .hr-ring-dash { inset: -28px; }
          .hr-ring-solid { inset: -12px; }

          .hr-card {
            padding: 0.55rem 0.7rem;
            border-radius: 6px;
          }
          .hr-card-exp  {
            top: 4%;
            left: -36px;
            min-width: 88px;
          }
          .hr-card-spec {
            top: 42%;
            right: -36px;
            min-width: 88px;
          }
          .hr-card-hosp {
            bottom: -20px;
            min-width: 158px;
          }
          .hr-card-num  { font-size: 1.45rem; }
          .hr-card-lbl  { font-size: 0.55rem; }
          .hr-hosp-name { font-size: 0.66rem; }
          .hr-hosp-sub  { font-size: 0.55rem; }
          .hr-card-icon { width: 20px; height: 20px; }

          /* Shrink glows on small screens */
          .hr-glow1 { width: 220px; height: 220px; }
          .hr-glow2 { width: 160px; height: 160px; }
        }

        /* Very small phones */
        @media (max-width: 360px) {
          .hr-scene { width: min(140px, 44vw); }
          .hr-card-exp  { left: -28px; }
          .hr-card-spec { right: -28px; }
        }
      `}</style>

      <div className="hr-panel">
        {/* ambient glow spots */}
        <div className="hr-glow hr-glow1" />
        <div className="hr-glow hr-glow2" />

        <div className={`hr-scene${visible ? " in" : ""}`}>

          {/* Decorative rings */}
          <div className="hr-ring-dash" />
          <div className="hr-ring-solid" />
          <div className="hr-ring-glow" />

          {/* Portrait */}
          <div className="hr-portrait">
            <img
              src="/hero_img.jpeg"
              alt="Dr. Nishant Verma – Consultant Orthopaedic Surgeon"
              fetchPriority="high"
              decoding="async"
              loading="eager"
            />
          </div>

          {/* ── Card: Experience (top-left) ── */}
          <div className={`hr-card hr-card-exp${visible ? " in" : ""}`}>
            <div className="hr-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#3ab4a5" strokeWidth="2">
                <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z"/>
              </svg>
            </div>
            <div className="hr-card-num">10+</div>
            <div className="hr-card-lbl">Yrs Exp.</div>
          </div>

          {/* ── Card: Specialties (mid-right) ── */}
          <div className={`hr-card hr-card-spec${visible ? " in" : ""}`}>
            <div className="hr-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#3ab4a5" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <div className="hr-card-num">6</div>
            <div className="hr-card-lbl">Specialities</div>
          </div>

          {/* ── Card: Hospital (bottom-centre) ── */}
          <div className={`hr-card hr-card-hosp${visible ? " in" : ""}`}>
            <div className="hr-hosp-row">
              <span className="hr-hosp-dot" />
              <div>
                <div className="hr-hosp-name">Sarovdya Hospital</div>
                <div className="hr-hosp-sub">Hisar, Haryana · Currently Practising</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}