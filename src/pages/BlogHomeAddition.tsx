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
  "https://readdy.ai/api/search-image?query=New%20single%20story%20home%20addition%20under%20construction%20attached%20to%20an%20existing%20Capital%20Region%20house%20with%20matching%20siding%20and%20roofline%20open%20framing%20visible%20warm%20afternoon%20light%20clean%20organized%20job%20site%20editorial%20architectural%20photography%20crisp%20composition%20high%20detail&width=1600&height=1000&seq=home-addition-capital-region-1&orientation=landscape";

const inlineImage =
  "https://readdy.ai/api/search-image?query=General%20contractor%20reviewing%20home%20addition%20blueprints%20and%20budget%20worksheet%20on%20a%20table%20with%20foundation%20plans%20material%20samples%20and%20a%20pencil%20warm%20natural%20light%20honest%20planning%20meeting%20editorial%20photography%20clean%20warm%20neutral%20tones%20high%20detail&width=1200&height=800&seq=home-addition-budget-capital-region-2&orientation=landscape";

const TITLE = "Home Addition Cost in the Capital Region: 2026 Guide";
const DESCRIPTION =
  "See 2026 home addition costs in the Capital Region — per square foot and by room type, plus what drives the price and how to budget.";

const roomCards = [
  {
    tag: "Bedroom addition",
    value: "$120–$250/sq ft",
    label: "typical project",
    note: "Usually a 12x14 room. Simple framing and finishes keep it on the lower end; adding a closet and egress window pushes it up.",
  },
  {
    tag: "Bathroom addition",
    value: "$250–$450/sq ft",
    label: "plumbing-heavy",
    note: "Small footprint but the most expensive per square foot — running water, waste lines, waterproofing, and tile all add up fast.",
  },
  {
    tag: "Family room addition",
    value: "$150–$300/sq ft",
    label: "most popular",
    note: "Common Capital Region bump-out for extra living space. Vaulted ceilings, big windows, and HVAC tie-ins affect the final number.",
  },
  {
    tag: "Second-story addition",
    value: "$250–$450/sq ft",
    label: "structural",
    note: "Requires reinforcing the existing foundation and framing and often relocating the roof — the most complex addition type.",
  },
  {
    tag: "Garage conversion",
    value: "$40k–$120k",
    label: "total project",
    note: "Repurposes space you already have. You save on foundation and shell but pay for insulation, HVAC, flooring, and egress.",
  },
  {
    tag: "Sunroom / screened porch",
    value: "$30k–$90k",
    label: "total project",
    note: "Lighter construction than a full addition. Footings, glazing, and heating decisions drive the spread.",
  },
];

