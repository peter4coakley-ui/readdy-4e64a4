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
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/d48eb0ec-0b17-462d-94d6-229e9d23e359_compressed_1000029559.webp";

const patioImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/544246c4-3df0-45ff-87ff-6eb5114bbf4d_compressed_IMG_9841.webp";

const TITLE = "Deck Cost Albany NY | 2026 Pricing Guide for Composite & Wood";
const DESCRIPTION =
  "How much does a deck cost in Albany, NY? Compare composite and wood deck prices, size factors, and railing costs. Free estimates from RDP Construction.";

const costCards = [
  {
    tag: "Wood decking",
    value: "$22–$38",
    label: "per square foot, installed",
    note: "Pressure-treated pine. Cedar & redwood run higher.",
  },
  {
    tag: "Composite decking",
    value: "$35–$65",
    label: "per square foot, installed",
    note: "Low-maintenance boards with 25+ year warranties.",
  },
  {
    tag: "Railings",
    value: "$25–$45",
    label: "per linear foot, installed",
    note: "Metal, glass & cable systems push higher.",
  },
];

const sizeTable = [
  { size: "10' x 12' (120 sq ft)", wood: "$2,600–$4,600", composite: "$4,200–$7,800" },
  { size: "12' x 16' (192 sq ft)", wood: "$4,200–$7,300", composite: "$6,700–$12,500" },
  { size: "16' x 20' (320 sq ft)", wood: "$7,000–$12,200", composite: "$11,200–$20,800" },
];

