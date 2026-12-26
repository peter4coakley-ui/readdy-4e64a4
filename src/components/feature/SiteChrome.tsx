import { useEffect, useMemo, useState } from "react";
import { ArrowDownRight, ArrowRight, BadgeCheck, Instagram, Menu, Phone, X } from "lucide-react";

const PHONE_DISPLAY = "(518) 461-3771";
const PHONE_LINK = "tel:+15184613771";

export const logoUrl =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/522677e5-bfcd-4eca-95ee-969ec16f94fb_compressed_logo-274.webp";

export const socialLinks = {
  instagram: "https://www.instagram.com/rdpcc/",
  facebook: "https://www.facebook.com/profile.php?id=61592790172179",
};

export function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

const navigation = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Additions", "/home-additions-capital-region-ny"],
  ["Work", "/#work"],
  ["Gallery", "/gallery"],
  ["Blog", "/blog"],
  ["Process", "/#process"],
  ["Contact", "/#quote"],
];

export function SiteHeader({ activeLabel }: { activeLabel?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const items = useMemo(() => navigation, []);

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <p><BadgeCheck className="h-4 w-4" /> Fully licensed &amp; insured</p>
          <p className="utility-bar__area">Capital Region <span /> Albany <span /> Schenectady</p>
          <a href={PHONE_LINK}><Phone className="h-4 w-4" /> {PHONE_DISPLAY}</a>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
        <div className="container site-header__inner">
          <a href="/" className="brand" aria-label="RDP Construction Company home">
            <img src={logoUrl} alt="RDP Construction Company" onError={onImgError} decoding="async" />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {items.map(([label, href]) => (
              <a key={href} href={href} className={label === activeLabel ? "desktop-nav__active" : ""}>
                {label}
              </a>
            ))}
          </nav>
          <a href={PHONE_LINK} className="button button--dark header-cta whitespace-nowrap">
            <Phone className="h-5 w-5" /> {PHONE_DISPLAY}
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <div
          id="site-mobile-nav"
          className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`}
          aria-hidden={!menuOpen}
        >
          <nav className="container" aria-label="Mobile navigation">
            {items.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={label === activeLabel ? "mobile-nav__active" : ""}
              >
                {label} <ArrowRight className="h-5 w-5" />
              </a>
            ))}
            <a href={PHONE_LINK} onClick={() => setMenuOpen(false)}>Call {PHONE_DISPLAY} <Phone className="h-5 w-5" /></a>
          </nav>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <div className="site-footer__brand">
          <img src={logoUrl} alt="RDP Construction Company" onError={onImgError} decoding="async" />
          <p>
            Expert home and commercial renovations, kitchen and bath remodels, basement finishing, and
            outdoor living across New York&apos;s Capital Region.
          </p>
        </div>
        <div>
          <h3>Services</h3>
          <a href="/home-additions-capital-region-ny">Home additions Capital Region</a>
          <a href="/kitchen-remodeling-rotterdam-ny">Kitchen remodeling Rotterdam</a>
          <a href="/bathroom-remodeling-schenectady-ny">Bathroom remodeling Schenectady</a>
          <a href="/residential-renovations-capital-region-ny">Residential renovations</a>
          <a href="/commercial-renovations-albany-ny">Commercial renovations Albany</a>
          <a href="/bathroom-remodeling-schenectady-ny">Bathroom remodeling Albany</a>
          <a href="/deck-building-albany-ny">Deck building Albany</a>
          <a href="/services">All services</a>
        </div>
        <div>
          <h3>Coverage</h3>
          <span>Albany County</span>
          <span>Rensselaer County</span>
          <span>Saratoga County</span>
          <span>Schenectady County</span>
        </div>
        <div className="site-footer__contact">
          <h3>Get started</h3>
          <a href={PHONE_LINK} className="footer-phone">{PHONE_DISPLAY}</a>
          <a href="/gallery">Project gallery <ArrowRight className="h-4 w-4" /></a>
          <a href="/blog">Blog <ArrowRight className="h-4 w-4" /></a>
          <a href="/#quote">Free estimate <ArrowRight className="h-4 w-4" /></a>
          <a href="https://app.nocoos.com/signin?redirect=/project" target="_blank" rel="noopener noreferrer nofollow">Admin log in <ArrowRight className="h-4 w-4" /></a>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <p>&copy; {new Date().getFullYear()} RDP Construction Company</p>
        <p>Fully licensed &amp; insured &middot; Residential &amp; commercial</p>
        <div>
          <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
        </div>
      </div>
      <div className="container site-footer__credit">
        <a href="https://nocoos.com/" target="_blank" rel="noopener noreferrer nofollow">Built by <strong>NOCO OS</strong></a>
      </div>
    </footer>
  );
}

export function MobileCallBar() {
  return (
    <div className="mobile-call">
      <a href={PHONE_LINK} className="mobile-call__btn"><Phone /> <span>Call now</span></a>
      <a href="/#quote" className="mobile-call__btn mobile-call__btn--alt"><span>Free estimate</span><ArrowDownRight /></a>
    </div>
  );
}

export function EstimateCta({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="gallery-cta section">
      <div className="container gallery-cta__inner">
        <h2>{heading}</h2>
        <p>{text}</p>
        <div className="gallery-cta__actions">
          <a href={PHONE_LINK} className="button button--yellow whitespace-nowrap">
            <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
          </a>
          <a href="/#quote" className="button button--dark whitespace-nowrap">
            Get a free estimate <ArrowRight className="h-5 w-5" />
          </a>
          <a href="/#same-day" className="button button--yellow whitespace-nowrap">
            <ArrowDownRight className="h-5 w-5" /> Same-day estimate
          </a>
        </div>
      </div>
    </section>
  );
}

export function RelatedPages({
  links,
  title = "Related pages",
}: {
  links: { href: string; label: string; text: string }[];
  title?: string;
}) {
  return (
    <section className="section" style={{ background: "var(--white)" }}>
      <div className="container">
        <div className="section-label">
          <span className="section-label__line" /> Keep reading
        </div>
        <h2 style={{ margin: "1.1rem 0 0", fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>{title}</h2>
        <div className="service-page-grid">
          {links.map((link) => (
            <a className="service-page-card" href={link.href} key={link.href}>
              <span className="service-page-card__tag">RDP Construction</span>
              <h3 className="service-page-card__title">{link.label}</h3>
              <p>{link.text}</p>
              <span className="service-page-card__more">Open page <ArrowRight /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}