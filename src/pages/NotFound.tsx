import { ArrowRight, Clock3, Phone, ShieldCheck } from "lucide-react";
import {
  MobileCallBar,
  SiteFooter,
  SiteHeader,
} from "@/components/feature/SiteChrome";

const PHONE_DISPLAY = "(518) 461-3771";
const PHONE_LINK = "tel:+15184613771";

const destinations = [
  {
    href: "/",
    label: "Home",
    text: "Additions, kitchen remodels and bathroom remodels across New York's Capital Region.",
  },
  {
    href: "/services",
    label: "Our services",
    text: "Residential, commercial, renovations, remodeling and project management in one place.",
  },
  {
    href: "/kitchen-remodeling-rotterdam-ny",
    label: "Kitchen remodeling",
    text: "Cabinetry, countertops, tile, flooring and lighting for kitchens in Rotterdam.",
  },
  {
    href: "/bathroom-remodeling-schenectady-ny",
    label: "Bathroom remodeling Albany",
    text: "Full bath renovations, tub-to-shower conversions and tile work in Albany.",
  },
  {
    href: "/residential-renovations-capital-region-ny",
    label: "Home additions",
    text: "More room without moving house, planned to meet the existing structure cleanly.",
  },
  {
    href: "/commercial-renovations-albany-ny",
    label: "Commercial renovations",
    text: "Tenant fit-outs, office and retail renovations scheduled around your business.",
  },
  {
    href: "/deck-building-albany-ny",
    label: "Deck building",
    text: "Composite and pressure-treated decks, railings, stairs and porch rebuilds.",
  },
  {
    href: "/gallery",
    label: "Project gallery",
    text: "Photos of finished kitchens, bathrooms, decks and additions in the Capital Region.",
  },
  {
    href: "/blog",
    label: "Blog",
    text: "Cost guides and planning advice for Capital Region homeowners and business owners.",
  },
];

export default function NotFound() {
  return (
    <div className="site-shell">
      <SiteHeader />

      <main id="top">
        <section className="blog-hero">
          <div className="blog-hero__grain" aria-hidden="true" />
          <div className="container blog-hero__inner">
            <nav className="blog-breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span> / </span>
              <span>Page not found</span>
            </nav>
            <h1 className="blog-hero__title">That page isn&apos;t here.</h1>
            <p className="blog-hero__lede">
              The address may be old, or a letter in it may be off. Everything we build is still
              reachable from here — and if you were looking for something specific, one call gets you
              a person.
            </p>
            <div className="blog-meta">
              <span>Error 404</span>
              <span>
                <ShieldCheck className="h-4 w-4" /> Licensed &amp; insured
              </span>
              <span>
                <Clock3 className="h-4 w-4" /> Free estimates
              </span>
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "var(--white)" }}>
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <div className="section-label">
                  <span className="section-label__line" /> Where to go from here
                </div>
                <h2>Pick the page you were after.</h2>
              </div>
              <p>
                These are the main pages on this site. Same crew, same standard, across Albany,
                Rensselaer, Saratoga and Schenectady counties.
              </p>
            </div>
            <div className="service-page-grid">
              {destinations.map((destination) => (
                <a className="service-page-card" href={destination.href} key={destination.href}>
                  <span className="service-page-card__tag">RDP Construction</span>
                  <h3 className="service-page-card__title">{destination.label}</h3>
                  <p>{destination.text}</p>
                  <span className="service-page-card__more">
                    Open page <ArrowRight />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Can&apos;t find what you need?</h2>
            <p>Tell us what you were looking for and we&apos;ll point you to it — or price your project.</p>
            <div className="gallery-cta__actions">
              <a href={PHONE_LINK} className="button button--yellow whitespace-nowrap">
                <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
              </a>
              <a href="/#quote" className="button button--dark whitespace-nowrap">
                Get a free estimate <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileCallBar />
    </div>
  );
}