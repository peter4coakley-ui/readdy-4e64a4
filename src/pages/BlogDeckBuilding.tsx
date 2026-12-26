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
  "https://readdy.ai/api/search-image?query=Newly%20built%20wooden%20deck%20with%20modern%20composite%20railing%20and%20wide%20steps%20overlooking%20a%20lush%20green%20backyard%20on%20a%20sunny%20afternoon%20fresh%20pressure%20treated%20boards%20warm%20natural%20wood%20tone%20clean%20architectural%20photography%20bright%20natural%20light%20high%20detail&width=1600&height=1000&seq=deck-building-albany-1&orientation=landscape";

const materialImage =
  "https://readdy.ai/api/search-image?query=Side%20by%20side%20comparison%20of%20wood%20decking%20boards%20composite%20decking%20planks%20and%20PVC%20deck%20boards%20arranged%20neatly%20on%20a%20workbench%20warm%20natural%20light%20showing%20grain%20texture%20and%20color%20differences%20editorial%20construction%20photography%20clean%20neutral%20background%20high%20detail&width=1200&height=800&seq=deck-materials-albany-2&orientation=landscape";

const TITLE = "Deck Building Cost in Albany, NY | 2026 Pricing Guide";
const DESCRIPTION =
  "How much does a new deck cost in Albany? RDP Construction breaks down 2026 deck pricing by size, material, and design across the Capital Region.";

const costCards = [
  {
    tag: "Pressure-treated wood",
    value: "$22–$38",
    label: "per square foot, installed",
    note: "Classic, budget-friendly option. Cedar & redwood run higher.",
  },
  {
    tag: "Composite decking",
    value: "$35–$65",
    label: "per square foot, installed",
    note: "Low-maintenance boards with 25+ year warranties.",
  },
  {
    tag: "Vinyl / PVC decking",
    value: "$45–$75",
    label: "per square foot, installed",
    note: "Premium, fade-resistant boards that shrug off upstate winters.",
  },
];

