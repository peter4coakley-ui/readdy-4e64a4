import { useEffect, useMemo, useState } from "react";
import { absoluteUrl } from "@/seo/routeMeta";
import {
  ArrowRight,
  BadgeCheck,
  Calendar,
  ChevronDown,
  ChevronRight,
  Clock3,
  Landmark,
  Menu,
  Phone,
  User,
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

const featuredImage =
  "https://readdy.ai/api/search-image?query=Beautifully%20finished%20backyard%20paver%20patio%20with%20a%20natural%20stone%20retaining%20wall%20a%20built-in%20fire%20pit%20and%20comfortable%20outdoor%20seating%20chairs%20surrounded%20by%20lush%20green%20landscaping%20in%20a%20Capital%20Region%20New%20York%20backyard%20warm%20late%20afternoon%20light%20editorial%20architectural%20photography%20clean%20composition%20high%20detail&width=1600&height=1000&seq=patio-installation-cost-1&orientation=landscape";

const inlineImage =
  "https://readdy.ai/api/search-image?query=Contractor%20installing%20concrete%20patio%20pavers%20on%20a%20prepared%20compacted%20gravel%20base%20in%20a%20residential%20backyard%20with%20a%20level%20string%20line%20and%20hand%20tamper%20clearly%20visible%20organized%20job%20site%20warm%20daylight%20natural%20light%20editorial%20construction%20photography%20crisp%20detail&width=1200&height=800&seq=patio-installation-prep-2&orientation=landscape";

const TITLE = "How Much Does a Patio Cost in the Capital Region?";
const DESCRIPTION =
  "How much does a patio cost in the Capital Region? See paver, concrete and stone pricing plus what shapes your quote.";

const patioCards = [
  {
    tag: "Concrete slab",
    value: "$8–$18/sq ft",
    label: "most economical",
    note: "Poured concrete with a broom or stamped finish is the budget-friendly option. Expect added cost for decorative stamps, borders, or a colored finish.",
  },
  {
    tag: "Paver patio",
    value: "$15–$35/sq ft",
    label: "most popular",
    note: "Interlocking concrete pavers are durable, repairable, and come in dozens of styles. They flex with frost, which matters in upstate New York.",
  },
  {
    tag: "Natural stone",
    value: "$25–$50/sq ft",
    label: "premium look",
    note: "Bluestone, flagstone, and travertine give a high-end, one-of-a-kind finish. Heavier material and more skilled labor push the price up.",
  },
  {
    tag: "Patio with wall or fire pit",
    value: "$30–$60/sq ft",
    label: "full outdoor room",
    note: "Adding a retaining wall, seat wall, steps, lighting, or a fire pit turns a patio into an outdoor living space — and adds cost per square foot.",
  },
];

const faqs = [
  {
    q: "How much does a patio cost in the Capital Region?",
    a: "Most Capital Region patios cost between $8 and $35 per square foot depending on the material. A typical 300 square foot paver patio generally lands somewhere between $5,000 and $10,500, while a stamped concrete or natural stone patio runs higher.",
  },
  {
    q: "Are pavers or concrete cheaper for a patio?",
    a: "Poured concrete has the lowest upfront cost, usually $8 to $18 per square foot. Pavers run $15 to $35 per square foot but hold up better through freeze-thaw cycles and are easier to repair, which often makes them the better long-term value in upstate New York.",
  },
  {
    q: "What drives up the cost of a patio installation?",
    a: "The biggest cost drivers are size, site prep and excavation, base material, drainage, and any retaining walls or steps. Sloped yards, poor drainage, and limited equipment access all add labor and material, so a tricky site can cost significantly more than a flat, open backyard.",
  },
  {
    q: "Does a patio add value to my home?",
    a: "Yes. An outdoor living space is one of the highest-return exterior upgrades a Capital Region homeowner can make. Buyers value usable outdoor space, and a well-built patio can return a large share of its cost at resale while giving you years of use before you ever sell.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogPatioCost() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
          "@type": "BlogPosting",
          "headline": "How Much Does a Patio Cost in the Capital Region?",
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-10-13",
          "dateModified": "2026-10-13",
          "mainEntityOfPage": absoluteUrl("/blog/patio-installation-cost"),
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Patio installation costs in the Capital Region, NY"
          },
          "articleBody": "How much does a patio cost in the Capital Region? We break down typical 2026 patio installation costs in New York's Capital Region, the cost difference between concrete, pavers, and natural stone, what drives the price such as size, site prep, drainage, and retaining walls, and how a patio adds usable outdoor living space and home value."
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map((f) => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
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
              <a key={href} href={href}>{label}</a>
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
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label} <ArrowRight className="h-5 w-5" /></a>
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
              <ChevronRight className="h-4 w-4" />
              <a href="/services">Services</a>
              <ChevronRight className="h-4 w-4" />
              <span>Patio cost in the Capital Region</span>
            </nav>
            <h1 className="blog-hero__title">How Much Does a Patio Cost in the Capital Region?</h1>
            <p className="blog-hero__lede">
              Honest 2026 pricing for Albany, Saratoga, Schenectady, and the surrounding Capital
              Region — what concrete, pavers, and natural stone actually cost, what moves the number,
              and how to plan a patio that earns its keep.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Oct 13, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 7 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img src={featuredImage} alt="Finished backyard paver patio with a stone retaining wall and fire pit on a Capital Region, NY property" onError={onImgError} decoding="async" />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  A patio is one of the smartest upgrades a Capital Region homeowner can make — it
                  turns unused backyard into a room you actually live in, and it pays back at resale.
                  But &ldquo;how much does a patio cost?&rdquo; is the question we hear most, and the
                  honest answer depends on what you build it out of. In 2026, most patios around
                  Albany, Saratoga, and Schenectady run <strong>$8 to $35 per square foot</strong>,
                  which puts a typical 300 square foot patio between{" "}
                  <strong>$5,000 and $10,500</strong>. Here&apos;s how that breaks down.
                </p>

                <h2>The Short Answer: Patio Installation Costs in the Capital Region</h2>
                <p>
                  There&apos;s no single price for patio installation in New York&apos;s Capital
                  Region — it comes down to material, size, and how much site work your yard needs. A
                  simple poured concrete pad and a natural stone patio with a seat wall can sit at
                  opposite ends of the same range. The table below reflects real pricing we see on
                  Capital Region projects today.
                </p>
                <p>
                  Our freeze-thaw climate is worth calling out. Upstate New York swings between
                  freezing and thawing all winter, which heaves poorly built patios and cracks rigid
                  slabs. Whatever material you choose, the base and drainage underneath matter as much
                  as the surface on top — and that prep is where cheap quotes quietly cut corners.
                </p>

                <h2>Concrete vs. Pavers vs. Natural Stone</h2>
                <p>
                  The material you choose is the single biggest factor in your patio&apos;s price.
                  Each option has a sweet spot, and the cheapest upfront choice isn&apos;t always the
                  best long-term value in our climate.
                </p>

                <div className="blog-costcards">
                  {patioCards.map((card) => (
                    <div className="blog-costcard" key={card.tag}>
                      <span className="blog-costcard__tag">{card.tag}</span>
                      <strong className="blog-costcard__value">{card.value}</strong>
                      <span className="blog-costcard__label">{card.label}</span>
                      <p className="blog-costcard__note">{card.note}</p>
                    </div>
                  ))}
                </div>

                <p>
                  For most Capital Region homeowners, <strong>pavers hit the sweet spot</strong> — they
                  handle frost better than concrete, can be lifted and reset if they settle, and come
                  in enough styles to match any home. Natural stone is the premium pick when you want a
                  truly one-of-a-kind look, and concrete is the value play when budget is the priority.
                </p>

                <h2>What Drives Your Patio Quote</h2>
                <p>
                  Two patios the same size can price very differently, because a patio is mostly
                  groundwork. A handful of factors decide most of your total.
                </p>

                <h3>Size</h3>
                <p>
                  Price scales with square footage, but not perfectly — a bigger patio costs less per
                  square foot because excavation, equipment setup, and base material are spread over
                  more area. A 200 square foot patio might run $20 to $30 per square foot, while a 400
                  square foot patio could come in closer to $15 to $25.
                </p>

                <h3>Site Prep &amp; Excavation</h3>
                <p>
                  Every patio starts with digging down and building a compacted gravel base. On a flat,
                  open backyard with easy access for a machine, that&apos;s straightforward. On a
                  tight lot where material has to be moved by hand — or where old concrete, roots, or
                  buried debris have to come out first — labor climbs fast and can add{" "}
                  <strong>thousands of dollars</strong> to the project.
                </p>

                <h3>Drainage</h3>
                <p>
                  Water is the enemy of any patio in upstate New York. If your yard holds water, the
                  patio needs proper slope, a compacted base, and sometimes a French drain or dry well
                  to move water away from the house. Skipping this is the number one reason patios
                  heave, sink, and crack within a few winters — so it&apos;s money well spent.
                </p>

                <h3>Retaining Walls &amp; Steps</h3>
                <p>
                  A sloped yard often needs a retaining wall so the patio has a flat, stable surface.
                  Add seat walls, steps, or a raised edge and the cost rises with each element. These
                  features are what turn a flat slab into a real outdoor living space, so many
                  homeowners build them in from the start.
                </p>

                <h2>From Plain Pad to Outdoor Living Space</h2>
                <p>
                  A patio&apos;s real value isn&apos;t just the square footage — it&apos;s the extra
                  room it gives your home. The details are what make it feel finished: a fire pit for
                  cool fall evenings, low-voltage lighting along a knee wall, a built-in grill station,
                  or a pergola for shade. Each adds cost, but each also adds function and resale
                  appeal.
                </p>
                <p>
                  If a patio is part of a bigger outdoor plan, it pairs naturally with a deck. We build
                  both — you can see our favorite projects in the{" "}
                  <a href="/gallery">project gallery</a>, and read our guide to{" "}
                  <a href="/blog/custom-deck-cost-capital-region">custom deck cost in the Capital Region</a>{" "}
                  to compare the two options side by side.
                </p>
                <figure className="blog-inline-image">
                  <img src={inlineImage} alt="Contractor installing patio pavers on a compacted gravel base in a residential Capital Region backyard" onError={onImgError} decoding="async" />
                  <figcaption>A properly compacted base is what keeps a patio flat through winter freeze-thaw cycles.</figcaption>
                </figure>

                <h2>Does a Patio Add Value to Your Home?</h2>
                <p>
                  Yes — outdoor living space is consistently one of the highest-return exterior
                  upgrades a homeowner can make. Buyers in the Capital Region value a usable backyard,
                  and a well-built patio can return a large share of its cost at resale. Even more, it
                  is space you get to enjoy for years before you ever sell — cookouts, morning coffee,
                  kids playing, quiet evenings by the fire.
                </p>
                <p>
                  Because a patio extends your living space rather than just refreshing it, it tends to
                  deliver better day-to-day value than many interior cosmetic projects. If you want to
                  see how we approach patios, decks, and full outdoor rooms, take a look at our{" "}
                  <a href="/services">construction and outdoor living services</a>.
                </p>

                <h2>Frequently Asked Questions</h2>
                <div className="blog-faq">
                  {faqs.map((faq, i) => {
                    const open = openFaq === i;
                    return (
                      <div className={`blog-faq__item ${open ? "blog-faq__item--open" : ""}`} key={faq.q}>
                        <button
                          type="button"
                          className="blog-faq__q"
                          aria-expanded={open}
                          onClick={() => setOpenFaq(open ? null : i)}
                        >
                          <span>{faq.q}</span>
                          <ChevronDown className="h-5 w-5" />
                        </button>
                        <div className="blog-faq__a" hidden={!open}>
                          <p>{faq.a}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p>
                  Ready to see what your patio would actually cost? Browse our{" "}
                  <a href="/gallery">project gallery</a> for finished work from around the Capital
                  Region, then <a href="/#quote">request a free estimate</a> and we&apos;ll walk you
                  through every line item — material options, base prep, and drainage included, no
                  pressure and no guesswork.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Thinking about a new patio?</h2>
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
            <a href="/#services">Kitchen &amp; bath</a>
            <a href="/#services">Doors &amp; windows</a>
            <a href="/#services">Decks &amp; patios</a>
            <a href="/#services">Facility maintenance</a>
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