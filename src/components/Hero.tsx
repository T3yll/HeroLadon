const TikTokIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.88-2.89 2.89 2.89 0 0 1 2.88-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.77 1.52V6.84a4.84 4.84 0 0 1-1.01-.15z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LogoPlaceholder = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="64"
    height="64"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className="hero-logo"
  >
    {/* Placeholder griffin/dragon shape */}
    <path
      d="M32 4L40 16H48L44 24L52 32L44 36L48 48H40L36 56L32 48L28 56L24 48H16L20 36L12 32L20 24L16 16H24L32 4Z"
      fill="#2dd4a8"
    />
    <circle cx="28" cy="22" r="2" fill="#000" />
    <path
      d="M32 28L36 36H28L32 28Z"
      fill="#000"
      opacity="0.3"
    />
  </svg>
);

import { ShineBorder } from "@/components/ui/shine-border";

export default function Hero() {
  return (
    <section className="hero" aria-label="Section principale">
      {/* Shine border (Magic UI) — bordure néon animée */}
      <div className="hero__shine-wrapper">
        <ShineBorder
          duration={14}
          shineColor={["#00e8c4", "#2dd4a8", "#00e8c4"]}
          borderWidth={1}
          className="shine-border pointer-events-none"
        />
      </div>

      {/* Navigation */}
      <nav className="hero__nav" aria-label="Navigation principale">
        <span className="hero__brand">Ladon Agency</span>
        <div className="hero__socials">
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="hero__social-link"
          >
            <TikTokIcon />
          </a>
          <a
            href="https://www.instagram.com/ladon_agency/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hero__social-link"
          >
            <InstagramIcon />
          </a>
        </div>
      </nav>

      {/* Content */}
      <div className="hero__content">
        <LogoPlaceholder />
        <h1 className="hero__title">
          UNE IMAGE
          <br />
          VAUT MILLE MOTS.
          <br />
          CRÉONS LA VÔTRE.
        </h1>
        <a href="#contact" className="hero__cta">
          Discutons <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
