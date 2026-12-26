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
  "https://readdy.ai/api/search-image?query=Modern%20renovated%20bathroom%20with%20a%20white%20freestanding%20soaking%20tub%20marble-look%20porcelain%20tile%20walls%20brushed%20gold%20fixtures%20and%20a%20frameless%20glass%20walk-in%20shower%20warm%20natural%20light%20from%20a%20frosted%20window%20editorial%20interior%20photography%20clean%20bright%20neutral%20tones%20high%20detail&width=1600&height=1000&seq=bath-remodel-capital-region-1&orientation=landscape";

const vanityImage =
  "https://readdy.ai/api/search-image?query=Modern%20bathroom%20double%20vanity%20with%20white%20quartz%20countertop%20brushed%20nickel%20faucets%20and%20two%20round%20mirrors%20soft%20warm%20lighting%20shaker%20style%20gray%20cabinetry%20clean%20bright%20neutral%20tones%20editorial%20interior%20photography%20high%20detail&width=1200&height=800&seq=bath-remodel-capital-region-2&orientation=landscape";

const tiers = [
  {
    tag: "Cosmetic refresh",
    value: "$4k–$12k",
    label: "keep the layout",
    note: "New paint, vanity, mirror, fixtures, and lighting while leaving plumbing, tile, and the tub or shower in place. The fastest, most affordable way to modernize a dated bath.",
  },
  {
    tag: "Mid-range update",
    value: "$14k–$28k",
    label: "new tile & shower",
    note: "Replace the tub or shower, re-tile floors and walls, upgrade the vanity and countertop, and swap fixtures — without moving the plumbing rough-in.",
  },
  {
    tag: "Full gut renovation",
    value: "$28k–$60k+",
    label: "down to the studs",
    note: "Demo to the framing, reroute plumbing and electrical, install a new waterproofed shower, new tile throughout, custom cabinetry, and designer fixtures.",
  },
];

const TITLE = "How Much Does a Bathroom Remodel Cost in the Capital Region?";
const DESCRIPTION =
  "Planning a bathroom remodel in the Capital Region? Get realistic 2026 costs, what drives the price, and where to save vs. splurge on your bath renovation.";

