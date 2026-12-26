import { useEffect, useMemo, useState } from "react";
import { absoluteUrl } from "@/seo/routeMeta";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ClipboardList,
  Clock3,
  Hammer,
  HardHat,
  Home as HomeIcon,
  Landmark,
  Menu,
  PaintRoller,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const PHONE_DISPLAY = "(518) 461-3771";
const PHONE_LINK = "tel:+15184613771";
const FINANCING_URL = "https://www.hfsfinancial.net/promo/6a73582f90c9b175582fe21c";

const logoUrl =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/522677e5-bfcd-4eca-95ee-969ec16f94fb_compressed_logo-274.webp";

const socialLinks = {
  instagram: "https://www.instagram.com/rdpcc/",
  facebook: "https://www.facebook.com/profile.php?id=61592790172179",
};

const coreScopes = [
  {
    tag: "Kitchen remodeling",
    title: "Kitchens",
    text: "Cabinetry, countertops, backsplash, flooring and lighting handled as one scope, in an order that keeps the seams where they belong.",
    image: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp",
    alt: "Kitchen remodel in progress with white shaker cabinets, black granite countertops and new wood-look flooring",
    href: "/kitchen-remodeling-rotterdam-ny",
    label: "Kitchen remodeling in Rotterdam, NY",
  },
  {
    tag: "Bathroom remodeling",
    title: "Bathrooms",
    text: "Waterproofing and slope set before tile, then tile, glass, fixtures and ventilation finished as one assembly.",
    image: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/c80f55ec-2495-4479-b3af-bd9532b4f891_compressed_b48d34ca-7bd1-40d1-bdbc-57a832307287_compressed_image000001-4-opt.webp",
    alt: "Frameless glass shower enclosure with matte black hardware and large-format tile surround",
    href: "/bathroom-remodeling-schenectady-ny",
    label: "Bathroom remodeling in Schenectady, NY",
  },
  {
    tag: "Home additions",
    title: "Home additions",
    text: "More room without moving house — planned so the new space meets the existing roof, walls and floor cleanly.",
    image: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/27051f3b-b50d-4437-9bfe-a758d3421c14_compressed_a0d1e73e-0fff-4448-8014-2124134cb466_compressed_image000009-2-opt.webp",
    alt: "Home addition with a full window-wall sunroom and gray siding installed by RDP Construction",
    href: "/residential-renovations-capital-region-ny",
    label: "Residential renovations, Capital Region",
  },
];

const TITLE = "Our Services | RDP Construction Company | Albany & Capital Region NY";
const DESCRIPTION =
  "Explore RDP Construction Company's full range of services — residential construction, commercial construction, home renovations, remodeling, and construction project management across New York's Capital Region. Licensed and insured.";