const faqs = [
  {
    q: "How long does a deck build take?",
    a: "Most standard decks take one to two weeks from permit approval to final walkthrough. Smaller ground-level decks can be finished in under a week, while larger multi-level builds with custom railing and stairs may run two to three weeks. Weather and material lead times can shift the schedule.",
  },
  {
    q: "Do I need a permit in Albany?",
    a: "Yes. Decks in Albany and most surrounding Capital Region towns require a building permit, and larger or elevated decks typically need an inspection. We handle the permit application and coordinate inspections as part of the build so you don't have to navigate it alone.",
  },
  {
    q: "Can I use my deck year-round in upstate NY?",
    a: "With proper construction, yes. Composite and pressure-treated decks handle snow and freeze-thaw cycles well, though you'll want to clear snow with a plastic shovel and avoid salt-based de-icers. Many homeowners also add a pergola or covered section to stretch the season into spring and fall.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogDeckCost() {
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
          "headline": "How Much Does It Cost to Build a Deck in Albany, NY?",
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-08-13",
          "dateModified": "2026-08-13",
          "mainEntityOfPage": absoluteUrl("/blog/deck-cost-albany-ny"),
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Deck construction and pricing in Albany, NY"
          }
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
              <a href="/#services">Deck &amp; patio</a>
              <ChevronRight className="h-4 w-4" />
              <span>Deck cost in Albany, NY</span>
            </nav>
            <h1 className="blog-hero__title">How Much Does It Cost to Build a Deck in Albany, NY?</h1>
            <p className="blog-hero__lede">
              A complete 2026 pricing guide for wood and composite decks in the Capital Region,
              including size, railing, and site factors — plus what&apos;s included in a professional build.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Aug 13, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 7 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img src={featuredImage} alt="Completed composite deck with white railings built by RDP Construction in Albany, NY" onError={onImgError} decoding="async" />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  Planning a deck is one of the best ways to stretch your living space into the
                  outdoors &mdash; and in the Capital Region, that extra square footage earns its keep
                  from late spring through early fall. The honest answer to what a deck costs in
                  Albany is: most projects land between <strong>$6,000 and $25,000</strong>, depending on size,
                  material, height, and extras like railings, stairs, and lighting. Here&apos;s exactly how
                  those numbers break down.
                </p>

                <h2>Why Homeowners in the Capital Region Are Adding Decks</h2>
                <p>
                  Upstate summers are short, so homeowners want a space that&apos;s ready the moment the
                  weather turns. A well-built deck gives you an outdoor kitchen, dining area, and
                  lounge zone in one &mdash; without a full addition&apos;s price tag. It&apos;s also one of the
                  highest-return projects you can take on: wood decks typically recoup a large portion
                  of their cost at resale, and a low-maintenance composite deck often carries even
                  stronger appeal for buyers.
                </p>
                <p>
                  Whether you&apos;re grilling in Guilderland, hosting in Saratoga Springs, or just want a
                  quiet morning coffee spot in Colonie, the right deck transforms how you use your
                  backyard. Because we handle everything from footings to final railing, it&apos;s simpler
                  than most people expect &mdash; see the full list of what we build on our{" "}
                  <a href="/#services">services page</a>.
                </p>

                <h2>Average Deck Costs in Albany</h2>
                <p>
                  Deck pricing in the Capital Region runs a little higher than the national average,
                  thanks to our frost-depth footing requirements and the cost of quality,
                  weather-resistant materials. These are the current 2026 ranges.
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
                  Pressure-treated pine is the most common, budget-friendly option. Expect to pay
                  roughly <strong>$22&ndash;$38 per square foot</strong> installed, which puts a typical
                  200-square-foot deck between $4,400 and $7,600. If you prefer the look of cedar or
                  redwood, add $10&ndash;$15 per square foot. Wood looks great and keeps upfront costs
                  down, but it needs a fresh coat of sealer or stain every one to two years to stay
                  protected from Capital Region winters.
                </p>

                <h3>Composite Decks</h3>
                <p>
                  Composite decking costs more up front &mdash; usually <strong>$35&ndash;$65 per square
                  foot</strong> installed, or $7,000 to $13,000 for a 200-square-foot deck &mdash; but it&apos;s
                  engineered to shrug off snow, rain, and UV without sanding, staining, or sealing.
                  Most brands carry 25-year or longer warranties. For homeowners who&apos;d rather enjoy
                  their deck than maintain it, composite is the popular choice.
                </p>

                <h3>Deck with Railings</h3>
                <p>
                  Railings are often where budgets creep. Installed railings run about{" "}
                  <strong>$25&ndash;$45 per linear foot</strong>, with premium options like metal balusters,
                  glass panels, or cable systems pushing higher. A 200-square-foot deck with roughly 40
                  linear feet of railing adds $1,000&ndash;$1,800. Keep in mind New York code requires a
                  railing whenever a deck sits 30 inches or more above grade &mdash; which covers most
                  decks in our area.
                </p>

                <div className="blog-table-wrap">
                  <table className="blog-table">
                    <thead>
                      <tr>
                        <th>Deck size</th>
                        <th>Wood (installed)</th>
                        <th>Composite (installed)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sizeTable.map((row) => (
                        <tr key={row.size}>
                          <td>{row.size}</td>
                          <td>{row.wood}</td>
                          <td>{row.composite}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2>What Affects Deck Pricing?</h2>
                <ul className="blog-list">
                  <li><strong>Size &amp; layout</strong> &mdash; more square footage, multi-level designs, and curves all cost more.</li>
                  <li><strong>Material</strong> &mdash; pine, cedar, redwood, and composite each change the price and the long-term upkeep.</li>
                  <li><strong>Height &amp; access</strong> &mdash; a second-story deck or a build over a walkout basement needs more structure and safety work.</li>
                  <li><strong>Site prep &amp; foundation</strong> &mdash; sloping yards, tree removal, and concrete footings below frost line add cost.</li>
                  <li><strong>Removal</strong> &mdash; tearing out and hauling away an old deck adds to the total.</li>
                  <li><strong>Extras</strong> &mdash; built-in benches, stairs, lighting, pergolas, and skirting.</li>
                </ul>

                <h2>What&apos;s Included in a Professional Deck Build?</h2>
                <p>
                  When you hire a professional, the price covers far more than boards and nails. A
                  quality deck build includes:
                </p>
                <ul className="blog-list">
                  <li>Site assessment and precise measurements</li>
                  <li>Design and material selection guidance</li>
                  <li>Permits and inspections</li>
                  <li>Concrete footings poured below frost depth</li>
                  <li>Framing, decking, and railing to current code</li>
                  <li>Stairs and any custom details</li>
                  <li>Final cleanup and walkthrough</li>
                </ul>
                <p>
                  Not sure where to start? Take a look at our{" "}
                  <a href="/#process">build process</a> to see how a project moves from first call to
                  final walkthrough, or browse the <a href="/gallery">project gallery</a> for finished
                  examples from around the region.
                </p>

                <h2>Deck vs. Patio: Which Is Right for Your Home?</h2>
                <p>
                  If your yard is fairly level and you like the look of stone, a paver patio can be an
                  excellent lower-maintenance alternative &mdash; and it often costs less than a raised
                  deck. Decks shine on sloped or elevated lots where a ground-level patio isn&apos;t
                  practical, and they give you an elevated vantage point over the yard. Many homeowners
                  combine both: a deck off the back door that steps down to a paver patio.
                </p>
                <figure className="blog-inline-image">
                  <img src={patioImage} alt="Curved paver patio with charcoal border built by RDP Construction as a deck alternative in Albany, NY" onError={onImgError} decoding="async" />
                  <figcaption>A paver patio is a popular, lower-maintenance alternative to a raised deck.</figcaption>
                </figure>
                <p>
                  Either way, both build beautifully in the Capital Region &mdash; see more finished
                  examples in our <a href="/gallery">gallery</a>.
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
            <h2>Ready to price out your deck?</h2>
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