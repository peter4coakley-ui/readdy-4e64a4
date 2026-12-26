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
  "https://readdy.ai/api/search-image?query=Modern%20renovated%20kitchen%20with%20white%20shaker%20cabinets%20quartz%20countertops%20and%20a%20warm%20wood%20center%20island%20stainless%20steel%20appliances%20bright%20natural%20light%20from%20a%20large%20window%20editorial%20real%20estate%20photography%20clean%20warm%20neutral%20tones%20high%20detail&width=1600&height=1000&seq=kitchen-remodel-albany-1&orientation=landscape";

const cabinetsImage =
  "https://readdy.ai/api/search-image?query=Close-up%20of%20custom%20white%20shaker%20kitchen%20cabinets%20with%20brushed%20brass%20hardware%20and%20quartz%20countertop%20warm%20under-cabinet%20lighting%20editorial%20interior%20photography%20clean%20warm%20tones%20high%20detail&width=1200&height=800&seq=kitchen-cabinets-albany-2&orientation=landscape";

const TITLE = "Kitchen Remodel Cost in Albany, NY: A 2026 Homeowner's Guide";
const DESCRIPTION =
  "Planning a kitchen remodel in Albany? We break down 2026 costs for cabinets, countertops, labor, and what affects your total budget in the Capital Region.";

const budgetCards = [
  {
    tag: "Budget refresh",
    value: "$15k–$30k",
    label: "cosmetic update",
    note: "Refacing or painting cabinets, new counters and hardware — layout stays the same.",
  },
  {
    tag: "Mid-range remodel",
    value: "$30k–$60k",
    label: "full update",
    note: "New cabinetry, countertops, flooring, and appliances with minor layout changes.",
  },
  {
    tag: "Upscale remodel",
    value: "$60k–$120k+",
    label: "custom & luxury",
    note: "Custom cabinetry, high-end stone, pro appliances, and structural reconfiguration.",
  },
];

