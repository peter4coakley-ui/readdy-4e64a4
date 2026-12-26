import { ArrowRight, BadgeCheck, ChevronRight, Clock3, MapPin, Phone, ShieldCheck } from "lucide-react";
import { absoluteUrl } from "@/seo/routeMeta";
import {
  EstimateCta,
  MobileCallBar,
  RelatedPages,
  SiteFooter,
  SiteHeader,
  onImgError,
} from "@/components/feature/SiteChrome";

const PHONE_DISPLAY = "(518) 461-3771";
const PHONE_LINK = "tel:+15184613771";

const TITLE = "Kitchen Remodeling in Albany & Rotterdam, NY | RDP Construction Company";
const DESCRIPTION =
  "RDP Construction Company provides kitchen remodeling across Albany, Rensselaer, Saratoga and Schenectady counties in New York's Capital Region. Call (518) 461-3771.";
const CANONICAL = absoluteUrl("/kitchen-remodeling-info");

const featuredImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp";

const services = [
  {
    label: "Kitchen remodeling",
    href: "/kitchen-remodeling-rotterdam-ny",
    text: "Cabinet runs, countertops, tile, flooring and lighting planned and finished by one crew.",
  },
  {
    label: "Bathroom remodeling",
    href: "/bathroom-remodeling-schenectady-ny",
    text: "Full bath renovations, tub-to-shower conversions and focused updates with proper waterproofing.",
  },
  {
    label: "Home additions",
    href: "/residential-renovations-capital-region-ny",
    text: "Additions and whole-home renovations that tie into the existing structure cleanly.",
  },
  {
    label: "Basement remodeling",
    href: "/blog/basement-finishing-capital-region",
    text: "Basement finishing for living space, storage and room to grow.",
  },
  {
    label: "Deck building",
    href: "/deck-building-albany-ny",
    text: "Composite and pressure-treated decks, railings, stairs and porch rebuilds.",
  },
  {
    label: "Siding",
    href: "/blog/signs-you-need-new-siding-capital-region",
    text: "Exterior siding replacement and repair for Capital Region homes and buildings.",
  },
  {
    label: "Commercial renovations",
    href: "/commercial-renovations-albany-ny",
    text: "Tenant fit-outs, office and retail remodeling, and facility upgrades.",
  },
];

const counties = [
  {
    name: "Albany County",
    text: "Albany, Colonie, Guilderland, Bethlehem, Watervliet, Cohoes and surrounding towns.",
  },
  {
    name: "Rensselaer County",
    text: "Troy, East Greenbush, North Greenbush, Rensselaer, Schodack and nearby communities.",
  },
  {
    name: "Saratoga County",
    text: "Clifton Park, Halfmoon, Saratoga Springs, Ballston Spa and the surrounding towns.",
  },
  {
    name: "Schenectady County",
    text: "Schenectady, Rotterdam, Niskayuna, Scotia, Glenville and Princetown.",
  },
];