const faqs = [
  {
    q: "How much does a 12x16 deck cost in Albany?",
    a: "A 12x16 deck (192 square feet) typically runs $4,200 to $7,300 in pressure-treated wood, or $6,700 to $12,500 in composite. PVC and multi-level designs push higher. Final price depends on height, railings, stairs, and site prep.",
  },
  {
    q: "Do I need a permit to build a deck in New York?",
    a: "Yes. Decks in Albany and most Capital Region towns require a building permit, and elevated or large decks typically need an inspection. RDP Construction pulls the permits and coordinates inspections for you so you're never navigating it alone.",
  },
  {
    q: "How long does deck construction take?",
    a: "Most decks go from permit approval to final walkthrough in one to two weeks. Smaller ground-level decks can finish in under a week, while multi-level builds with custom railing and stairs may take two to three weeks depending on weather and material lead times.",
  },
  {
    q: "Is a wood or composite deck better for upstate NY weather?",
    a: "Both perform well when built right. Wood costs less up front but needs sealing or staining every year or two to survive Capital Region winters. Composite and PVC cost more initially but shrug off snow, rain, and UV with almost no maintenance.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogDeckBuilding() {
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
          "headline": "Deck Building Cost in Albany, NY: What to Expect in 2026",
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-08-21",
          "dateModified": "2026-08-21",
          "mainEntityOfPage": absoluteUrl("/blog/deck-building-cost-albany-ny"),
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Deck building costs in Albany, NY"
          },
          "articleBody": "How much does it cost to build a new deck in Albany, NY? RDP Construction breaks down 2026 deck building prices by size, material, and design, covering wood, composite, and PVC decking, the factors that affect cost, and the timeline from permit to first cookout."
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
              <a href="/#services">Decks &amp; patios</a>
              <ChevronRight className="h-4 w-4" />
              <span>Deck building cost in Albany, NY</span>
            </nav>
            <h1 className="blog-hero__title">Deck Building Cost in Albany, NY: What to Expect in 2026</h1>
            <p className="blog-hero__lede">
              A complete 2026 guide to what a new deck costs in the Capital Region — from wood,
              composite, and PVC decking to railings, stairs, and the timeline from permit to first cookout.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Aug 21, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 7 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img src={featuredImage} alt="Newly built wooden deck with composite railing and wide steps in Albany, NY" onError={onImgError} decoding="async" />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  A new deck is one of the best ways to extend your living space outdoors &mdash; and
                  in the Capital Region, that square footage earns its keep from late spring through
                  early fall. The honest answer to what it costs to build a deck in Albany is: most
                  projects land between <strong>$6,000 and $25,000</strong>, depending on size, material,
                  height, and extras. Here&apos;s exactly how those numbers break down in 2026.
                </p>

                <h2>Average Deck Building Prices in Albany and the Capital Region</h2>
                <p>
                  Deck pricing in the Capital Region runs slightly above the national average, thanks
                  to our frost-depth footing requirements and the cost of weather-resistant materials
                  built to handle real upstate winters. These are the current 2026 ranges by material.
                </p>

                <div className="blog-costcards">
                  {costCards.map((card) => (
                    <div className="blog-costcard" key={card.tag}>
                      <span className="blog-costcard__tag">{card.tag}</span>
                      <strong className="blog-costcard__value">{card.value}</strong>
                      <span className="blog-costcard__label">{card.label}</span>
                      <p className="blog-costcard__note">{card.note}</p>
                    </div>
                  ))}
                </div>

                <h3>Wood Decks</h3>
                <p>
                  Pressure-treated pine is the most common, budget-friendly choice, landing around{" "}
                  <strong>$22&ndash;$38 per square foot</strong> installed. A typical 200-square-foot deck
                  runs $4,400 to $7,600. Cedar and redwood add $10&ndash;$15 per square foot for a richer
                  look, but every wood option needs a fresh coat of sealer or stain every year or two
                  to stay protected through the freeze-thaw cycle.
                </p>

                <h3>Composite Decks</h3>
                <p>
                  Composite decking costs more up front &mdash; typically <strong>$35&ndash;$65 per square
                  foot</strong> installed &mdash; but it&apos;s engineered to shrug off snow, rain, and UV without
                  sanding, staining, or sealing. Most brands carry 25-year or longer warranties, making
                  composite the popular pick for homeowners who&apos;d rather enjoy the deck than maintain it.
                </p>

                <h3>Vinyl / PVC Decking</h3>
                <p>
                  PVC decking is the premium tier at <strong>$45&ndash;$75 per square foot</strong> installed.
                  It resists fading, staining, and moisture better than almost anything else, and it
                  stays cooler underfoot in direct sun. For elevated or high-traffic decks where
                  longevity matters most, it&apos;s worth the investment.
                </p>

                <h3>Multi-Level Decks</h3>
                <p>
                  Multi-level and multi-story decks cost considerably more because of the added framing,
                  footings, and safety railings required. Expect these projects to start around{" "}
                  <strong>$20,000</strong> and climb quickly with custom stairs, built-in seating, and
                  lighting. They&apos;re also where professional design makes the biggest difference in both
                  look and safety.
                </p>

                <h2>What Affects Deck Building Cost</h2>
                <ul className="blog-list">
                  <li><strong>Size &amp; layout</strong> &mdash; more square footage, curves, and multi-level designs all add cost.</li>
                  <li><strong>Material</strong> &mdash; wood, composite, and PVC each carry a different price and upkeep profile.</li>
                  <li><strong>Height &amp; stories</strong> &mdash; second-story decks and builds over walkout basements need more structure and safety work.</li>
                  <li><strong>Railings</strong> &mdash; required whenever a deck sits 30 inches or more above grade, which covers most decks in our area.</li>
                  <li><strong>Stairs</strong> &mdash; code-compliant staircases add both materials and labor, especially on elevated decks.</li>
                  <li><strong>Permits &amp; inspections</strong> &mdash; required in Albany and most surrounding towns, adding both time and fees.</li>
                  <li><strong>Site prep</strong> &mdash; sloping yards, tree removal, and digging footings below frost line all add cost.</li>
                </ul>

                <h2>Wood vs Composite vs PVC: What&apos;s Worth It in Upstate New York</h2>
                <p>
                  Upstate weather is hard on decks: snow piles up, ice expands, and spring thaw brings
                  months of moisture. Wood decks are affordable and easy to repair, but they demand
                  annual sealing or staining to fend off rot and warping. Composite and PVC cost more
                  now but ask for almost nothing later &mdash; no staining, no splinters, no fading.
                </p>
                <figure className="blog-inline-image">
                  <img src={materialImage} alt="Side by side comparison of wood, composite, and PVC decking boards for an Albany, NY deck build" onError={onImgError} decoding="async" />
                  <figcaption>Wood, composite, and PVC each bring a different balance of price and upkeep.</figcaption>
                </figure>
                <p>
                  For most Capital Region homeowners, the sweet spot is composite: it holds its color
                  through harsh winters, needs almost no maintenance, and pays back in durability over
                  a decade or more. If you&apos;re unsure which fits your budget and backyard, our team can
                  walk you through the options &mdash; start with our{" "}
                  <a href="/#services">services page</a>.
                </p>

                <h2>How RDP Construction Builds Decks</h2>
                <ul className="blog-list">
                  <li><strong>Free estimate</strong> &mdash; we assess your site, measure precisely, and give you a clear, no-pressure number.</li>
                  <li><strong>Expert planning</strong> &mdash; design, material selection, and layout guidance tailored to your yard.</li>
                  <li><strong>Premium craftsmanship</strong> &mdash; concrete footings below frost depth, code-compliant framing, and quality decking.</li>
                  <li><strong>Cleanup</strong> &mdash; we haul away debris and leave your yard ready to enjoy.</li>
                </ul>
                <p>
                  From first call to final walkthrough, we handle permits, inspections, and every
                  detail &mdash; see exactly how it flows on our <a href="/#process">build process</a> page,
                  or browse finished decks in the <a href="/gallery">project gallery</a>.
                </p>

                <h2>Deck Construction Timeline: From Permit to First Cookout</h2>
                <p>
                  Wondering how long it really takes? Here&apos;s a realistic timeline for a standard deck
                  in the Capital Region:
                </p>
                <ul className="blog-list">
                  <li><strong>Days 1&ndash;5</strong> &mdash; permit application and approval, plus material ordering.</li>
                  <li><strong>Days 6&ndash;8</strong> &mdash; footings poured and framing completed.</li>
                  <li><strong>Days 9&ndash;12</strong> &mdash; decking, railings, and stairs installed.</li>
                  <li><strong>Days 13&ndash;14</strong> &mdash; final inspection, cleanup, and walkthrough.</li>
                </ul>
                <p>
                  Most decks wrap up in one to two weeks from permit approval. Ready to get a real
                  number on your project? <a href="/#quote">Request a free estimate</a> and we&apos;ll break
                  down every line item for your specific yard.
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
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Ready to build your dream deck?</h2>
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