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
  "https://readdy.ai/api/search-image?query=Custom%20elevated%20cedar%20deck%20with%20modern%20black%20aluminum%20railing%20built-in%20bench%20seating%20and%20wide%20stairs%20overlooking%20a%20wooded%20Capital%20Region%20backyard%20on%20a%20warm%20summer%20evening%20warm%20natural%20light%20clean%20architectural%20photography%20crisp%20composition%20high%20detail&width=1600&height=1000&seq=custom-deck-capital-region-1&orientation=landscape";

const materialImage =
  "https://readdy.ai/api/search-image?query=Close%20up%20detail%20of%20composite%20decking%20boards%20in%20warm%20gray%20wood%20tone%20with%20hidden%20fasteners%20and%20clean%20lines%20alongside%20a%20pressure%20treated%20wood%20deck%20comparison%20warm%20afternoon%20sunlight%20editorial%20construction%20photography%20neutral%20background%20high%20detail&width=1200&height=800&seq=custom-deck-materials-2&orientation=landscape";

const TITLE = "How Much Does a Custom Deck Cost in the Capital Region?";
const DESCRIPTION =
  "What does a custom deck cost in the Capital Region? See 2026 per-square-foot pricing by material and what affects your quote.";

const costCards = [
  {
    tag: "Pressure-treated wood",
    value: "$22–$38",
    label: "per square foot, installed",
    note: "Classic, budget-friendly boards that need periodic sealing.",
  },
  {
    tag: "Cedar",
    value: "$32–$52",
    label: "per square foot, installed",
    note: "Naturally rot-resistant with a rich, warm grain.",
  },
  {
    tag: "Composite decking",
    value: "$35–$65",
    label: "per square foot, installed",
    note: "Low-maintenance boards with 25+ year warranties.",
  },
  {
    tag: "PVC decking",
    value: "$45–$75",
    label: "per square foot, installed",
    note: "Premium, fade-resistant boards built for upstate winters.",
  },
];