const faqs = [
  {
    q: "How long does a kitchen remodel take?",
    a: "A cosmetic refresh can wrap up in two to three weeks, while a full mid-range remodel typically runs six to ten weeks from demo to final walkthrough. Upscale projects with structural changes or custom cabinetry can take three months or more, mostly waiting on specialty materials and inspections.",
  },
  {
    q: "Do I need a permit for a kitchen remodel in Albany?",
    a: "Most kitchen remodels that move plumbing, electrical, or gas lines require permits and inspections. Even a layout-preserving remodel often needs an electrical permit for new circuits. A licensed contractor will pull the right permits and schedule inspections so you're never left guessing.",
  },
  {
    q: "How much should I budget for a kitchen remodel?",
    a: "A safe rule of thumb is to budget 10% to 15% of your home's value, with most Capital Region kitchens landing between $30,000 and $60,000 for a full update. Smaller refreshes start near $15,000, while luxury remodels can exceed $100,000 depending on materials and scope.",
  },
  {
    q: "Can I live in my home during a kitchen remodel?",
    a: "Yes, most homeowners do. Your contractor can set up a temporary cooking area and protect the rest of the home with plastic barriers and dust control. It's inconvenient for a few weeks, but a little planning with a microwave, mini fridge, and grill makes it manageable.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogKitchenRemodel() {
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
          "headline": "Kitchen Remodel Cost in Albany, NY: A 2026 Homeowner's Guide",
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-08-14",
          "dateModified": "2026-08-14",
          "mainEntityOfPage": absoluteUrl("/blog/kitchen-remodel-cost-albany-ny"),
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Kitchen remodel costs in Albany, NY"
          },
          "articleBody": "Planning a kitchen remodel in Albany, NY? We break down 2026 costs for cabinets, countertops, appliances, flooring, and labor, plus typical budget ranges for Capital Region homes, hidden costs to plan for, and how to get an accurate estimate from a local contractor."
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
              <span>Kitchen remodel cost in Albany, NY</span>
            </nav>
            <h1 className="blog-hero__title">Kitchen Remodel Cost in Albany, NY: A 2026 Homeowner&apos;s Guide</h1>
            <p className="blog-hero__lede">
              A complete 2026 breakdown of what a kitchen remodel costs in the Capital Region — from
              cabinets and countertops to labor and hidden fees — so you can budget with confidence.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Aug 14, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 8 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img src={featuredImage} alt="Modern renovated kitchen with white shaker cabinets and quartz countertops built in Albany, NY" onError={onImgError} decoding="async" />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  The kitchen is the one room every buyer notices first — and in the Capital Region,
                  it&apos;s also where homeowners get the most use out of their renovation dollars. So
                  what does a kitchen remodel cost in Albany? Most full remodels land between{" "}
                  <strong>$30,000 and $60,000</strong>, with budget refreshes starting near $15,000 and
                  luxury projects pushing well past $100,000. Here&apos;s exactly how those numbers break
                  down in 2026.
                </p>

                <h2>Why Kitchen Remodels Are the Most Popular Renovation in the Capital Region</h2>
                <p>
                  Walk through almost any Albany, Troy, or Schenectady neighborhood and you&apos;ll find
                  charming older homes with kitchens that haven&apos;t been touched in decades. Updating
                  them is one of the smartest investments a homeowner can make — a well-designed
                  kitchen consistently delivers a strong return at resale while making the home more
                  livable right now.
                </p>
                <p>
                  Beyond the resale value, the kitchen is where families actually spend their time:
                  cooking, doing homework, entertaining. A remodel that improves flow, storage, and
                  light pays off every single day. If you&apos;re considering the full scope of what we
                  can do — from kitchen and bath to doors, windows, and decks — start with our{" "}
                  <a href="/#services">services page</a>.
                </p>

                <h2>What Drives Kitchen Remodel Costs in Albany, NY</h2>
                <p>
                  Kitchen pricing is rarely a single number — it&apos;s the sum of several line items that
                  can each swing by thousands of dollars. Understanding where the money goes is the
                  first step to a realistic budget.
                </p>

                <h3>Cabinets</h3>
                <p>
                  Cabinetry is typically the single biggest expense, often accounting for{" "}
                  <strong>30% to 40% of the total budget</strong>. Stock cabinets run the least, while
                  semi-custom and fully custom options climb quickly. Refacing existing boxes is a
                  smart middle path when the layout already works.
                </p>

                <h3>Countertops</h3>
                <p>
                  Countertops generally range from <strong>$50 to $150 per square foot</strong> installed.
                  Laminate sits at the budget end, quartz and granite dominate the mid-range, and
                  marble or quartzite push into luxury territory. Expect most kitchens to use 40 to 60
                  square feet of surface.
                </p>

                <h3>Appliances</h3>
                <p>
                  A basic appliance package starts around <strong>$3,000 to $5,000</strong>, while
                  mid-tier stainless sets run $6,000 to $12,000. Pro-style ranges and built-in
                  refrigerators can add $15,000 or more on their own. Appliances also drive your
                  electrical and gas rough-in needs.
                </p>

                <h3>Flooring</h3>
                <p>
                  Kitchen flooring costs <strong>$5 to $15 per square foot</strong> for most materials —
                  tile, hardwood, or luxury vinyl plank — plus installation. Heated floors are a
                  popular upstate upgrade but add several dollars per square foot in materials and
                  electrical work.
                </p>

                <h3>Labor</h3>
                <p>
                  Labor is the quiet engine behind every kitchen. In the Capital Region, licensed
                  trades for plumbing, electrical, and carpentry typically make up{" "}
                  <strong>20% to 35% of the project</strong>. Quality workmanship is the difference
                  between a kitchen that lasts 5 years and one that lasts 25.
                </p>

                <h2>Typical Kitchen Remodel Budget Ranges for Capital Region Homes</h2>
                <p>
                  Here&apos;s how kitchens tend to break down by scope in the Albany area — use these as
                  realistic starting points rather than exact quotes.
                </p>

                <div className="blog-costcards">
                  {budgetCards.map((card) => (
                    <div className="blog-costcard" key={card.tag}>
                      <span className="blog-costcard__tag">{card.tag}</span>
                      <strong className="blog-costcard__value">{card.value}</strong>
                      <span className="blog-costcard__label">{card.label}</span>
                      <p className="blog-costcard__note">{card.note}</p>
                    </div>
                  ))}
                </div>

                <h2>Hidden Costs Every Albany Homeowner Should Plan For</h2>
                <ul className="blog-list">
                  <li><strong>Permits &amp; inspections</strong> &mdash; required whenever plumbing, electrical, or gas moves, and they add both time and fees.</li>
                  <li><strong>Structural surprises</strong> &mdash; older homes often reveal outdated wiring, cast-iron plumbing, or framing that needs correction once walls open up.</li>
                  <li><strong>Hazardous materials</strong> &mdash; pre-1980 homes may contain asbestos or lead paint that requires licensed abatement.</li>
                  <li><strong>Disposal &amp; dumpster fees</strong> &mdash; demolition debris has to go somewhere, and hauling isn&apos;t free.</li>
                  <li><strong>Temporary kitchen setup</strong> &mdash; a few hundred dollars for a mini fridge, hot plate, and disposables keeps life running during the build.</li>
                  <li><strong>Change orders</strong> &mdash; every decision made after the contract is signed adds cost, so lock in your selections early.</li>
                </ul>

                <h2>How to Get an Accurate Estimate from a Local Contractor</h2>
                <p>
                  The fastest way to a reliable number is to come prepared. Decide on your scope — full
                  remodel, refresh, or just counters — and gather inspiration photos before you call.
                  Ask for an itemized estimate that separates materials and labor, and make sure it
                  clearly states what&apos;s included and what&apos;s not.
                </p>
                <p>
                  Compare at least two or three quotes, but don&apos;t pick on price alone. Look for a
                  licensed, insured contractor who&apos;ll pull permits, provide a realistic timeline, and
                  communicate clearly. When you&apos;re ready for a real number on your kitchen,{" "}
                  <a href="/#quote">request a free estimate</a> and our team will walk you through every
                  line item.
                </p>
                <figure className="blog-inline-image">
                  <img src={cabinetsImage} alt="Custom white shaker kitchen cabinets with brushed brass hardware and quartz countertops installed by RDP Construction" onError={onImgError} decoding="async" />
                  <figcaption>Custom cabinetry and quality countertops are the backbone of a remodel that lasts.</figcaption>
                </figure>
                <p>
                  Want to see the finished result for yourself? Browse our{" "}
                  <a href="/gallery">project gallery</a> for real kitchens and renovations from around
                  the Capital Region.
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