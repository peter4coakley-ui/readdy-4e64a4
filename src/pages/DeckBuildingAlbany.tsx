import { useEffect, useMemo, useState } from "react";
import { absoluteUrl } from "@/seo/routeMeta";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  Clock3,
  Landmark,
  Menu,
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

const featuredImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/4ef17d30-3a19-4c21-b666-a0d9f128fcd5_compressed_IMG_9840.webp";

const frameImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/cf990722-05eb-4f41-8efa-7a15259088eb_compressed_image000002-2.webp";

const compositeImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/d48eb0ec-0b17-462d-94d6-229e9d23e359_compressed_1000029559.webp";

const balconyImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/9ef84380-53c2-453f-971f-f64546530858_compressed_images.webp";

const porchImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/6a6d73b9-ebd1-460d-8e03-3cfa8eadcec8_compressed_image000007-2.webp";

const TITLE = "Deck Building in Albany, NY | RDP Construction";
const DESCRIPTION =
  "Custom composite and pressure-treated wood decks, railings, stairs and porch rebuilds built by RDP Construction across Albany, Rensselaer, Saratoga and Schenectady counties. Free estimates.";

const processSteps = [
  {
    number: "01",
    title: "Consultation & planning",
    text: "You tell us how you want to use the deck — cookouts, kids, a quiet morning coffee, or all three. We visit the site, measure, look at the grade and the house attachment, and give you a clear plan and a written estimate. Free.",
  },
  {
    number: "02",
    title: "Design & material selection",
    text: "You choose the decking, railing, stair layout, and finish details with guidance instead of guesswork. We flag the choices that look right in a showroom but won't hold up through an upstate winter, and source materials against a real timeline.",
  },
  {
    number: "03",
    title: "Build & install",
    text: "Footings get set, the frame gets built, and the decking, railing, and stairs go on in sequence. We protect your lawn and siding while we work, and keep the site clear so the deck is usable again as soon as the surface is down.",
  },
  {
    number: "04",
    title: "Final walkthrough & cleanup",
    text: "You walk the finished deck with us — check the stairs, the railing, the board spacing, the transitions — and we handle anything that isn't right. Then we clean up and leave. Backed by on-time completion and a 100% satisfaction guarantee.",
  },
];

const whyChoose = [
  {
    icon: ShieldCheck,
    title: "Licensed & insured",
    text: "Fully licensed and insured for residential and commercial work across the Capital Region.",
  },
  {
    icon: Sparkles,
    title: "27+ years combined",
    text: "Decades of hands-on carpentry behind every deck we frame, board, and rail.",
  },
  {
    icon: Clock3,
    title: "On-time & premium",
    text: "Premium materials only — top-grade lumber and composite decking — on a schedule we set with you.",
  },
  {
    icon: BadgeCheck,
    title: "100% satisfaction",
    text: "We stand behind the finished deck, and we don't call the job done until you do.",
  },
];