const faqs = [
  {
    q: "How much does a custom deck cost in the Capital Region?",
    a: "Most custom decks in Albany, Schenectady, Troy, and Saratoga run between $6,000 and $25,000 depending on size, height, and material. A standard 200-square-foot composite deck typically lands around $7,000 to $13,000 installed.",
  },
  {
    q: "Is a composite or wood deck better in upstate New York?",
    a: "Both work well when built correctly. Wood costs less up front but needs sealing or staining every year or two to survive Capital Region winters. Composite and PVC cost more initially but shrug off snow, rain, and UV with almost no maintenance.",
  },
  {
    q: "Do I need a permit to build a deck in the Capital Region?",
    a: "Yes. Decks in Albany, Schenectady, Troy, and most surrounding towns require a building permit, and elevated decks typically need an inspection. RDP Construction pulls the permits and coordinates inspections for you.",
  },
  {
    q: "How long does a custom deck build take?",
    a: "Most custom decks go from permit approval to final walkthrough in one to two weeks. Ground-level decks can finish faster, while multi-level builds with custom railing and stairs may take two to three weeks.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogCustomDeck() {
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
          "headline": "How Much Does a Custom Deck Cost in the Capital Region? A 2026 Guide",
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-09-07",
          "dateModified": "2026-09-07",
          "mainEntityOfPage": absoluteUrl("/blog/custom-deck-cost-capital-region"),
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Custom deck costs in the Capital Region of New York"
          },
          "articleBody": "How much does a custom deck cost in the Capital Region? RDP Construction breaks down 2026 per-square-foot pricing for pressure-treated, cedar, composite, and PVC decking, the factors that affect your quote, and how to get an accurate deck estimate in Albany, Schenectady, Troy, and Saratoga."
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
              <span>Custom deck cost in the Capital Region</span>
            </nav>
            <h1 className="blog-hero__title">How Much Does a Custom Deck Cost in the Capital Region? A 2026 Guide</h1>
            <p className="blog-hero__lede">
              A complete 2026 breakdown of what a custom deck costs across Albany, Schenectady, Troy,
              and Saratoga — from per-square-foot material pricing to the details that move your quote.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Sep 7, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 7 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img src={featuredImage} alt="Custom elevated cedar deck with black railing and built-in seating in the Capital Region, NY" onError={onImgError} decoding="async" />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  A custom deck turns your backyard into the most-used room of the summer. The honest
                  answer to what it costs to build a deck in the Capital Region is: most projects land
                  between <strong>$6,000 and $25,000</strong>, driven by size, material, height, and the
                  extras you choose. Here&apos;s exactly how those numbers break down in 2026.
                </p>

                <h2>Typical Per-Square-Foot Pricing by Material</h2>
                <p>
                  Deck pricing across Albany, Schenectady, Troy, and Saratoga runs slightly above the
                  national average, thanks to frost-depth footing requirements and the cost of materials
                  built to handle real upstate winters. These are the current 2026 installed ranges by
                  material.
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

                <h3>Pressure-Treated Wood</h3>
                <p>
                  Pressure-treated pine is the most common, budget-friendly choice at <strong>$22&ndash;$38
                  per square foot</strong> installed. It&apos;s sturdy and easy to work with, but it needs a
                  fresh coat of sealer or stain every year or two to stand up to the freeze-thaw cycle.
                </p>

                <h3>Cedar</h3>
                <p>
                  Cedar brings a warmer, richer look at <strong>$32&ndash;$52 per square foot</strong> installed.
                  It&apos;s naturally rot- and insect-resistant, which makes it a favorite for elevated decks
                  where appearance matters as much as durability. Like all wood, it still benefits from
                  periodic sealing.
                </p>

                <h3>Composite Decking</h3>
                <p>
                  Composite costs more up front &mdash; typically <strong>$35&ndash;$65 per square foot</strong>{" "}
                  installed &mdash; but it&apos;s engineered to shrug off snow, rain, and UV without sanding,
                  staining, or sealing. Most brands carry 25-year or longer warranties, making composite
                  the popular pick for homeowners who&apos;d rather enjoy the deck than maintain it.
                </p>

                <h3>PVC Decking</h3>
                <p>
                  PVC decking is the premium tier at <strong>$45&ndash;$75 per square foot</strong> installed.
                  It resists fading, staining, and moisture better than almost anything else, and it stays
                  cooler underfoot in direct sun. For elevated or high-traffic decks where longevity
                  matters most, it&apos;s worth the investment.
                </p>

                <h2>What Affects the Price of a Custom Deck</h2>
                <ul className="blog-list">
                  <li><strong>Size</strong> &mdash; more square footage means more material and labor, plain and simple.</li>
                  <li><strong>Height &amp; stories</strong> &mdash; second-story decks and builds over walkout basements need more structure and safety work.</li>
                  <li><strong>Footings</strong> &mdash; our frost line demands footings dug below grade, and sloping yards add complexity.</li>
                  <li><strong>Stairs</strong> &mdash; code-compliant staircases add both materials and labor, especially on elevated decks.</li>
                  <li><strong>Railings</strong> &mdash; required whenever a deck sits 30 inches or more above grade, which covers most builds in our area.</li>
                  <li><strong>Permits</strong> &mdash; required in Albany and most surrounding towns, adding both time and fees.</li>
                </ul>

                <h2>Composite vs. Wood: The Long-Term Value</h2>
                <p>
                  Upstate weather is hard on decks: snow piles up, ice expands, and spring thaw brings
                  months of moisture. Wood decks are affordable and easy to repair, but they demand annual
                  sealing or staining to fend off rot and warping. Composite and PVC cost more now but ask
                  for almost nothing later &mdash; no staining, no splinters, no fading.
                </p>
                <figure className="blog-inline-image">
                  <img src={materialImage} alt="Composite decking with hidden fasteners compared against pressure-treated wood for a Capital Region deck" onError={onImgError} decoding="async" />
                  <figcaption>Composite and wood each bring a different balance of price and upkeep.</figcaption>
                </figure>
                <p>
                  For most Capital Region homeowners, the sweet spot is composite: it holds its color
                  through harsh winters, needs almost no maintenance, and pays back in durability over a
                  decade or more. If you&apos;re unsure which fits your budget and backyard, start with our{" "}
                  <a href="/#services">services page</a> and we&apos;ll walk you through the options.
                </p>

                <h2>How to Get an Accurate Deck Estimate</h2>
                <p>
                  The only way to get a real number is to have a contractor assess your specific site.
                  A good estimate should account for your yard&apos;s slope, soil, and access &mdash; not just a
                  rough square-footage guess. At RDP Construction, every estimate starts with a free,
                  on-site walkthrough so there are no surprises later.
                </p>
                <ul className="blog-list">
                  <li><strong>Free estimate</strong> &mdash; we measure precisely and give you a clear, no-pressure number.</li>
                  <li><strong>Expert planning</strong> &mdash; design, material selection, and layout tailored to your yard.</li>
                  <li><strong>Premium craftsmanship</strong> &mdash; footings below frost depth, code-compliant framing, and quality decking.</li>
                  <li><strong>Cleanup</strong> &mdash; we haul away debris and leave your yard ready to enjoy.</li>
                </ul>
                <p>
                  From first call to final walkthrough, we handle permits, inspections, and every detail
                  &mdash; see exactly how it flows on our <a href="/#process">build process</a> page, or browse
                  finished decks and patios in the <a href="/gallery">project gallery</a>. Ready to get a
                  real number? <a href="/#quote">Request a free estimate</a> and we&apos;ll break down every
                  line item for your specific yard.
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