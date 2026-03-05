/**
 * Footer.jsx — Professional medical practice footer
 * 
 * Features:
 * - Minimalist luxury aesthetic
 * - Full navigation on desktop, compact on mobile
 * - Smooth scroll-to-section links
 * - Social media integration
 * - Staggered animations
 * 
 * Color system: Teal primary (#2D8C7F), cream background, dark ink
 */
import { useState, useEffect } from "react";
import { FaInstagram, FaPhone, FaSearchLocation, FaVoicemail, FaFacebookF, FaYoutube, FaLocationArrow, FaMailBulk } from "react-icons/fa";

export default function Footer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const currentYear = new Date().getFullYear();

  // Navigation sections
  const sections = [
    { label: "Home", id: "hero" },
    { label: "Services", id: "services" },
    { label: "Why Choose", id: "why-choose" },
    { label: "About", id: "about" },
    { label: "Expertise", id: "expertise" },
    { label: "Experience", id: "experience" },
    { label: "Education", id: "education" },
  ];

  // Service categories
  const services = [
    "Hip & Knee Replacement",
    "Arthroscopy",
    "Trauma Reconstruction",
    "Limb Salvage",
  ];

  // Areas of expertise
  const expertise = [
    "Joint Replacement",
    "Arthroscopic Surgery",
    "Trauma Surgery",
    "Limb Salvage",
    "Sports Medicine",
    "Bone Disorders",
  ];

  // Social media
  const socials = [
    // { name: "Phone", icon: "phone", url: "tel:+918837667062" },
  // { name: "Location", icon: "location", url: "https://maps.app.goo.gl/X3u7poRoyjuLQEzi8?g_st=aw" },
  { name: "Email", icon: "email", url: "mailto:drnishantverma422@gmail.com" },
  { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/orthodr.nishant/" },
  { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/profile.php?id=61588053463769" },
  { name: "YouTube", icon: "youtube", url: "https://youtube.com/@nishantverma36?si=YEkCbCO9WhQvDRDT" }
  ];
  

  const handleScroll = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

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

        /* ────────────────────────────────────────
           FOOTER CONTAINER
        ──────────────────────────────────────── */
        .footer {
          background: var(--white);
          border-top: 1px solid var(--primary-border);
          margin-top: 5rem;
          position: relative;
          overflow: hidden;
        }

        /* Subtle background texture */
        .footer::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(var(--primary-border) 1px, transparent 1px),
            linear-gradient(90deg, var(--primary-border) 1px, transparent 1px);
          background-size: 40px 40px;
          opacity: 0.3;
          pointer-events: none;
          z-index: 0;
        }

        .footer-content {
          position: relative;
          z-index: 1;
          max-width: 1400px;
          margin: 0 auto;
          padding: clamp(3rem, 6vw, 5rem) clamp(2rem, 5vw, 5rem);
        }

        /* ────────────────────────────────────────
           FOOTER GRID — DESKTOP
        ──────────────────────────────────────── */
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1.2fr 1.2fr 1.2fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        /* ── ABOUT SECTION (Left) ── */
        .footer-section-about {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s;
        }
        .footer-section-about.in { opacity: 1; transform: none; }

        .footer-brand {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
          margin-bottom: 0.5rem;
        }

        .footer-brand span { color: var(--primary); }

        .footer-tagline {
          font-size: 0.9rem;
          line-height: 1.6;
          color: var(--ink-soft);
          max-width: 280px;
        }

        .footer-socials {
          display: flex;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .social-link {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--primary-muted);
          border: 1px solid var(--primary-border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .social-link:hover {
          background: var(--primary);
          color: var(--white);
          transform: translateY(-2px);
          box-shadow: 0 8px 16px rgba(45, 140, 127, 0.25);
        }

        /* ── NAVIGATION SECTIONS ── */
        .footer-section {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .footer-section-nav { transition-delay: 0.2s; }
        .footer-section-nav.in { opacity: 1; transform: none; }

        .footer-section-services { transition-delay: 0.3s; }
        .footer-section-services.in { opacity: 1; transform: none; }

        .footer-section-expertise { transition-delay: 0.4s; }
        .footer-section-expertise.in { opacity: 1; transform: none; }

        .footer-section-contact { transition-delay: 0.5s; }
        .footer-section-contact.in { opacity: 1; transform: none; }

        .footer-section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--ink);
          letter-spacing: 0.02em;
          text-transform: uppercase;
          margin-bottom: 1.2rem;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .footer-section-title::before {
          content: '';
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: var(--primary);
        }

        .footer-link {
          display: block;
          font-size: 0.85rem;
          color: var(--ink-soft);
          text-decoration: none;
          margin-bottom: 0.75rem;
          position: relative;
          transition: color 0.3s ease;
          cursor: pointer;
        }

        .footer-link:hover {
          color: var(--primary);
        }

        .footer-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: width 0.3s ease;
        }

        .footer-link:hover::after {
          width: 100%;
        }

        /* ────────────────────────────────────────
           CONTACT SECTION
        ──────────────────────────────────────── */
        .footer-contact-item {
          margin-bottom: 1rem;
        }

        .footer-contact-label {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--primary);
          margin-bottom: 0.4rem;
        }

        .footer-contact-value {
          font-size: 0.85rem;
          color: var(--ink);
          font-weight: 500;
        }

        .footer-contact-value a {
          color: var(--ink);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-contact-value a:hover {
          color: var(--primary);
        }

        /* ────────────────────────────────────────
           DIVIDER & BOTTOM BAR
        ──────────────────────────────────────── */
        .footer-divider {
          height: 1px;
          background: var(--primary-border);
          margin-bottom: 2rem;
          opacity: 0;
          transform: scaleX(0);
          transform-origin: left;
          transition: opacity 0.7s ease 0.55s, transform 0.7s ease 0.55s;
        }
        .footer-divider.in {
          opacity: 1;
          transform: scaleX(1);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.7s ease 0.65s, transform 0.7s ease 0.65s;
        }
        .footer-bottom.in { opacity: 1; transform: none; }

        .footer-copyright {
          font-size: 0.8rem;
          color: var(--ink-soft);
          letter-spacing: 0.01em;
        }

        .footer-legal {
          display: flex;
          gap: 2rem;
        }

        .footer-legal-link {
          font-size: 0.8rem;
          color: var(--ink-soft);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-legal-link:hover {
          color: var(--primary);
        }

        /* ────────────────────────────────────────
           MOBILE RESPONSIVE
        ──────────────────────────────────────── */
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1.5fr 1fr 1fr 1fr;
            gap: 2.5rem;
          }
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }

          .footer-section-about {
            grid-column: 1 / -1;
            border-bottom: 1px solid var(--primary-border);
            padding-bottom: 2rem;
            margin-bottom: 0.5rem;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 1.5rem;
            align-items: flex-start;
          }

          .footer-legal {
            flex-direction: column;
            gap: 0.8rem;
          }
        }

        @media (max-width: 540px) {
          .footer-content {
            padding: clamp(2rem, 4vw, 3rem) clamp(1.5rem, 4vw, 2rem);
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .footer-section-about {
            grid-column: 1;
            border-bottom: 1px solid var(--primary-border);
            padding-bottom: 1.5rem;
            margin-bottom: 0.5rem;
          }

          /* Hide some sections on mobile */
          .footer-section-nav,
          .footer-section-expertise {
            display: none;
          }

          .footer-section-title {
            font-size: 0.85rem;
            margin-bottom: 1rem;
          }

          .footer-link {
            font-size: 0.8rem;
            margin-bottom: 0.65rem;
          }

          .footer-bottom {
            border-top: 1px solid var(--primary-border);
            padding-top: 1.5rem;
            margin-top: 1.5rem;
          }

          .footer-copyright {
            font-size: 0.75rem;
            order: 2;
          }

          .footer-legal {
            order: 1;
            margin-bottom: 1rem;
          }

          .footer-legal-link {
            font-size: 0.75rem;
          }

          .footer-socials {
            gap: 0.8rem;
          }

          .social-link {
            width: 32px;
            height: 32px;
            font-size: 0.75rem;
          }
        }

        /* Tablet optimized */
        @media (max-width: 900px) and (min-width: 769px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr 1fr;
          }

          .footer-section-about {
            grid-column: 1 / -1;
            border-bottom: 1px solid var(--primary-border);
            padding-bottom: 2rem;
            margin-bottom: 1rem;
          }
        }

        /* Smooth scroll behavior */
        html {
          scroll-behavior: smooth;
        }

        /* Animations on scroll */
        @media (prefers-reduced-motion: no-preference) {
          * {
            scroll-behavior: smooth;
          }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-content">
          {/* Main footer grid */}
          <div className="footer-grid">
            
            {/* About / Brand Section */}
            <div className={`footer-section-about${visible ? " in" : ""}`}>
              <div>
                <h3 className="footer-brand">
                  Dr. Nishant <span>Verma</span>
                </h3>
                <p className="footer-tagline">
                  Consultant Orthopaedic Surgeon specializing in joint replacement, arthroscopy, and trauma reconstruction. Expert care with 10+ years of experience.
                </p>
              </div>
              
              <div className="footer-socials">
  {socials.map((social) => (
    <a
      key={social.name}
      href={social.url}
      className="social-link"
      title={social.name}
      aria-label={social.name}
      target="_blank"
      rel="noopener noreferrer"
    >
      {social.icon === "instagram" && <FaInstagram />}
      {social.icon === "facebook" && <FaFacebookF />}
      {social.icon === "youtube" && <FaYoutube />}
      {social.icon === "phone" && <FaPhone />}
      {social.icon === "location" && <FaLocationArrow />}
      {social.icon === "email" && <FaMailBulk />}
    </a>
  ))}
</div>
            </div>

            {/* Navigation Section */}
            <div className={`footer-section footer-section-nav${visible ? " in" : ""}`}>
              <h4 className="footer-section-title">Navigate</h4>
              {sections.map((section) => (
                <a
                  key={section.id}
                  className="footer-link"
                  onClick={() => handleScroll(section.id)}
                >
                  {section.label}
                </a>
              ))}
            </div>

            {/* Services Section */}
            <div className={`footer-section footer-section-services${visible ? " in" : ""}`}>
              <h4 className="footer-section-title">Services</h4>
              {services.map((service) => (
                <div key={service} className="footer-link">
                  {service}
                </div>
              ))}
            </div>

            {/* Expertise Section */}
            <div className={`footer-section footer-section-expertise${visible ? " in" : ""}`}>
              <h4 className="footer-section-title">Expertise</h4>
              {expertise.slice(0, 4).map((item) => (
                <div key={item} className="footer-link">
                  {item}
                </div>
              ))}
            </div>

            {/* Contact Section */}
            <div className={`footer-section footer-section-contact${visible ? " in" : ""}`}>
              <h4 className="footer-section-title">Contact</h4>
              
              <div className="footer-contact-item">
                <div className="footer-contact-label">Phone</div>
                <div className="footer-contact-value">
                  <a href="tel:+918837667062">+91 8837 667062</a>
                </div>
              </div>

              <div className="footer-contact-item">
                <div className="footer-contact-label">Location</div>
                <div className="footer-contact-value">
                  Sarovdya Hospital<br />Hisar, Haryana
                </div>
              </div>

              <div className="footer-contact-item">
                <div className="footer-contact-label">Hours</div>
                <div className="footer-contact-value">
                  Mon - Sat<br />9:00 AM - 6:00 PM
                </div>
              </div>
            </div>

          </div>

          {/* Divider */}
          <div className={`footer-divider${visible ? " in" : ""}`} />

          {/* Bottom bar */}
          <div className={`footer-bottom${visible ? " in" : ""}`}>
            <div className="footer-copyright">
              © {currentYear} Dr. Nishant Verma. All rights reserved.
            </div>
            <div className="footer-legal">
              <a href="#privacy" className="footer-legal-link">Privacy Policy</a>
              <a href="#terms" className="footer-legal-link">Terms of Service</a>
              <a href="#disclaimer" className="footer-legal-link">Medical Disclaimer</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}