const faqs = [
  {
    q: "Do I need a permit for a deck in Albany or Saratoga County?",
    a: (
      <>
        Requirements vary by municipality, and they can depend on things like deck height, how far the
        deck sits from the property line, and how it ties into the house. We don&apos;t guess at it — as
        part of planning, we walk through what your town requires before any work starts, so the deck
        you get is the deck that gets approved.
      </>
    ),
  },
  {
    q: "Can you replace an existing deck instead of building new?",
    a: (
      <>
        Often, yes — and it&apos;s usually the better value if the footings and the house attachment are
        sound. We look at the frame first, because re-boarding a deck on a tired or undersized frame
        just buys you a few years. If the structure needs to change, we&apos;ll tell you that plainly
        instead of covering it up with new boards.
      </>
    ),
  },
  {
    q: "What is the best deck material for upstate New York winters?",
    a: (
      <>
        Composite is the easier long-term answer for a main-use deck — it doesn&apos;t need annual
        sealing or staining, and it handles freeze-thaw and moisture without the cracking and splintering
        you get from neglected wood. Pressure-treated wood still makes sense on smaller projects, tighter
        budgets, and for homeowners who genuinely want real boards and don&apos;t mind the upkeep. Our{" "}
        <a href="/blog/composite-vs-wood-decking-capital-region">composite vs. wood decking guide</a>{" "}
        walks through the trade-offs in detail.
      </>
    ),
  },
  {
    q: "How soon can I get an estimate?",
    a: (
      <>
        We offer free estimates, and a same-day estimate request is available on the site if you&apos;re
        ready to move. Call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> or{" "}
        <a href="/#quote">request a free estimate</a> through the contact form. Financing is available
        if the scope turns out bigger than expected.
      </>
    ),
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function DeckBuildingAlbany() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!window.location.hash) return;
    const id = window.location.hash.slice(1);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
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
          "name": "Deck Building in Albany & the Capital Region",
          "serviceType": "Deck building, deck replacement, and porch rebuilds",
          "description": DESCRIPTION,
          "url": absoluteUrl("/deck-building-albany-ny"),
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
            },
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "areaServed": [
            "Albany County",
            "Rensselaer County",
            "Saratoga County",
            "Schenectady County"
          ]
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
              <a key={href} href={href} className={label === "Services" ? "desktop-nav__active" : ""}>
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
              <ChevronRight className="h-4 w-4" />
              <a href="/services">Services</a>
              <ChevronRight className="h-4 w-4" />
              <span>Deck building</span>
            </nav>
            <h1 className="blog-hero__title">Deck Building in Albany &amp; the Capital Region</h1>
            <p className="blog-hero__lede">
              RDP Construction Company is a fully licensed and insured contractor that designs and
              builds custom composite and pressure-treated wood decks, railings, stair systems, and
              porch rebuilds for homeowners across Albany, Rensselaer, Saratoga, and Schenectady
              counties in New York&apos;s Capital Region. Estimates are always free — same-day estimate
              requests included — and financing is available. Call{" "}
              <a href={PHONE_LINK} className="hero-phone-link">{PHONE_DISPLAY}</a> to talk through your
              deck, or send the details through the site and we&apos;ll come measure and price it
              properly.
            </p>
            <div className="blog-meta">
              <span><ShieldCheck className="h-4 w-4" /> Licensed &amp; insured</span>
              <span><Clock3 className="h-4 w-4" /> Free estimates</span>
              <span><BadgeCheck className="h-4 w-4" /> 27+ years combined</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img
                src={featuredImage}
                alt="Custom composite deck with white vinyl railings and multi-tier stair system built by RDP Construction"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <h2>What a deck build with RDP includes</h2>
                <p>
                  A deck is a structure that lives outside in the worst weather the year has to offer,
                  so most of the work that determines whether it lasts happens before a single board of
                  decking goes down. We build in a fixed order, and each stage maps to a step in the
                  process we use on every project.
                </p>

                <h3>Footings and framing</h3>
                <p>
                  This is the part nobody sees and the part that decides everything. Footings have to
                  sit below the frost line — in this climate, a footing that heaves a few inches over
                  winter will lift the frame with it and open gaps at the house. We size the framing to
                  the load it actually carries, including snow load, and pay attention to how the deck
                  attaches to the house: a proper ledger connection with correct flashing is what keeps
                  water from getting behind your siding and into the rim.
                </p>

                <h3>Decking</h3>
                <p>
                  Board direction, spacing, and fastening all affect how the deck sheds water and how
                  it feels underfoot. Spacing has to allow for expansion and for debris to wash through,
                  and the fastening pattern has to keep boards flat season after season instead of
                  cupping and lifting at the ends.
                </p>

                <h3>Railings</h3>
                <p>
                  A railing is a safety system before it&apos;s a design feature. Post attachment, rail
                  height, and baluster spacing all matter, and on a raised deck they matter even more.
                  We install vinyl and black metal railings, and we make sure the posts are anchored to
                  something structural rather than just to the decking.
                </p>

                <h3>Stairs</h3>
                <p>
                  Stairs are where most decks feel wrong. Consistent rise and run, a landing that makes
                  sense at the grade, and a handrail at the right height on every flight are the
                  difference between stairs that feel solid and stairs that feel like an afterthought.
                  Multi-tier stair systems get planned with the deck, not added at the end.
                </p>

                <h3>Finishing</h3>
                <p>
                  Fascia, trim, board transitions at the house, and the way the last course meets the
                  edge are what make a deck read as built rather than assembled. This is also where we
                  clean up the site — the deck is finished when the yard is too.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={frameImage}
                    alt="Pressure-treated wood deck frame with new vertical baluster railings installed in a wooded backyard by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    Framing, footings, and railing posts go in first — everything above them depends on
                    getting this stage right.
                  </figcaption>
                </figure>

                <h2>Composite or pressure-treated wood?</h2>
                <p>
                  This is the first real decision on almost every deck, and the honest answer is that
                  both are good materials used for different reasons. Here&apos;s the trade-off without a
                  sales pitch.
                </p>

                <h3>Upfront behavior</h3>
                <p>
                  Pressure-treated wood arrives as lumber: it&apos;s workable, forgiving on site, and it
                  will shrink, check, and move a little as it dries through its first season. Composite
                  arrives as a finished board — consistent in color and dimension, and it stays that
                  way. Wood gives you a surface you can sand and refinish later; composite gives you a
                  surface you mostly just wash.
                </p>

                <h3>Maintenance over the years</h3>
                <p>
                  Wood needs cleaning and re-sealing or staining on a regular cycle to keep water out
                  and hold its color, and that cycle comes around faster here than in milder climates.
                  Composite needs an occasional wash. The honest caveat: composite isn&apos;t
                  maintenance-free forever — it can hold pollen and grit, it gets warm in direct
                  summer sun, and a scratched or scorched board is harder to repair than a wood board
                  you can sand and re-stain.
                </p>

                <h3>Handling a Capital Region winter</h3>
                <p>
                  Freeze-thaw is the real test. Water gets into wood, freezes, expands, and opens up
                  checks and end grain — which is why neglected wood decking fails at the board ends and
                  around fasteners first. Composite handles moisture without absorbing it. Neither
                  material likes being ignored: snow and ice still need to be cleared, and a metal
                  shovel dragged across either surface does damage, so we recommend a plastic edge.
                </p>

                <h3>Appearance</h3>
                <p>
                  Composite has improved dramatically and reads convincingly as wood from a few feet
                  away, with consistent color board to board. Real wood still has the grain and warmth
                  that nothing manufactured quite matches, and it weathers into a silver-gray if you
                  choose to let it.
                </p>

                <h3>When each is the better choice</h3>
                <p>
                  <strong>Composite earns its keep</strong> on a main-use deck you plan to keep, on a
                  deck in a shaded or damp spot that never dries out properly, and for anyone who knows
                  they won&apos;t keep up with annual sealing. <strong>Pressure-treated wood</strong>{" "}
                  still makes sense on smaller or secondary decks, when the budget is the deciding
                  factor, and for homeowners who want genuine wood and don&apos;t mind the upkeep. If
                  it&apos;s a close call, we&apos;ll tell you which side of the line your deck sits on
                  during the site visit — and our{" "}
                  <a href="/blog/composite-vs-wood-decking-capital-region">
                    composite vs. wood decking guide
                  </a>{" "}
                  goes deeper on the comparison.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={compositeImage}
                    alt="Completed composite deck with white railings and outdoor furniture by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    Composite decking with vinyl railings — a surface that gets washed instead of
                    sealed and stained every year.
                  </figcaption>
                </figure>

                <h2>Decks we build</h2>
                <p>
                  Decks aren&apos;t one product. What we build most across the Capital Region:
                </p>

                <h3>Ground-level decks</h3>
                <p>
                  Low decks that step straight out to the yard. The detail work here is drainage and
                  grade — keeping soil and mulch from sitting against the frame, and making sure the
                  deck doesn&apos;t trap water against the foundation.
                </p>

                <h3>Raised and second-story decks</h3>
                <p>
                  Height changes the structural math and the railing requirements. We build raised decks
                  with proper post bracing, and second-floor balcony decks framed and finished so the
                  underside reads as intentional from the yard.
                </p>

                <h3>Multi-tier decks with stair systems</h3>
                <p>
                  Two levels with a landing between them, or a single level with a proper stair run down
                  to grade. These get planned as one structure so the stairs land somewhere sensible
                  rather than wherever they happen to fit.
                </p>

                <h3>Porch rebuilds</h3>
                <p>
                  When a porch has gone soft at the decking and the railings, we rebuild it — framing,
                  surface, railings, and trim — so the entry to the house looks and feels solid again.
                  Often paired with a new entry door while the porch is open.
                </p>

                <h3>Railings and stairs</h3>
                <p>
                  Vinyl and black metal railing systems, newel and post replacement, and stair
                  rebuilds — including retrofitting railings on an existing deck that never had proper
                  ones. If you&apos;re staying in the house rather than replacing the deck, this is
                  usually the work that changes how safe it feels.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={balconyImage}
                    alt="Second-floor residential balcony deck with black railings and wood frame by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    A second-floor balcony deck with black metal railings — height drives both the
                    structure and the railing spec.
                  </figcaption>
                </figure>

                <h2>What shapes a deck estimate</h2>
                <p>
                  We don&apos;t publish deck figures because two decks of the same footprint can be very
                  different projects. What we can tell you is what moves the number, so you can see
                  where your own scope is likely to land.
                </p>

                <h3>Size and height</h3>
                <p>
                  Square footage matters, but height changes the work more than most people expect. A
                  deck three feet off the ground and one twelve feet up need different footings,
                  different bracing, and different railing. Two levels means two of everything.
                </p>

                <h3>Grade and access to the build site</h3>
                <p>
                  A sloping yard, a tight side yard, a fence in the way, or a deck that can only be
                  reached by carrying material through the house all add real labor. Easy access keeps
                  a project efficient; difficult access doesn&apos;t get cheaper, it just gets hidden in
                  a lower estimate you&apos;ll regret later.
                </p>

                <h3>Whether an old deck has to come out</h3>
                <p>
                  Demolition and disposal is its own scope, and so is what we find underneath.
                  Sometimes the footings can be reused; often they can&apos;t. We look before we price
                  so removal isn&apos;t a surprise line item mid-project.
                </p>

                <h3>Material choice</h3>
                <p>
                  Composite versus pressure-treated wood is the biggest single lever, and railing
                  material moves it too. Board selection within a material — thickness, profile,
                  finish — matters as well.
                </p>

                <h3>Railing and stair configuration</h3>
                <p>
                  Railing runs are priced by length and complexity: a straight run is one thing, but
                  corners, angled sections, gates, and multiple stair flights are another. Stairs are
                  priced by configuration, not just count.
                </p>

                <h3>Site conditions</h3>
                <p>
                  Drainage problems, ledge or hard digging, mature plantings that need protecting, and
                  how the deck ties into existing siding all affect the plan. Capital Region housing
                  stock ranges from new builds to century homes, and what&apos;s behind the siding on
                  the attachment point varies accordingly.
                </p>
                <p>
                  We price each project after visiting and measuring it — that&apos;s the only way to
                  give you a number that holds. The estimate is free, and a same-day estimate request is
                  available if you need to move quickly. You can see finished decks and outdoor work in
                  our <a href="/gallery">project gallery</a>, and the full range of what we build is on
                  the <a href="/services">services page</a>.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={porchImage}
                    alt="Front porch rebuild with gray composite decking, white vinyl railings, and a new red entry door by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    A porch rebuild in gray composite with white vinyl railings — framing, surface, and
                    railings replaced together.
                  </figcaption>
                </figure>
              </div>
            </article>
          </div>
        </section>

        <section className="process section">
          <div className="container process__grid">
            <div className="process__intro">
              <div className="section-label">
                <span className="section-label__line" /> How we work
              </div>
              <h2>Our process</h2>
              <p>
                The same four steps on every deck, from a railing replacement to a two-level build with
                stairs — so you always know what happens next, what we need from you, and who to call.
              </p>
              <a href="/#quote" className="button button--yellow whitespace-nowrap">
                Request a free estimate <ArrowRight className="h-5 w-5" />
              </a>
            </div>
            <ol className="process__steps">
              {processSteps.map((step) => (
                <li key={step.number}>
                  <span>{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="services-why section">
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <div className="section-label">
                  <span className="section-label__line" /> Why RDP Construction
                </div>
                <h2 style={{ color: "#fff" }}>Why homeowners choose us</h2>
              </div>
              <p style={{ color: "#c5d0c8" }}>
                Free estimates on every deck, a same-day estimate request available on the site, and
                financing if the scope turns out bigger than planned — plus a crew that shows up and
                communicates.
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

        <section className="service-area section">
          <div className="container service-area__grid">
            <div className="service-area__copy">
              <div className="section-label">
                <span className="section-label__line" /> Service area
              </div>
              <h2>Decks across the Capital Region.</h2>
              <p>
                We build decks in Albany, Rensselaer, Saratoga, and Schenectady counties — including
                Albany, Troy, and Saratoga. Hours are Mon&ndash;Fri 7am&ndash;6pm and Sat
                8am&ndash;4pm. If your town isn&apos;t listed, call anyway and we&apos;ll tell you
                honestly whether we cover it.
              </p>
              <a href={PHONE_LINK} className="text-link text-link--dark">
                Call {PHONE_DISPLAY} <ArrowRight />
              </a>
              <div className="footer-hours">
                <Clock3 /> Mon&ndash;Fri 7am&ndash;6pm &middot; Sat 8am&ndash;4pm
              </div>
            </div>
            <div className="service-area__map">
              <iframe
                title="Map of Albany, New York and the Capital Region deck building service area"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d188778.593026613!2d-73.9562!3d42.6526!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89de0a3d8e2f8f7f%3A0x3d6f2b6a6b8c0c5f!2sAlbany%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <article className="blog-article">
              <div className="blog-article__wrap">
                <h2>Deck building questions, answered</h2>
                <div className="blog-faq">
                  {faqs.map((item, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div
                        className={`blog-faq__item ${isOpen ? "blog-faq__item--open" : ""}`}
                        key={item.q}
                      >
                        <button
                          type="button"
                          className="blog-faq__q"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                        >
                          {item.q}
                          <ChevronDown />
                        </button>
                        {isOpen && <div className="blog-faq__a"><p>{item.a}</p></div>}
                      </div>
                    );
                  })}
                </div>

                <h2>Ready to talk about your deck?</h2>
                <p>
                  Call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> and we&apos;ll set up a free on-site
                  visit, or <a href="/#quote">request a free estimate</a> through the contact form and
                  we&apos;ll get back to you with a time. If you&apos;re weighing other projects at the
                  same time, our{" "}
                  <a href="/bathroom-remodeling-schenectady-ny">bathroom remodeling page</a> and our guides on{" "}
                  <a href="/blog/kitchen-remodel-cost-capital-region-ny">kitchen remodel cost</a> explain
                  what shapes those estimates the same honest way.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Start with a free estimate.</h2>
            <p>
              Tell us how you want to use the deck. We&apos;ll come measure it, look at the grade, and
              tell you what it takes — new build or replacement.
            </p>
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
            <a href="/commercial-renovations-albany-ny">Commercial renovations</a>
            <a href="/deck-building-albany-ny">Deck building</a>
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