const services = [
  {
    number: "01",
    eyebrow: "New builds & additions",
    icon: HomeIcon,
    title: "Residential Construction",
    description:
      "From the ground up or the walls out, we build homes that fit how you actually live. RDP Construction handles every phase of residential construction with expert planning, premium materials, and meticulous craftsmanship across the Capital Region.",
    image:
      "https://readdy.ai/api/search-image?query=Newly%20constructed%20modern%20residential%20home%20exterior%20with%20warm%20fiber%20cement%20siding%20white%20trim%20and%20black%20frame%20windows%20a%20fresh%20concrete%20walkway%20leading%20to%20the%20front%20door%20professional%20landscaping%20with%20ornamental%20grasses%20bright%20natural%20daylight%20editorial%20architectural%20photography%20clean%20composition%20high%20detail&width=1200&height=800&seq=services-residential-01&orientation=landscape",
    items: [
      { name: "Custom home building", text: "Full new construction tailored to your lot, budget, and vision." },
      { name: "Additions & extensions", text: "Grow your home with seamless room additions and bump-outs." },
      { name: "Garages & accessory builds", text: "Attached or detached garages and ADU-style structures." },
      { name: "Structural & foundation work", text: "Framing, footings, and structural upgrades done right." },
    ],
  },
  {
    number: "02",
    eyebrow: "Commercial & business",
    icon: Building2,
    title: "Commercial Construction",
    description:
      "Businesses across Albany, Troy, and Saratoga trust RDP Construction for clean, on-schedule commercial builds. We keep your doors open, your timeline tight, and your space looking professional — from first layout to final walkthrough.",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/55bb5c5a-7ed0-4810-94a1-ccf15b4d36df_compressed_image000000.webp",
    items: [
      { name: "Tenant fit-outs", text: "Turnkey office, retail, and restaurant build-outs.", href: "/commercial-renovations-albany-ny" },
      { name: "Office & retail construction", text: "Functional, code-compliant commercial spaces." },
      { name: "Commercial renovations", text: "Refresh or reconfigure existing commercial interiors.", href: "/commercial-renovations-albany-ny" },
      { name: "Facility construction", text: "Additions, upgrades, and structural commercial work." },
    ],
  },
  {
    number: "03",
    eyebrow: "Renovation",
    icon: Hammer,
    title: "Home Renovations",
    description:
      "Older Capital Region homes are full of potential — and sometimes a few surprises. Our renovation team brings outdated spaces back to life with modern layouts, updated systems, and finishes that honor the character of your home.",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/f36929a3-10e5-4c0f-bcd7-d3e0149f12dd_compressed_07d466b4-2971-4153-b1e6-2e8b3093e8a8_compressed_image000003-2-opt.webp",
    items: [
      { name: "Kitchen renovations", text: "Complete kitchen rebuilds from layout to lighting.", href: "/kitchen-remodeling-rotterdam-ny" },
      { name: "Bathroom renovations", text: "Full bath updates with modern fixtures and tile.", href: "/bathroom-remodeling-schenectady-ny" },
      { name: "Basement finishing", text: "Turn unused space into livable, finished square footage." },
      { name: "Whole-home renovations", text: "Top-to-bottom transformation of older properties.", href: "/residential-renovations-capital-region-ny" },
    ],
  },
  {
    number: "04",
    eyebrow: "Remodeling",
    icon: PaintRoller,
    title: "Remodeling & Finishes",
    description:
      "Not every project needs a full gut. RDP Construction delivers high-impact remodeling — kitchens, baths, doors, windows, decks, and fine finishes — that elevate your space without the disruption of a complete rebuild.",
    image:
      "https://readdy.ai/api/search-image?query=Elegant%20remodeled%20kitchen%20with%20white%20shaker%20cabinets%20quartz%20countertops%20a%20warm%20wood%20island%20and%20brushed%20brass%20hardware%20bright%20natural%20light%20from%20a%20large%20window%20wide%20plank%20hardwood%20floors%20editorial%20interior%20photography%20clean%20warm%20neutral%20tones%20high%20detail&width=1200&height=800&seq=services-remodeling-04&orientation=landscape",
    items: [
      { name: "Kitchen & bath remodeling", text: "Fresh cabinets, counters, tile, and fixtures." },
      { name: "Doors, windows & trim", text: "Energy-efficient upgrades and custom millwork." },
      { name: "Decks, patios & outdoor living", text: "Custom decks, paver patios, railings, and fencing.", href: "/deck-building-albany-ny" },
      { name: "Interior finishes", text: "Flooring, paint, wainscoting, and fine detail work." },
    ],
  },
  {
    number: "05",
    eyebrow: "Planning & oversight",
    icon: ClipboardList,
    title: "Project Management",
    description:
      "Great construction is as much about coordination as it is about craftsmanship. RDP Construction provides end-to-end project management — scheduling, budgeting, and supervision — so your project stays on track, on budget, and stress-free.",
    image:
      "https://readdy.ai/api/search-image?query=Construction%20site%20project%20manager%20in%20a%20hard%20hat%20reviewing%20architectural%20blueprints%20and%20a%20tablet%20on%20a%20job%20site%20with%20wood%20framing%20and%20building%20materials%20in%20the%20background%20bright%20natural%20daylight%20professional%20editorial%20photography%20clean%20composition%20high%20detail&width=1200&height=800&seq=services-project-management-05&orientation=landscape",
    items: [
      { name: "Construction supervision", text: "A dedicated manager overseeing every trade on site." },
      { name: "Scheduling & coordination", text: "Trades lined up so your timeline stays on track." },
      { name: "Budget management", text: "Transparent costs with no surprise change orders." },
      { name: "Facility maintenance", text: "Ongoing oversight for commercial and residential properties." },
    ],
  },
];

