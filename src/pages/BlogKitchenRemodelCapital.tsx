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
  "https://readdy.ai/api/search-image?query=Bright%20modern%20kitchen%20renovation%20with%20custom%20white%20shaker%20cabinetry%20quartz%20waterfall%20island%20countertop%20and%20stainless%20steel%20appliances%20large%20window%20with%20natural%20light%20warm%20neutral%20tones%20editorial%20architectural%20photography%20crisp%20composition%20high%20detail&width=1600&height=1000&seq=kitchen-remodel-capital-region-1&orientation=landscape";

const estimateImage =
  "https://readdy.ai/api/search-image?query=Contractor%20reviewing%20kitchen%20renovation%20blueprints%20and%20material%20samples%20on%20a%20wooden%20table%20with%20tile%20swatches%20cabinet%20doors%20and%20countertop%20samples%20honest%20planning%20meeting%20warm%20natural%20light%20editorial%20photography%20clean%20warm%20tones%20high%20detail&width=1200&height=800&seq=kitchen-estimate-capital-region-2&orientation=landscape";

const TITLE = "Kitchen Remodel Cost in the Capital Region: 2026 Guide";
const DESCRIPTION =
  "What does a kitchen remodel cost in the Capital Region? Real 2026 price ranges, what drives the cost, and how to budget a kitchen renovation in Albany and Saratoga.";

const tierCards = [
  {
    tag: "Minor refresh",
    value: "$15k–$30k",
    label: "cosmetic update",
    note: "Cabinet refacing or painting, new countertops and hardware, updated lighting — layout stays put.",
  },
  {
    tag: "Mid-range remodel",
    value: "$35k–$65k",
    label: "full update",
    note: "New semi-custom cabinetry, stone counters, flooring, and appliances with small layout tweaks.",
  },
  {
    tag: "Full custom kitchen",
    value: "$70k–$150k+",
    label: "custom & luxury",
    note: "Custom cabinetry, high-end stone, pro appliances, and structural or wall-removal reconfiguration.",
  },
];