const faqs = [
  {
    q: "How much does a home addition cost in the Capital Region in 2026?",
    a: "Most Capital Region home additions cost between $150 and $350 per square foot. A typical 300 to 500 square foot addition lands somewhere between $60,000 and $150,000 depending on the room type, foundation work, and finishes you choose.",
  },
  {
    q: "What is the cheapest type of home addition?",
    a: "A garage conversion is usually the most economical because the foundation and shell already exist — expect roughly $40,000 to $120,000. A simple bump-out addition, adding just a few feet to an existing room, is the next most affordable option.",
  },
  {
    q: "What is the difference between a bump-out and a full addition?",
    a: "A bump-out extends one existing room by a few feet and reuses the current roof and foundation, so it costs substantially less. A full addition adds new square footage with its own foundation, walls, and roofline, which is why it runs $150 to $350 or more per square foot.",
  },
  {
    q: "How much should I budget for a home addition in Albany or Saratoga?",
    a: "Beyond the construction cost, add a 15% to 20% contingency for surprises hidden in older Capital Region homes — outdated wiring, short footings, or unforeseen site work. It is also smart to budget for permits, design fees, and landscaping restoration around the new footprint.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogHomeAddition() {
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
          "headline": "How Much Does a Home Addition Cost in the Capital Region?",
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-10-06",
          "dateModified": "2026-10-06",
          "mainEntityOfPage": absoluteUrl("/blog/home-addition-cost-capital-region"),
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Home addition costs in the Capital Region, NY"
          },
          "articleBody": "How much does a home addition cost in the Capital Region? We break down 2026 per-square-foot and total costs for bedroom, bathroom, family room, second story, garage conversion, and sunroom additions, what drives the price like foundation, framing, roofing, HVAC, electrical, finishes, and permits, how a bump-out compares to a full addition, and how to budget for a Capital Region home addition with a proper contingency."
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
              <span>Home addition cost in the Capital Region</span>
            </nav>
            <h1 className="blog-hero__title">How Much Does a Home Addition Cost in the Capital Region?</h1>
            <p className="blog-hero__lede">
              Honest 2026 pricing for Albany, Saratoga, Schenectady, and the surrounding Capital
              Region — what it really costs to add space, what moves the number, and how to budget it
              without getting blindsided.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Oct 6, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 8 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img src={featuredImage} alt="New single-story home addition under construction with matching siding and roofline in the Capital Region, NY" onError={onImgError} decoding="async" />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  Adding space is one of the biggest investments a homeowner ever makes — and one of
                  the most worthwhile, especially if you love your neighborhood and don&apos;t want to
                  move. As a Capital Region general contractor, we get asked &ldquo;how much does a
                  home addition cost?&rdquo; almost every week. In 2026, most additions around Albany,
                  Saratoga, and Schenectady run <strong>$150 to $350 per square foot</strong>, which
                  means a typical 300 to 500 square foot addition lands between{" "}
                  <strong>$60,000 and $150,000</strong>. Here&apos;s how that actually breaks down.
                </p>

                <h2>The Short Answer: Home Addition Costs in the Capital Region</h2>
                <p>
                  There&apos;s no single number for the cost of a home addition in Albany, NY — the
                  price depends on how much you add, where you add it, and how you finish it. A simple
                  bedroom bump-out and a two-story addition with a full bath can sit at opposite ends of
                  the same range. The table below reflects real Capital Region pricing we see on
                  projects today.
                </p>
                <p>
                  Nationally, additions average roughly $150 to $300 per square foot, and our region
                  tracks close to that. Older housing stock across Albany, Troy, and Schenectady is the
                  main reason our numbers sometimes run a little higher — once we open things up, we
                  often find outdated wiring, undersized footings, or plumbing that has to be brought up
                  to code.
                </p>

                <h2>How Home Addition Cost Varies by Room Type</h2>
                <p>
                  The type of room you add is the single biggest factor in the price. A square foot of
                  bedroom and a square foot of bathroom are nowhere near the same cost, because one
                  needs finishes and the other needs plumbing, waterproofing, and ventilation.
                </p>

                <div className="blog-costcards">
                  {roomCards.map((card) => (
                    <div className="blog-costcard" key={card.tag}>
                      <span className="blog-costcard__tag">{card.tag}</span>
                      <strong className="blog-costcard__value">{card.value}</strong>
                      <span className="blog-costcard__label">{card.label}</span>
                      <p className="blog-costcard__note">{card.note}</p>
                    </div>
                  ))}
                </div>

                <p>
                  Family room and primary suite additions are the most popular projects we build in the
                  Capital Region, followed closely by bathroom additions and second-story expansions
                  for families who want to stay put but need more room.
                </p>

                <h2>What Drives the Final Home Addition Price</h2>
                <p>
                  Every addition is really a small house built onto yours, so it carries almost the same
                  cost categories. A handful of them decide most of your total.
                </p>

                <h3>Foundation &amp; Site Work</h3>
                <p>
                  Excavation, footings, and a poured foundation are the first real costs, and they can
                  swing widely based on soil conditions, slope, and drainage. A level lot with easy
                  access is the best-case scenario. A sloped backyard or a tight lot that needs a
                  retaining wall or extra grading can add <strong>$10,000 to $30,000</strong> before
                  framing even starts.
                </p>

                <h3>Framing</h3>
                <p>
                  Structural framing ties the new space into your existing home, and it&apos;s where a
                  second-story addition gets dramatically more expensive — the existing foundation and
                  walls have to be reinforced to carry the new load. Lumber prices have settled since
                  their peak, but framing still represents a significant, unavoidable line item.
                </p>

                <h3>Roofing</h3>
                <p>
                  A new roofline has to match your home&apos;s existing roof and tie in cleanly so the
                  addition doesn&apos;t look bolted on. That means new shingles, flashing, and often
                  reframing the existing roof where the two meet. Reusing the current roof — which a
                  bump-out does — saves meaningful money here.
                </p>

                <h3>HVAC &amp; Electrical</h3>
                <p>
                  New space needs heat, cooling, and power. Extending your existing system, adding
                  ductwork or a mini-split, running circuits, and installing outlets and lighting easily
                  lands between <strong>$8,000 and $20,000</strong>. If your panel is already near
                  capacity, an upgrade adds more.
                </p>

                <h3>Finishes</h3>
                <p>
                  Drywall, flooring, trim, paint, and fixtures are where you have the most control. You
                  can keep finishes modest and let the square footage do the talking, or go high-end
                  with hardwood, custom built-ins, and premium windows. This is the line item that
                  separates a $150-per-square-foot addition from a $350 one.
                </p>

                <h3>Permits</h3>
                <p>
                  Additions require building permits and inspections in every Capital Region
                  municipality, and larger projects may need a variance or site-plan approval. Permit
                  fees are a small percentage of the total, but the drawings and approvals take time —
                  budget for both.
                </p>

                <h2>Bump-Out vs. Full Addition: How the Cost Compares</h2>
                <p>
                  If you only need a little more room, a <strong>bump-out addition</strong> is the
                  budget-friendly play. A bump-out extends one existing room by a few feet — think a
                  bigger kitchen, a wider dining area, or a small home office — and because it reuses
                  your current foundation and roof, it avoids the two biggest costs of a full addition.
                  Typical bump-out projects run <strong>$20,000 to $60,000</strong>, compared to the
                  $60,000-and-up range of a full addition.
                </p>
                <p>
                  The trade-off is square footage. A bump-out buys you extra space in a room you already
                  use; a full addition creates entirely new rooms. If you need a bedroom, a bathroom, or
                  a family room that doesn&apos;t exist yet, a bump-out won&apos;t get you there, and the
                  full addition is the right call. You can see how we handle both on our{" "}
                  <a href="/services">construction and renovation services</a> page.
                </p>
                <figure className="blog-inline-image">
                  <img src={inlineImage} alt="Contractor reviewing home addition plans and a budget worksheet for a Capital Region construction project" onError={onImgError} decoding="async" />
                  <figcaption>Planning the scope and budget up front is what keeps an addition from spiraling.</figcaption>
                </figure>

                <h2>How to Budget for a Capital Region Home Addition</h2>
                <p>
                  Start with an honest target based on the room type and size you need, then add a{" "}
                  <strong>15% to 20% contingency</strong> — higher than a typical remodel because
                  additions involve excavation, structure, and tying into an existing home, all of which
                  hide surprises. In older Capital Region houses, that contingency is not optional, it&apos;s
                  realistic planning.
                </p>
                <p>
                  Beyond construction, budget for design and engineering fees, permit and approval costs,
                  and restoring landscaping or hardscaping around the new footprint. A good contractor
                  will itemize every one of those lines so nothing is a surprise later.
                </p>
                <p>
                  If you&apos;re weighing an addition against other upgrades, our cost guides on{" "}
                  <a href="/blog/kitchen-remodel-cost-capital-region-ny">kitchen remodel cost</a>,{" "}
                  <a href="/blog/bathroom-remodel-cost-albany-ny">bathroom remodel cost</a>, and{" "}
                  <a href="/blog/custom-deck-cost-capital-region">custom deck cost</a> show how those
                  dollars compare — sometimes a renovation plus an outdoor living space gets you the
                  lifestyle upgrade for less.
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
                  Ready to see what your addition would actually cost? Browse our{" "}
                  <a href="/gallery">project gallery</a> for finished work from around the Capital
                  Region, then <a href="/#quote">request a free estimate</a> and we&apos;ll walk you
                  through every line item — no pressure, no guesswork.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Thinking about adding space?</h2>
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