const whyChoose = [
  {
    icon: ShieldCheck,
    title: "Licensed & insured",
    text: "Fully licensed and insured for your peace of mind on every residential and commercial project.",
  },
  {
    icon: Sparkles,
    title: "Premium craftsmanship",
    text: "Decades of combined experience and a meticulous eye for detail on every finish.",
  },
  {
    icon: Clock3,
    title: "On-time completion",
    text: "Clear schedules and honest timelines, so you know exactly what to expect and when.",
  },
  {
    icon: HardHat,
    title: "Free estimates",
    text: "No-pressure quotes and expert guidance before you commit a single dollar.",
  },
];

const additionalServices = [
  "Kitchen remodels",
  "Bath renovations",
  "Door installation",
  "Window replacement",
  "Custom trim",
  "Deck building",
  "Paver patios",
  "Vinyl railings",
  "Fencing",
  "Porch repairs",
  "Siding",
  "Interior finishes",
  "Basement finishing",
  "Drywall & framing",
  "Flooring",
  "Accessory structures",
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function Services() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigation = useMemo(
    () => [
      ["Home", "/"],
      ["Services", "/services"],
      ["Work", "/#work"],
      ["Gallery", "/gallery"],
      ["Blog", "/blog"],
      ["Process", "/#process"],
      ["Contact", "/#quote"],
    ],
    []
  );

  return (
    <div className="site-shell">
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "RDP Construction Company Services",
          "serviceType": "Construction and Remodeling",
          "description": DESCRIPTION,
          "url": absoluteUrl("/services"),
          "provider": {
            "@type": "LocalBusiness",
            "name": "RDP Construction Company",
            "telephone": "+1-518-461-3771",
            "email": "rdpcc123@gmail.com",
            "areaServed": "New York's Capital Region",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Capital Region",
              "addressRegion": "NY",
              "addressCountry": "US"
            }
          },
          "areaServed": ["Albany County", "Rensselaer County", "Saratoga County", "Schenectady County"],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Construction & Remodeling Services",
            "itemListElement": services.map((service) => ({
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": service.title,
                "description": service.description
              }
            }))
          }
        })}
      </script>

      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <p><BadgeCheck className="h-4 w-4" /> Fully licensed &amp; insured</p>
          <p className="utility-bar__area">Capital Region <span /> Albany <span /> Saratoga</p>
          <a href={PHONE_LINK}><Phone className="h-4 w-4" /> {PHONE_DISPLAY}</a>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
        <div className="container site-header__inner">
          <a href="/" className="brand" aria-label="RDP Construction Company home">
            <img src={logoUrl} alt="RDP Construction Company" onError={onImgError} decoding="async" />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className={label === "Services" ? "desktop-nav__active" : ""}
              >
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
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <div className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`}>
          <nav className="container" aria-label="Mobile navigation">
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={label === "Services" ? "mobile-nav__active" : ""}
              >
                {label} <ArrowRight className="h-5 w-5" />
              </a>
            ))}
            <a href={PHONE_LINK} onClick={() => setMenuOpen(false)}>Call {PHONE_DISPLAY} <Phone className="h-5 w-5" /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="blog-hero">
          <div className="blog-hero__grain" aria-hidden="true" />
          <div className="container blog-hero__inner">
            <nav className="blog-breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span> / </span>
              <span>Our Services</span>
            </nav>
            <h1 className="blog-hero__title">Our Services</h1>
            <p className="blog-hero__lede">
              Kitchens, bathrooms and home additions are most of what we build — alongside residential
              and commercial construction, remodeling, and project management across New York&apos;s
              Capital Region. Expert planning, premium craftsmanship, and results built to last.
            </p>
            <div className="blog-meta">
              <span><Check className="h-4 w-4" /> {services.length} core services</span>
              <span><ShieldCheck className="h-4 w-4" /> Licensed &amp; insured</span>
              <span><Clock3 className="h-4 w-4" /> Free estimates</span>
            </div>
          </div>
        </section>

        <section className="scope-lead-section section">
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <div className="section-label">
                  <span className="section-label__line" /> Where most projects start
                </div>
                <h2>Kitchens, bathrooms and home additions.</h2>
              </div>
              <p>
                These three come up more than anything else, so each has its own page: what the scope
                covers, what shapes the estimate, and which questions to ask before you commit.
              </p>
            </div>
            <div className="scope-lead">
              {coreScopes.map((scope) => (
                <a className="scope-lead__card" href={scope.href} key={scope.title}>
                  <div className="scope-lead__media">
                    <img src={scope.image} alt={scope.alt} onError={onImgError} decoding="async" />
                  </div>
                  <div className="scope-lead__body">
                    <span className="scope-lead__tag">{scope.tag}</span>
                    <h3>{scope.title}</h3>
                    <p>{scope.text}</p>
                    <span className="scope-lead__more">{scope.label} <ArrowRight className="h-4 w-4" /></span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="service-detail section">
          <div className="container">
            <div className="service-detail__intro">
              <div>
                <div className="section-label">
                  <span className="section-label__line" /> What we build
                </div>
                <h2>Every project, one accountable team.</h2>
              </div>
              <p>
                Whether it&apos;s a custom home, a commercial build-out, or a kitchen that finally works
                for your family, RDP Construction Company delivers the full spectrum of construction
                and remodeling services — with transparent pricing and a crew that treats your property
                like their own.
              </p>
            </div>

            <div className="service-stack">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <article
                    className={`service-detail-row ${index % 2 ? "service-detail-row--reverse" : ""}`}
                    key={service.title}
                  >
                    <div className="service-detail-row__copy">
                      <span className="work-ticket">Service {service.number} / {service.eyebrow}</span>
                      <h2>{service.title}</h2>
                      <p>{service.description}</p>
                      <div className="service-detail-row__items">
                        {service.items.map((item) => {
                          const itemHref = "href" in item ? (item as { href?: string }).href : undefined;
                          return (
                            <div className="service-detail-row__item" key={item.name}>
                              <h3>
                                {itemHref ? (
                                  <a href={itemHref} className="service-detail-row__item-link">{item.name}</a>
                                ) : (
                                  item.name
                                )}
                              </h3>
                              <p>{item.text}</p>
                            </div>
                          );
                        })}
                      </div>
                      <a href="/#quote" className="button button--dark whitespace-nowrap">
                        Get a quote <ArrowRight className="h-5 w-5" />
                      </a>
                    </div>
                    <div className="service-detail-row__media">
                      <img src={service.image} alt={`${service.title} by RDP Construction Company in the Capital Region, NY`} onError={onImgError} decoding="async" />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "var(--paper)" }}>
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <div className="section-label">
                  <span className="section-label__line" /> By project and town
                </div>
                <h2>Service pages, built around one scope at a time.</h2>
              </div>
              <p>
                Each of these pages goes deeper on a single scope — what it covers, what shapes the
                estimate, and which questions to ask before you commit. Same crew, same standard.
              </p>
            </div>
            <div className="service-page-grid">
              {[
                {
                  href: "/kitchen-remodeling-rotterdam-ny",
                  label: "Kitchen remodeling Rotterdam, NY",
                  text: "Cabinetry, countertops, tile, flooring and lighting for kitchens in Rotterdam and Schenectady County.",
                },
                {
                  href: "/bathroom-remodeling-schenectady-ny",
                  label: "Bathroom remodeling Schenectady, NY",
                  text: "Full bath renovations, tub-to-shower conversions and focused updates where the layout already works.",
                },
                {
                  href: "/residential-renovations-capital-region-ny",
                  label: "Residential renovations, Capital Region",
                  text: "Whole-home remodels, basement finishing, additions and interior millwork across the four counties.",
                },
                {
                  href: "/commercial-renovations-albany-ny",
                  label: "Commercial renovations Albany, NY",
                  text: "Tenant fit-outs, office and retail renovations, and facility upgrades scheduled around your business.",
                },
              ].map((page) => (
                <a className="service-page-card" href={page.href} key={page.href}>
                  <span className="service-page-card__tag">Service page</span>
                  <h3 className="service-page-card__title">{page.label}</h3>
                  <p>{page.text}</p>
                  <span className="service-page-card__more">Open page <ArrowRight /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="services-why section">
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <div className="section-label">
                  <span className="section-label__line" /> Why RDP Construction
                </div>
                <h2 style={{ color: "#fff" }}>Built different. Built right.</h2>
              </div>
              <p style={{ color: "#c5d0c8" }}>
                We&apos;re a Capital Region contractor that shows up, communicates, and delivers — from the
                first call to the final walkthrough.
              </p>
            </div>
            <div className="services-why__grid">
              {whyChoose.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="services-why__card" key={item.title}>
                    <Icon />
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="service-area section" id="service-area">
          <div className="container service-area__grid">
            <div className="service-area__copy">
              <div className="section-label">
                <span className="section-label__line" /> Service area
              </div>
              <h2>Capital Region.<br />One trusted call.</h2>
              <p>
                Serving residential and commercial clients across Albany, Rensselaer, Saratoga, and
                Schenectady counties. Not sure if your town is covered? Call and ask.
              </p>
              <a href={PHONE_LINK} className="text-link text-link--dark">Check your location <ArrowRight /></a>
            </div>
            <div className="service-area__map" aria-label="Stylized service area showing Capital Region counties">
              <div className="map-lines" aria-hidden="true" />
              <div className="map-county map-county--dutchess"><span>Saratoga</span><small>County</small></div>
              <div className="map-county map-county--putnam"><span>Albany</span><small>County</small></div>
              <div className="map-county map-county--westchester"><span>Rensselaer</span><small>County</small></div>
              <HardHat className="map-mark" />
            </div>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Ready to start your project?</h2>
            <p>Get a free, no-pressure estimate and expert guidance from our Capital Region team.</p>
            <div className="gallery-cta__actions">
              <a href={PHONE_LINK} className="button button--yellow whitespace-nowrap">
                <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
              </a>
              <a href="/#quote" className="button button--dark whitespace-nowrap">
                Get a free estimate <ArrowRight className="h-5 w-5" />
              </a>
              <a href={FINANCING_URL} target="_blank" rel="noopener noreferrer" className="button button--yellow whitespace-nowrap">
                <Landmark className="h-5 w-5" /> Financing available
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__top">
          <div className="site-footer__brand">
            <img src={logoUrl} alt="RDP Construction Company" onError={onImgError} decoding="async" />
            <p>Expert residential renovations, kitchen and bath remodels, custom decks, patios, and outdoor living across New York&apos;s Capital Region.</p>
          </div>
          <div>
            <h3>Services</h3>
            <a href="/kitchen-remodeling-rotterdam-ny">Kitchen remodeling Rotterdam</a>
            <a href="/bathroom-remodeling-schenectady-ny">Bathroom remodeling Schenectady</a>
            <a href="/residential-renovations-capital-region-ny">Residential renovations</a>
            <a href="/commercial-renovations-albany-ny">Commercial renovations Albany</a>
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
            <a href="/#quote">Contact us <ArrowRight className="h-4 w-4" /></a>
            <a href="https://app.nocoos.com/signin?redirect=/project" target="_blank" rel="noopener noreferrer nofollow">Admin log in <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="container site-footer__bottom">
          <p>&copy; {new Date().getFullYear()} RDP Construction Company</p>
          <p>Fully licensed &amp; insured &middot; Residential &amp; commercial</p>
          <div>
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><i className="ri-instagram-line" /></a>
            <a href={socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
          </div>
        </div>
        <div className="container site-footer__credit">
          <a href="https://nocoos.com/" target="_blank" rel="noopener noreferrer nofollow">Built by <strong>NOCO OS</strong></a>
        </div>
      </footer>

      <div className="mobile-call">
        <a href={PHONE_LINK} className="mobile-call__btn"><Phone className="h-5 w-5" /> <span><small>Free quote</small>Call {PHONE_DISPLAY}</span></a>
        <a href="/#quote" className="mobile-call__btn mobile-call__btn--alt">Get a quote <ArrowRight className="h-4 w-4" /></a>
        <a href="/gallery" className="mobile-call__btn">Gallery <ArrowRight className="h-4 w-4" /></a>
      </div>
    </div>
  );
}