const faqs = [
  {
    q: "How long does a bathroom remodel take?",
    a: "A cosmetic refresh can wrap up in about a week, while a mid-range update usually runs two to four weeks. A full gut renovation typically takes four to eight weeks once permits, material lead times, and inspections are factored in.",
  },
  {
    q: "What is the most expensive part of a bathroom remodel?",
    a: "Moving plumbing and rebuilding a properly waterproofed shower usually top the list, along with labor and tile. That's why keeping your existing layout and fixtures in place saves the most money.",
  },
  {
    q: "Should I remodel my bathroom before selling?",
    a: "Often, yes. An updated bathroom is one of the most reliable ways to make a home feel move-in ready and recoup value at resale. A cosmetic refresh or mid-range update usually delivers the best return without over-investing.",
  },
  {
    q: "Do I need a permit to remodel a bathroom in the Capital Region?",
    a: "Permits are typically required whenever plumbing, electrical, or structural work is involved. Your contractor should handle the paperwork — it protects you and avoids problems when you sell.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogBathroomRemodel() {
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
          "headline": "How Much Does a Bathroom Remodel Cost in the Capital Region?",
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-09-21",
          "dateModified": "2026-09-21",
          "mainEntityOfPage": absoluteUrl("/blog/bathroom-remodel-cost-albany-ny"),
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Bathroom remodel cost in the Capital Region of New York"
          },
          "articleBody": "Planning a bathroom remodel in the Capital Region? Get realistic 2026 costs, what drives the price, and where to save vs. splurge on your bath renovation. RDP Construction breaks down typical price ranges for a full versus partial bathroom remodel, the three remodel tiers, where to save and where to splurge, and what a bathroom remodel adds to your home in Albany, Saratoga, and Schenectady."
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
              <a href="/services">Renovations</a>
              <ChevronRight className="h-4 w-4" />
              <span>Bathroom remodel cost in the Capital Region</span>
            </nav>
            <h1 className="blog-hero__title">How Much Does a Bathroom Remodel Cost in the Capital Region?</h1>
            <p className="blog-hero__lede">
              A straight-talking 2026 pricing guide for Albany, Saratoga, and Schenectady homeowners —
              realistic numbers, what actually drives the price, and where to save versus splurge.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Sep 21, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 7 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img src={featuredImage} alt="Modern renovated bathroom with freestanding tub and walk-in shower in the Capital Region" onError={onImgError} decoding="async" />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  A bathroom is the smallest room in the house, but it may be the one you use most. So what
                  does a bathroom remodel actually cost in the Capital Region? The honest answer: it depends
                  on how much you change — but you can absolutely plan around real numbers. Here&apos;s how
                  bath renovation pricing breaks down for Albany, Saratoga, and Schenectady homeowners in
                  2026, and how to spend your budget where it counts.
                </p>

                <h2>The Short Answer: Full vs. Partial Bathroom Remodel Costs</h2>
                <p>
                  In the Capital Region, a <strong>partial bathroom remodel</strong> — keeping the existing
                  layout and swapping out finishes, a vanity, and fixtures — generally runs{" "}
                  <strong>$4,000 to $15,000</strong>. A <strong>full bathroom remodel</strong> is a bigger
                  job: moving or replacing plumbing fixtures, rebuilding the shower or tub surround with new
                  waterproofing, tiling the floors and walls, and installing new cabinetry and fixtures.
                  Those projects typically land between <strong>$25,000 and $60,000</strong>, and a luxury
                  primary bath with a soaking tub, heated floors, and custom tile can push past{" "}
                  <strong>$75,000</strong>.
                </p>
                <p>
                  A half bath or powder room sits at the low end of that full-remodel range, while a primary
                  suite sits at the high end. The single biggest factor that separates a $10,000 job from a
                  $50,000 job is how much you tear out and whether any plumbing moves.
                </p>

                <h2>What Drives the Cost in the Capital Region</h2>
                <p>
                  Bathroom pricing is rarely one number — it&apos;s a stack of line items, and each can swing
                  by thousands. Understanding them is the fastest way to a realistic budget.
                </p>
                <p>
                  <strong>Square footage</strong> sets the baseline. More floor means more tile, more
                  drywall, more waterproofing, and more labor hours. A 35-square-foot powder room and a
                  120-square-foot primary bath live in completely different price brackets.
                </p>
                <p>
                  <strong>Moving plumbing</strong> is the most expensive variable. Relocating a toilet,
                  shower drain, or sink supply line means opening walls and floors, running new pipe, and
                  scheduling extra inspections. Keeping fixtures where they are is the single best way to
                  control cost.
                </p>
                <p>
                  <strong>Fixtures</strong> range from budget to designer. A stock vanity and faucet cost a
                  fraction of custom cabinetry and a designer freestanding tub, so this is where you have
                  the most room to flex.
                </p>
                <p>
                  <strong>Tile</strong> is priced per square foot installed and climbs quickly with
                  intricate patterns, natural stone, or large-format slabs. Labor for tile is substantial
                  because it&apos;s slow, precise work.
                </p>
                <p>
                  <strong>Cabinetry</strong> — the vanity — can be a $400 stock unit or a several-thousand-
                  dollar custom build, often making up a meaningful slice of the budget on its own.
                </p>
                <p>
                  <strong>Labor</strong> across licensed plumbing, electrical, and tile trades typically
                  accounts for <strong>30% to 45% of the total project</strong>. Skilled workmanship and
                  proper waterproofing are what separate a remodel that lasts decades from one that fails in
                  a few years.
                </p>

                <h2>The Three Remodel Tiers</h2>
                <p>
                  Most Capital Region bathroom projects fall into one of three buckets. Find the one that
                  matches your goals and you&apos;ll have a solid budget range to work from.
                </p>
                <div className="blog-costcards">
                  {tiers.map((card) => (
                    <div className="blog-costcard" key={card.tag}>
                      <span className="blog-costcard__tag">{card.tag}</span>
                      <strong className="blog-costcard__value">{card.value}</strong>
                      <span className="blog-costcard__label">{card.label}</span>
                      <p className="blog-costcard__note">{card.note}</p>
                    </div>
                  ))}
                </div>
                <p>
                  If your goal is a fresh, modern look on a tighter budget, a cosmetic refresh often
                  delivers the most visual impact per dollar. If your shower is failing or the layout
                  drives you crazy, a mid-range update or full gut renovation is the right move — and worth
                  doing once, correctly, rather than twice.
                </p>

                <figure className="blog-inline-image">
                  <img src={vanityImage} alt="Double vanity with quartz countertop and brushed nickel faucets installed in a Capital Region bathroom" onError={onImgError} decoding="async" />
                  <figcaption>A new vanity and countertop deliver big visual impact without the cost of moving plumbing.</figcaption>
                </figure>

                <h2>Where to Save and Where to Splurge</h2>
                <p>
                  A smart bathroom budget isn&apos;t about spending the least — it&apos;s about spending in
                  the right places. <strong>Save on finishes:</strong> mid-range tile, a stock vanity, and
                  builder-grade faucets can look high-end while leaving room in the budget. Trends are easy
                  to change later, so don&apos;t overspend on them now.
                </p>
                <p>
                  <strong>Splurge on the things you can&apos;t easily change.</strong> Waterproofing behind
                  the shower is invisible but it&apos;s the difference between a bath that lasts and one that
                  leaks. Careful plumbing rough-in and a well-chosen vanity — the focal point of the room —
                  are worth doing right the first time. Spending a little more on quality tile setting and
                  moisture control pays you back every year you own the home.
                </p>

                <h2>What a Bathroom Remodel Adds to Your Home</h2>
                <p>
                  Most of the Capital Region&apos;s housing stock is older — Colonials, Capes, and bungalows
                  with bathrooms that show their age. Refreshing them is one of the highest-return projects
                  a homeowner can tackle, and it consistently ranks among the top renovations for recouping
                  cost at resale. A dated bath can hurt an asking price; an updated one makes a home feel
                  move-in ready and can help it sell faster.
                </p>
                <p>
                  Beyond the resale math, the bathroom is a room you use every day. A remodel that fixes a
                  cramped layout, adds storage, and updates tired fixtures transforms your morning routine.
                  You can explore the full scope of what we do on our{" "}
                  <a href="/services">our renovation services</a> page, compare approaches in our{" "}
                  <a href="/blog/kitchen-remodel-cost-albany-ny">kitchen remodel cost</a> guide, or see how
                  exterior budgets stack up in our{" "}
                  <a href="/blog/deck-cost-albany-ny">custom deck cost</a> article.
                </p>

                <h3>How to Get an Accurate Quote</h3>
                <p>
                  A trustworthy estimate starts with a contractor who can <em>see</em> your bathroom. To
                  price a bath honestly, we need to know the approximate dimensions and layout, whether you
                  want to keep or move the plumbing, your material and tile preferences, and photos or a
                  walkthrough of the current conditions. If you&apos;re comparing bids, make sure each one
                  lists the same scope, materials, and allowance line items — otherwise the &quot;cheapest&quot;
                  quote is often the one that leaves the most out. When you&apos;re ready for a real number,{" "}
                  <a href="/#quote">request a free estimate</a> and our team will walk you through every
                  line item. You can meet the team at <a href="https://rdpcc.org/" target="_blank" rel="noopener noreferrer">RDP Construction</a>{" "}
                  and see completed baths in our <a href="/gallery">project gallery</a>.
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
            <h2>Ready to price out your bathroom?</h2>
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