const faqs = [
  {
    q: "What does a kitchen remodel cost in the Capital Region in 2026?",
    a: "Most full kitchen remodels in Albany, Saratoga, and the surrounding Capital Region land between $35,000 and $65,000. A cosmetic refresh can start near $15,000, while full custom kitchens with structural changes regularly run $70,000 to $150,000 or more depending on materials and scope.",
  },
  {
    q: "What is the biggest cost in a kitchen remodel?",
    a: "Cabinetry is almost always the largest line item, typically 30% to 40% of the total budget. Countertops, appliances, and labor come next, and any change to the plumbing, electrical, or gas layout adds meaningful cost on top of those.",
  },
  {
    q: "How long does a kitchen remodel take in Albany or Saratoga?",
    a: "A cosmetic refresh usually finishes in two to three weeks, while a mid-range remodel runs six to ten weeks from demo to final walkthrough. Custom kitchens with structural work or specialty cabinetry often take three months or longer, mostly waiting on material lead times.",
  },
  {
    q: "How much should I budget for a Capital Region kitchen remodel?",
    a: "A reliable rule of thumb is 10% to 15% of your home's value, which for most Capital Region homes points to a $35,000 to $65,000 full remodel. Smaller refreshes start near $15,000, and luxury projects can exceed $150,000 with custom cabinetry and high-end finishes.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogKitchenRemodelCapital() {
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
          "headline": "How Much Does a Kitchen Remodel Cost in the Capital Region?",
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-09-28",
          "dateModified": "2026-09-28",
          "mainEntityOfPage": absoluteUrl("/blog/kitchen-remodel-cost-capital-region-ny"),
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Kitchen remodel costs in the Capital Region, NY"
          },
          "articleBody": "What does a kitchen remodel cost in the Capital Region? We break down 2026 price ranges for a minor refresh, mid-range remodel, and full custom kitchen, the biggest cost drivers like cabinets, countertops, layout changes, plumbing, electrical, and appliances, what a contractor's estimate should include, how to set a realistic budget, and how long a kitchen remodel takes in Albany and Saratoga."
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
              <a href="/#services">Kitchen &amp; bath</a>
              <ChevronRight className="h-4 w-4" />
              <span>Kitchen remodel cost in the Capital Region</span>
            </nav>
            <h1 className="blog-hero__title">How Much Does a Kitchen Remodel Cost in the Capital Region?</h1>
            <p className="blog-hero__lede">
              Real 2026 pricing for Albany, Saratoga, and the surrounding Capital Region — what a
              kitchen renovation actually costs, what moves the number, and how to budget it without
              surprises.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Sep 28, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 8 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img src={featuredImage} alt="Modern renovated kitchen with custom white shaker cabinets and quartz waterfall island in the Capital Region, NY" onError={onImgError} decoding="async" />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  If you&apos;ve been pricing out a kitchen renovation anywhere between Albany and
                  Saratoga, you&apos;ve probably noticed the numbers swing wildly. That&apos;s normal — a
                  kitchen is the most complex room in the house, and the cost depends on how far you
                  go. In 2026, most Capital Region homeowners spend{" "}
                  <strong>$35,000 to $65,000</strong> on a full remodel, with cosmetic refreshes
                  starting near $15,000 and full custom kitchens pushing past $150,000. Here&apos;s how
                  those numbers actually break down.
                </p>

                <h2>The Short Answer: What a Kitchen Remodel Costs in 2026</h2>
                <p>
                  There&apos;s no single price for a kitchen — there&apos;s a range, and where you fall
                  inside it comes down to scope and materials. A homeowner who keeps the existing
                  layout and simply updates finishes will spend a fraction of what someone who removes
                  a wall and reconfigures the whole space spends. The three tiers below cover the vast
                  majority of Capital Region projects.
                </p>

                <div className="blog-costcards">
                  {tierCards.map((card) => (
                    <div className="blog-costcard" key={card.tag}>
                      <span className="blog-costcard__tag">{card.tag}</span>
                      <strong className="blog-costcard__value">{card.value}</strong>
                      <span className="blog-costcard__label">{card.label}</span>
                      <p className="blog-costcard__note">{card.note}</p>
                    </div>
                  ))}
                </div>

                <p>
                  Capital Region pricing tracks close to national averages, but older housing stock
                  around Albany, Troy, and Schenectady often adds cost — outdated wiring, cast-iron
                  plumbing, and settled framing are common once walls come down. If your home was built
                  before 1980, plan for a contingency on top of these ranges.
                </p>

                <h2>The Biggest Kitchen Remodel Cost Drivers</h2>
                <p>
                  A kitchen budget is really a stack of line items, and a handful of them decide most
                  of the total. Here&apos;s where the money actually goes.
                </p>

                <h3>Cabinets</h3>
                <p>
                  Cabinetry is almost always the single largest expense, typically{" "}
                  <strong>30% to 40% of the total budget</strong>. Stock cabinets cost the least,
                  semi-custom sits in the middle, and fully custom millwork climbs fast. Keeping your
                  existing cabinet boxes and refacing them is the smartest way to save without
                  sacrificing the look.
                </p>

                <h3>Countertops</h3>
                <p>
                  Expect <strong>$50 to $150 per square foot</strong> installed. Laminate is the budget
                  option, quartz and granite anchor the mid-range, and marble or quartzite push into
                  luxury pricing. A typical Capital Region kitchen uses 40 to 60 square feet of
                  countertop, so this line item adds up quickly.
                </p>

                <h3>Layout Changes</h3>
                <p>
                  Moving the sink, range, or refrigerator means relocating supply lines, drains, gas,
                  and electrical — and that&apos;s where budgets can double. Opening up a wall between
                  the kitchen and dining room is a popular Capital Region upgrade, but it requires a
                  structural engineer and a beam, not just a hammer.
                </p>

                <h3>Plumbing &amp; Electrical</h3>
                <p>
                  New circuits for modern appliances, under-cabinet lighting, and dedicated outlets for
                  a dishwasher and disposal are all standard in a remodel. In older homes, bringing the
                  electrical panel up to code is often a necessary add-on that homeowners don&apos;t
                  see coming.
                </p>

                <h3>Appliances</h3>
                <p>
                  A basic package starts around <strong>$3,000 to $5,000</strong>, mid-tier stainless
                  sets run $6,000 to $12,000, and pro-style ranges or built-in refrigerators can add
                  $15,000 or more alone. Appliances also dictate your electrical and gas rough-in, so
                  choose them before construction starts.
                </p>

                <h2>What a Contractor&apos;s Estimate Should Include</h2>
                <p>
                  A trustworthy estimate is itemized, not a single lump-sum number. It should separate
                  materials from labor and clearly list what&apos;s included — demolition, disposal,
                  permits, cabinetry, counters, tile, plumbing, electrical, and painting. It should
                  also spell out exclusions so you know what could add cost later.
                </p>
                <p>
                  Look for a licensed, insured contractor who pulls permits and schedules inspections
                  themselves. Ask about the payment schedule, the project timeline, and who your point
                  of contact will be. You can see the full scope of what we handle on our{" "}
                  <a href="/services">restoration and renovation services</a> page.
                </p>
                <figure className="blog-inline-image">
                  <img src={estimateImage} alt="Contractor reviewing kitchen remodel plans and material samples for a Capital Region renovation estimate" onError={onImgError} decoding="async" />
                  <figcaption>An honest, itemized estimate is the difference between a smooth remodel and a stressful one.</figcaption>
                </figure>

                <h2>How to Set a Realistic Kitchen Budget</h2>
                <p>
                  Start with a comfortable total, then add a <strong>10% to 15% contingency</strong>{" "}
                  for surprises — especially in older Capital Region homes. Then decide where to save
                  and where to splurge. Save on cosmetic finishes, lighting fixtures, and hardware that
                  are easy to swap later. Splurge on the things you can&apos;t change cheaply:
                  waterproofing, quality plumbing, cabinetry, and countertops.
                </p>
                <p>
                  If you&apos;re budgeting across multiple projects, our guides on{" "}
                  <a href="/blog/bathroom-remodel-cost-albany-ny">bathroom remodel cost</a> and{" "}
                  <a href="/blog/custom-deck-cost-capital-region">custom deck cost</a> break down how
                  those dollars compare. And if you&apos;re weighing whether to renovate or move,
                  our post on{" "}
                  <a href="/blog/signs-you-need-new-windows-doors-capital-region">when to replace your windows and doors</a>{" "}
                  helps you decide which upgrades are worth doing now.
                </p>

                <h2>How Long Does a Kitchen Remodel Take?</h2>
                <p>
                  A cosmetic refresh can wrap up in <strong>two to three weeks</strong>. A mid-range
                  remodel typically runs <strong>six to ten weeks</strong> from demolition to final
                  walkthrough. Full custom kitchens with structural changes or specialty cabinetry often
                  take <strong>three months or more</strong>, mostly waiting on material lead times and
                  inspections. Building that timeline into your plan — and locking in selections early —
                  is the best way to keep the project on track.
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
                  Ready to get a real number on your kitchen? Browse our{" "}
                  <a href="/gallery">project gallery</a> to see finished work from around the Capital
                  Region, then <a href="/#quote">request a free estimate</a> and we&apos;ll walk you
                  through every line item.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Ready to price out your kitchen?</h2>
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