export default function KitchenRemodelingInfo() {
  return (
    <div className="site-shell">
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "RDP Construction Company",
          description: DESCRIPTION,
          url: CANONICAL,
          telephone: "+1-518-461-3771",
          email: "rdpcc123@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "3028 Myrtle Avenue",
            addressLocality: "Rotterdam",
            addressRegion: "NY",
            postalCode: "12306",
            addressCountry: "US",
          },
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "09:00",
            closes: "18:00",
          },
          areaServed: ["Albany County", "Rensselaer County", "Saratoga County", "Schenectady County"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Construction and remodeling services",
            itemListElement: services.map((service) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: service.label,
                description: service.text,
              },
            })),
          },
        })}
      </script>

      <SiteHeader activeLabel="Services" />

      <main>
        <section className="blog-hero">
          <div className="blog-hero__grain" aria-hidden="true" />
          <div className="container blog-hero__inner">
            <nav className="blog-breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <ChevronRight className="h-4 w-4" />
              <a href="/services">Services</a>
              <ChevronRight className="h-4 w-4" />
              <span>Kitchen remodeling information</span>
            </nav>
            <h1 className="blog-hero__title">Kitchen Remodeling in Albany &amp; Rotterdam, NY</h1>
            <p className="blog-hero__lede">
              RDP Construction Company provides kitchen remodeling across Albany, Rensselaer, Saratoga and
              Schenectady counties in New York&apos;s Capital Region. Call{" "}
              <a href={PHONE_LINK} className="hero-phone-link">{PHONE_DISPLAY}</a> to talk about your
              kitchen, or read on for what we build, where we work and how to reach us.
            </p>
            <div className="blog-meta">
              <span><ShieldCheck className="h-4 w-4" /> Licensed &amp; insured</span>
              <span><Clock3 className="h-4 w-4" /> 9 AM&ndash;6 PM, 7 days a week</span>
              <span><MapPin className="h-4 w-4" /> Rotterdam, NY</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img
                src={featuredImage}
                alt="Kitchen remodel with white shaker cabinets and dark granite countertops by RDP Construction Company in the Capital Region"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <h2>Who we are</h2>
                <p className="blog-lead">
                  RDP Construction Company is a licensed and insured construction and remodeling contractor
                  based at 3028 Myrtle Avenue in Rotterdam, New York, serving homeowners and businesses
                  across the Capital Region.
                </p>
                <p>
                  Kitchen remodeling is one of our core services. We handle the whole sequence rather than
                  handing you off between trades: planning and layout, cabinetry, countertops, tile,
                  flooring, lighting, trim and paint. Our crews also build bathroom remodels, home
                  additions, basement remodels, decks, siding and commercial renovations, so a kitchen
                  project that turns into more than a kitchen is still one conversation.
                </p>
                <p>
                  If you want the detail on kitchen work specifically &mdash; what is included, how the
                  order of work runs and what moves a budget &mdash; the{" "}
                  <a href="/kitchen-remodeling-rotterdam-ny">main kitchen remodeling page</a> covers it in
                  full.
                </p>

                <h2>What we build</h2>
                <p>
                  Seven scopes of work, all delivered by the same licensed and insured team, all covered
                  across the four Capital Region counties listed below.
                </p>
                <ul className="blog-list">
                  {services.map((service) => (
                    <li key={service.label}>
                      <strong>
                        <a href={service.href}>{service.label}</a>
                      </strong>{" "}
                      &mdash; {service.text}
                    </li>
                  ))}
                </ul>

                <h2>Where we work</h2>
                <p>
                  We serve Albany, Rensselaer, Saratoga and Schenectady counties. That covers most of the
                  Capital Region, including the cities and towns below.
                </p>
                <div className="blog-costcards">
                  {counties.map((county) => (
                    <div className="blog-costcard" key={county.name}>
                      <span className="blog-costcard__tag">{county.name}</span>
                      <p className="blog-costcard__note">{county.text}</p>
                    </div>
                  ))}
                </div>
                <p>
                  Not sure whether your address falls inside that area? Call{" "}
                  <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> and ask. If you are too far out we will say so
                  directly rather than waste your time.
                </p>

                <h2>Hours and location</h2>
                <ul className="blog-list">
                  <li>
                    <strong>Hours:</strong> 9 AM&ndash;6 PM, 7 days a week.
                  </li>
                  <li>
                    <strong>Phone:</strong> <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>
                  </li>
                  <li>
                    <strong>Email:</strong> <a href="mailto:rdpcc123@gmail.com">rdpcc123@gmail.com</a>
                  </li>
                  <li>
                    <strong>Address:</strong> 3028 Myrtle Avenue, Rotterdam, NY 12306.
                  </li>
                </ul>
                <p>
                  Estimates are free. You can call during the hours above, send the details through the{" "}
                  <a href="/#quote">free estimate form</a> at any time, and we will come back to you with a
                  time to visit and measure.
                </p>

                <h2>Start with the kitchen page</h2>
                <p>
                  If kitchen remodeling is what you are planning, go straight to our{" "}
                  <a href="/kitchen-remodeling-rotterdam-ny">kitchen remodeling page</a> for the scope,
                  the sequence of work and the questions homeowners ask most. From there you can also
                  browse finished rooms in the <a href="/gallery">project gallery</a>, or read the{" "}
                  <a href="/blog/kitchen-remodel-cost-capital-region-ny">
                    kitchen remodel cost guide for the Capital Region
                  </a>{" "}
                  before you call.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="section" style={{ background: "var(--paper)" }}>
          <div className="container" style={{ maxWidth: 780 }}>
            <div className="section-label">
              <span className="section-label__line" /> Kitchen remodeling
            </div>
            <h2 style={{ margin: "1.1rem 0 1rem", fontSize: "clamp(1.9rem, 4vw, 3rem)" }}>
              See the full kitchen remodeling page
            </h2>
            <p style={{ color: "var(--gray)", fontSize: "1.05rem", lineHeight: 1.8 }}>
              Scope, building sequence, materials and the questions we get asked most &mdash; all in one
              place. Then call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> to set up a free estimate, or{" "}
              <a href="/#quote">request one through the site</a>.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a href="/kitchen-remodeling-rotterdam-ny" className="button button--dark whitespace-nowrap">
                Main kitchen remodeling page <ArrowRight className="h-5 w-5" />
              </a>
              <a href={PHONE_LINK} className="button button--yellow whitespace-nowrap">
                <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        <RelatedPages
          title="More from RDP Construction"
          links={[
            {
              href: "/kitchen-remodeling-rotterdam-ny",
              label: "Kitchen remodeling in Rotterdam, NY",
              text: "Layout, cabinetry, countertops, tile and lighting handled by one licensed and insured crew.",
            },
            {
              href: "/services",
              label: "All RDP Construction services",
              text: "Residential and commercial construction, renovations, remodeling and project management.",
            },
            {
              href: "/gallery",
              label: "Project gallery",
              text: "Finished kitchens, baths, decks and interiors from projects across the Capital Region.",
            },
            {
              href: "/blog/kitchen-remodel-cost-capital-region-ny",
              label: "Kitchen remodel cost guide",
              text: "What drives a kitchen renovation budget in Albany, Rotterdam and the wider Capital Region.",
            },
          ]}
        />

        <EstimateCta
          heading="Kitchens in Albany, Rotterdam and across the Capital Region."
          text="Tell us what does not work about your kitchen and we will come measure it, then tell you honestly what it takes."
        />
      </main>

      <SiteFooter />
      <MobileCallBar />
    </div>
  );
}