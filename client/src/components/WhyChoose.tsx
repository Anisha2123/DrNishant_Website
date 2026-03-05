/**
 * WhyChoose.tsx
 * "Why Dr. Nishant Verma?" section
 * Editorial minimalist — Cormorant + DM Sans, brand teal only, scroll-triggered animations
 */
import { useEffect, useRef, useState } from "react";

const reasons = [
  {
    n: "01",
    title: "Focused Expertise in Joint Replacement",
    body: "Dedicated specialisation in primary and revision hip and knee arthroplasty ensures patients receive care from a surgeon whose skills are sharpened through consistent, high-volume practice in this discipline.",
  },
  {
    n: "02",
    title: "Experience in Both Arthroplasty and Trauma",
    body: "A dual background in elective joint surgery and complex trauma reconstruction means Dr. Verma brings a broader clinical lens — critical when managing patients with prior injuries or multi-system presentations.",
  },
  {
    n: "03",
    title: "Academic Background Strengthens Clinical Judgment",
    body: "Training at MAMC, Agroha and Sant Parmanand Hospital, Delhi builds a foundation of evidence-based decision-making that directly benefits the quality and safety of surgical outcomes.",
  },
  {
    n: "04",
    title: "Capability in Revision & Complex Cases",
    body: "Revision arthroplasty and Ilizarov-based limb reconstruction demand precision and experience that only a specialist-level orthopaedic surgeon can provide — an area where Dr. Verma has demonstrated consistent capability.",
  },
  {
    n: "05",
    title: "Structured Treatment Philosophy",
    body: "From accurate diagnosis through evidence-based surgical planning to structured post-operative rehabilitation, every stage of care is deliberate — reducing variability and improving patient recovery outcomes.",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function WhyChoose() {
  const header = useInView(0.1);
  const grid   = useInView(0.08);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --primary:        #2D8C7F;
          --primary-light:  #3aa899;
          --primary-dark:   #1f6860;
          --primary-muted:  rgba(45,140,127,0.07);
          --primary-border: rgba(45,140,127,0.2);
          --ink:            #0f1e1c;
          --ink-soft:       #4a5e5b;
          --cream:          #f7f9f8;
          --white:          #ffffff;
        }

        /* ─── SECTION SHELL ─── */
        .wc-section {
          background: var(--cream);
          padding: clamp(5rem, 10vw, 9rem) clamp(1.5rem, 7vw, 7rem);
          overflow: hidden;
          position: relative;
        }

        /* faint dot grid texture */
        .wc-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle, var(--primary-border) 1px, transparent 1px);
          background-size: 32px 32px;
          opacity: 0.35;
          pointer-events: none;
        }

        /* ─── HEADER BLOCK ─── */
        .wc-header {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem 6rem;
          align-items: end;
          margin-bottom: clamp(4rem, 8vw, 7rem);
          position: relative;
        }

        /* eyebrow */
        .wc-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--primary);
          margin-bottom: 1.4rem;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.55s ease, transform 0.55s ease;
        }
        .wc-eyebrow.in { opacity: 1; transform: none; }
        .wc-eyebrow-line {
          width: 32px; height: 1px;
          background: var(--primary);
        }

        /* big heading */
        .wc-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.6rem, 4.5vw, 4.2rem);
          font-weight: 700;
          line-height: 1.02;
          letter-spacing: -0.025em;
          color: var(--ink);
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s;
        }
        .wc-heading.in { opacity: 1; transform: none; }
        .wc-heading em {
          font-style: italic;
          font-weight: 300;
          color: var(--primary);
        }

        /* right col — intro paragraph */
        .wc-intro-col {
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          gap: 1.4rem;
        }
        .wc-intro {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(0.92rem, 1.1vw, 1.05rem);
          line-height: 1.82;
          color: var(--ink-soft);
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.7s ease 0.18s, transform 0.7s ease 0.18s;
        }
        .wc-intro.in { opacity: 1; transform: none; }

        /* pull-stat row */
        .wc-stat-row {
          display: flex;
          gap: 2.5rem;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.65s ease 0.28s, transform 0.65s ease 0.28s;
        }
        .wc-stat-row.in { opacity: 1; transform: none; }
        .wc-stat {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .wc-stat-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.2rem;
          font-weight: 700;
          color: var(--primary);
          line-height: 1;
        }
        .wc-stat-label {
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--ink-soft);
        }

        /* divider between header cols */
        .wc-header-divider {
          display: none;
          width: 1px;
          background: var(--primary-border);
          align-self: stretch;
        }

        /* ─── REASONS GRID ─── */
        .wc-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          border: 1px solid var(--primary-border);
          position: relative;
        }

        /* each card */
        .wc-card {
          position: relative;
          padding: clamp(2rem, 3.5vw, 3rem) clamp(1.75rem, 3vw, 2.75rem);
          border-right: 1px solid var(--primary-border);
          border-bottom: 1px solid var(--primary-border);
          background: var(--white);
          overflow: hidden;
          cursor: default;
          opacity: 0;
          transform: translateY(24px);
          transition:
            opacity 0.65s ease,
            transform 0.65s ease,
            background 0.3s ease;
        }
        .wc-card.in { opacity: 1; transform: none; }
        /* stagger each card */
        .wc-card:nth-child(1) { transition-delay: 0s; }
        .wc-card:nth-child(2) { transition-delay: 0.08s; }
        .wc-card:nth-child(3) { transition-delay: 0.16s; }
        .wc-card:nth-child(4) { transition-delay: 0.24s; }
        .wc-card:nth-child(5) { transition-delay: 0.32s; }

        /* last card spans full width */
        .wc-card:last-child {
          grid-column: 1 / -1;
          border-right: none;
          border-bottom: none;
          /* editorial — wider layout for last item */
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 2.5rem;
          align-items: start;
        }

        /* remove right border on even cards in 2-col */
        .wc-card:nth-child(2n) { border-right: none; }
        /* remove bottom border on last two normal cards */
        .wc-card:nth-child(3),
        .wc-card:nth-child(4) { border-bottom: none; }

        /* hover — very subtle teal wash */
        .wc-card:hover { background: rgba(45,140,127,0.025); }

        /* teal top-border reveal on hover */
        .wc-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(to right, var(--primary), var(--primary-light));
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }
        .wc-card:hover::before { transform: scaleX(1); }

        /* number */
        .wc-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3.8rem;
          font-weight: 700;
          line-height: 1;
          color: rgba(45,140,127,0.12);
          letter-spacing: -0.04em;
          margin-bottom: 1rem;
          transition: color 0.3s ease;
          /* keep it as decorative display — not interactive */
          user-select: none;
        }
        .wc-card:hover .wc-num { color: rgba(45,140,127,0.22); }

        /* last card number — large editorial display */
        .wc-card:last-child .wc-num {
          font-size: 5rem;
          margin-bottom: 0;
          align-self: center;
        }

        /* card body */
        .wc-card-body { display: flex; flex-direction: column; gap: 0.75rem; }

        /* title */
        .wc-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.15rem, 1.6vw, 1.4rem);
          font-weight: 600;
          line-height: 1.25;
          letter-spacing: -0.01em;
          color: var(--ink);
          position: relative;
          padding-bottom: 0.65rem;
        }
        /* animated underline */
        .wc-title::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          height: 1px; width: 0;
          background: var(--primary);
          transition: width 0.45s ease;
        }
        .wc-card:hover .wc-title::after { width: 40px; }

        /* body text */
        .wc-body {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          line-height: 1.78;
          color: var(--ink-soft);
        }

        /* tag pill */
        .wc-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          font-size: 0.63rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--primary);
          border: 1px solid var(--primary-border);
          background: var(--primary-muted);
          width: fit-content;
          margin-top: 0.35rem;
        }
        .wc-tag::before {
          content: '';
          width: 4px; height: 4px;
          border-radius: 50%;
          background: var(--primary);
        }

        /* ─── BOTTOM FOOTNOTE ─── */
        .wc-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: clamp(3rem, 5vw, 4.5rem);
          padding-top: 1.75rem;
          border-top: 1px solid var(--primary-border);
          gap: 2rem;
          flex-wrap: wrap;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.6s ease 0.5s, transform 0.6s ease 0.5s;
        }
        .wc-footer.in { opacity: 1; transform: none; }
        .wc-footer-text {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          color: var(--ink-soft);
          max-width: 440px;
          line-height: 1.65;
        }
        .wc-footer-cta {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 13px 26px;
          background: var(--primary);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          text-decoration: none;
          flex-shrink: 0;
          transition: background 0.22s, transform 0.18s;
        }
        .wc-footer-cta:hover { background: var(--primary-dark); transform: translateY(-2px); }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 900px) {
          .wc-header {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .wc-heading { font-size: clamp(2.2rem, 6vw, 3.2rem); }
        }

        @media (max-width: 680px) {
          .wc-grid { grid-template-columns: 1fr; }
          .wc-card { border-right: none; }
          .wc-card:nth-child(3),
          .wc-card:nth-child(4) { border-bottom: 1px solid var(--primary-border); }
          .wc-card:last-child {
            grid-template-columns: 1fr;
            gap: 0.75rem;
            border-bottom: none;
          }
          .wc-card:last-child .wc-num { font-size: 3.2rem; }
          .wc-num { font-size: 3rem; }
        }

        @media (max-width: 480px) {
          .wc-section { padding: 4rem 1.25rem; }
          .wc-stat-row { gap: 1.75rem; }
          .wc-footer { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <section className="wc-section">

        {/* ── HEADER ── */}
        <div className="wc-header" ref={header.ref}>

          {/* left — heading */}
          <div>
            <div className={`wc-eyebrow${header.inView ? " in" : ""}`}>
              <span className="wc-eyebrow-line" />
              Why Choose Dr. Verma
            </div>
            <h2 className={`wc-heading${header.inView ? " in" : ""}`}>
              The Right <em>Surgeon</em><br />for Your Recovery
            </h2>
          </div>

          {/* right — intro + stats */}
          <div className="wc-intro-col">
            <p className={`wc-intro${header.inView ? " in" : ""}`}>
              With over 10 years of experience, Dr. Verma focuses on orthopaedic surgery including joint replacement, arthroscopy, and complex trauma reconstruction. In a growing city like Hisar, access to structured arthroplasty and advanced trauma care is a meaningful factor for patients seeking specialised treatment.
            </p>
            <div className={`wc-stat-row${header.inView ? " in" : ""}`}>
              <div className="wc-stat">
                <span className="wc-stat-num">10+</span>
                <span className="wc-stat-label">Years Experience</span>
              </div>
              <div className="wc-stat">
                <span className="wc-stat-num">6</span>
                <span className="wc-stat-label">Speciality Areas</span>
              </div>
              <div className="wc-stat">
                <span className="wc-stat-num">3</span>
                <span className="wc-stat-label">Premier Hospitals</span>
              </div>
            </div>
          </div>

        </div>

        {/* ── REASONS GRID ── */}
        <div className="wc-grid" ref={grid.ref}>

          {reasons.map((r, i) => (
            <div key={r.n} className={`wc-card${grid.inView ? " in" : ""}`}>

              <div className="wc-num">{r.n}</div>

              <div className="wc-card-body">
                <h3 className="wc-title">{r.title}</h3>
                <p className="wc-body">{r.body}</p>
                {i === 0 && <span className="wc-tag">Core Speciality</span>}
                {i === 2 && <span className="wc-tag">Academic Foundation</span>}
                {i === 4 && <span className="wc-tag">Patient-First Approach</span>}
              </div>

            </div>
          ))}

        </div>

      
      </section>
    </>
  );
}