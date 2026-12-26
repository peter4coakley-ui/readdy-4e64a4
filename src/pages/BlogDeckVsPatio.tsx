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
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/544246c4-3df0-45ff-87ff-6eb5114bbf4d_compressed_IMG_9841.webp";

const inlineImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/d48eb0ec-0b17-462d-94d6-229e9d23e359_compressed_1000029559.webp";

const TITLE = "Deck vs. Patio: Which Is Right for Your Capital Region Home?";
const H1 = "Deck or Patio? Choosing the Right Outdoor Living Space in the Capital Region";
const DESCRIPTION =
  "Decks and patios solve different problems on Capital Region lots. Compare elevation, grade, drainage, winter wear and maintenance before you build.";
const POST_URL = absoluteUrl("/blog/deck-vs-patio-capital-region");

const faqs = [
  {
    q: "Can a sloped yard take a patio instead of a deck?",
    a: "Sometimes, but it usually means a retaining wall and imported fill to create a level area, which changes the scope considerably. A deck often handles the same slope with less earthwork because it spans over the grade rather than sitting in it. Which one wins depends on how much slope we are talking about, where the water goes, and whether there is room for a wall that does not crowd the lot line. That is a site-visit question, not a phone question.",
  },
  {
    q: "Which option is easier to remove later?",
    a: "A deck, generally. Decking, railings, and framing can be dismantled and hauled away, and the footings are limited to a few points in the yard. A patio set on a properly compacted base with a retaining wall is effectively permanent — removing it means breaking out material and re-grading. If there is any chance your plans change in a few years, that asymmetry is worth weighing.",
  },
  {
    q: "Can I add a roof or covered structure over each one?",
    a: "A deck frame is already built to carry loads, which makes attaching a pergola or a roof structure more straightforward in structural terms. A patio can carry a pergola too, but it needs proper footings poured at the right depth for our frost conditions rather than posts surface-mounted to the pavers. Either way it should be designed in from the start, not retrofitted, and a qualified professional should confirm what your structure can take.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogDeckVsPatio() {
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
          "headline": H1,
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-11-18",
          "dateModified": "2026-11-18",
          "mainEntityOfPage": POST_URL,
          "url": POST_URL,
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Choosing between a deck and a patio for a home in New York's Capital Region"
          },
          "articleBody":
            "Decks and patios solve different problems on Capital Region lots. A deck is the better answer when the door you step out of sits well above grade, when the yard slopes away from the house, or when you want usable outdoor space without regrading the property. A patio is the better answer when you already have a walkable grade at the door, when you want no stairs, and when low maintenance and a durable surface underfoot matter more than elevation. The deciding factors are rarely aesthetic: they are how high the door sits above grade, how the lot drains, what the soil does through freeze-thaw, and how you will clear snow off the surface in winter. RDP Construction Company, fully licensed and insured, serves residential and commercial clients in Albany, Rensselaer, Saratoga, and Schenectady counties and builds both custom composite decks with vinyl railings and paver patios with retaining walls. The company offers free estimates, same-day estimate response, and flexible financing, and follows a four-step process: consultation and planning with an on-site visit, measurements, and a clear plan and estimate; design and material selection where RDP sources the materials; build and install including demolition, construction, and protecting the property; then a final walkthrough and cleanup."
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
              <a href="/blog">Blog</a>
              <ChevronRight className="h-4 w-4" />
              <span>Deck vs. patio</span>
            </nav>
            <h1 className="blog-hero__title">{H1}</h1>
            <p className="blog-hero__lede">
              Your lot decides this more than a photo does. How high the door sits above grade, where
              the water goes, and how you&apos;ll clear snow off it in February — that&apos;s what
              actually separates a deck from a patio.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Nov 18, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 7 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img
                src={featuredImage}
                alt="Curved paver patio with a charcoal border detail installed by RDP Construction at a Capital Region home"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  <strong>Build a deck if the door you walk out of sits well above grade</strong>, if the
                  yard falls away from the house, or if you want usable outdoor space without regrading
                  the property. <strong>Build a patio if you already have a walkable grade at the
                  door</strong>, want no stairs, and would rather have a durable surface underfoot that
                  you never have to finish. On Capital Region lots the decision is rarely about looks —
                  it&apos;s how high that door sits, how the lot drains, and what you&apos;ll do with a
                  shovel in January. Here&apos;s how to read your own yard before anyone quotes you
                  anything.
                </p>

                <h2>Start by reading your lot, not a catalog</h2>
                <p>
                  The single most useful measurement you can take is the distance from the bottom of your
                  exterior door to the ground directly below it. Everything else follows from that number
                  and where the water goes when it rains.
                </p>
                <p>
                  <strong>If that gap is small and the ground stays level for a while</strong>, you have
                  the conditions a patio is built for. You can walk out and keep walking. A patio follows
                  the grade you already have, and the ground already does the structural work.
                </p>
                <p>
                  <strong>If that gap is a couple of feet or more</strong>, you have a decision to make,
                  and it usually isn&apos;t a free one either way. Something has to bridge the height
                  difference: either a raised structure with stairs, or a retaining wall and several
                  truckloads of fill to create a level pad. A deck is often the leaner answer because it
                  spans over the slope instead of trying to fill it.
                </p>
                <p>
                  Then look at slope. A yard that drops away from the house is a drainage asset — water
                  leaves on its own. A yard that sits flat, or worse, tilts back toward the foundation, is
                  the thing to solve before you talk about surface material. We have walked plenty of
                  Capital Region backyards where the right answer was to fix the grade first and pick the
                  finish second, and saying so up front is cheaper than discovering it halfway through a
                  build.
                </p>

                <h2>Elevation and stairs: the decision you can&apos;t undo</h2>
                <p>
                  Elevation is where deck and patio part company permanently.
                </p>
                <p>
                  A deck raises the living level to meet the house. That&apos;s its whole job. You step
                  out level with your kitchen and the yard drops away beneath you — which is why decks
                  work so well on walk-out basements, on sloped lots, and on second-story spaces over a
                  garage or a lower grade.
                </p>
                <p>
                  The trade-off is stairs. Every raised surface needs a safe way down, and stairs are a
                  real cost item and a real design item. They also change how the space gets used: an
                  outdoor dinner on a deck becomes a decision for anyone with a stroller, a walker, a
                  tray of food, or a dog that has to be let out. Stairs are also where snow and ice
                  concentrate in winter, and where you have to shovel first.
                </p>
                <p>
                  A patio puts you on the ground. No stairs, no transition, no railings unless you want
                  them. If aging in place is part of the long view — or if you host people who don&apos;t
                  do stairs well — that&apos;s an argument no amount of decking sample can beat.
                </p>

                <h2>Drainage, soil, and what freeze-thaw does underneath</h2>
                <p>
                  This is the section most homeowners skip, and it&apos;s the one that decides whether the
                  project is still flat and tight in five years.
                </p>
                <h3>A deck lives above the problem</h3>
                <p>
                  A deck&apos;s structure sits on footings, and the ground underneath stays ground. Water
                  still has to go somewhere, and the grading around the footings and the ledger board
                  matters — but the surface itself is not sitting on soil that heaves every March. That
                  is a genuine advantage on wet, clay-heavy sites where a poured or paved surface would
                  fight the ground every season.
                </p>
                <h3>A patio lives in the problem</h3>
                <p>
                  A patio is only as good as what&apos;s under it. Our freeze-thaw cycles mean water that
                  gets into a base and refreezes will lift and shift whatever sits on top. A patio built
                  on a properly excavated, graded, and compacted base — with the slope designed to shed
                  water away from the house — handles that. One built on an inadequate base will show you
                  heaving, settling, and joints that open within a couple of winters. The pavers
                  aren&apos;t the weak point. The base is.
                </p>
                <p>
                  Soil matters too. Sandy, well-draining ground behaves differently from heavy clay that
                  holds water. We look at what we&apos;re digging into and how water moves across the lot
                  before recommending either option — because the same paver on two different sites is
                  two different projects.
                </p>

                <h2>Winter: shoveling versus plowing, and what salt does</h2>
                <p>
                  Upstate winters make this a maintenance decision as much as a design one.
                </p>
                <p>
                  <strong>A patio is treated like pavement.</strong> You plow it, you shovel it, you
                  scrape it, and you can use an ice melt on it — with some care about what you choose,
                  since aggressive deicers take a toll on any hardscape and on the vegetation you push
                  snow onto. Clearing a patio is straightforward because it&apos;s a continuous surface at
                  ground level, and snow that comes off a roof lands on it where you can reach it.
                </p>
                <p>
                  <strong>A deck is treated more gently.</strong> Composite and wood surfaces both want a
                  plastic shovel or a broom rather than a steel edge, and railings and stairs create
                  edges, corners, and narrow runs that are slower to clear. On a raised deck the stairs
                  need clearing first, or nobody gets to the deck at all. In a heavy snow year, that
                  difference is felt weekly, not once.
                </p>
                <p>
                  Neither option is a problem — but be honest about which winter you&apos;re willing to
                  have. If you want to plow, park the car of snow clearing and be done, a patio matches
                  that habit. If you like the idea of the snow line staying below your living space and
                  you&apos;re fine with a broom and a plastic shovel, a deck is a comfortable winter
                  surface too.
                </p>

                <h2>Maintenance: a finish you renew, or a surface you wash</h2>
                <p>
                  The deck-versus-patio question has a second half that only shows up in year two.
                </p>
                <p>
                  <strong>Decks depend on the material you choose.</strong> Pressure-treated wood needs
                  cleaning and re-sealing or re-staining on a recurring cycle in our climate. Composite
                  needs a periodic wash and debris cleared from between the boards, but no sanding,
                  stripping, or staining. That trade is covered in detail in our{" "}
                  <a href="/blog/composite-vs-wood-decking-capital-region">composite versus wood decking comparison</a>,
                  including the honest limits of composite, so we won&apos;t repeat it here.
                </p>
                <p>
                  <strong>Patios depend on the paving.</strong> Pavers and concrete want occasional
                  sweeping, an annual wash, and attention to joints and polymeric sand where they open
                  up. Weeds in joints are a maintenance item, not a defect. Concrete is simpler still, but
                  it cracks, and it will show every imperfection in the base underneath as it ages.
                </p>
                <p>
                  In plain terms: a deck&apos;s maintenance is either a recurring finishing job or a
                  recurring washing job, depending on material. A patio&apos;s maintenance is sweeping,
                  washing, and keeping the joints tight. Both are manageable. They&apos;re just different
                  chores, and you should pick the one you&apos;ll actually do.
                </p>

                <div className="blog-table-wrap">
                  <table className="blog-table">
                    <thead>
                      <tr>
                        <th>What matters</th>
                        <th>Deck</th>
                        <th>Patio</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Elevation</td>
                        <td>Raises the living level to the door; needs stairs</td>
                        <td>Sits at grade; no stairs required</td>
                      </tr>
                      <tr>
                        <td>Best lot type</td>
                        <td>Sloped, uneven, or a door well above grade</td>
                        <td>Level or gently graded ground at the door</td>
                      </tr>
                      <tr>
                        <td>Upkeep</td>
                        <td>Wash composite, or clean and refinish wood</td>
                        <td>Sweep, wash, and keep joints and sand in good shape</td>
                      </tr>
                      <tr>
                        <td>Winter care</td>
                        <td>Broom or plastic shovel; clear stairs first</td>
                        <td>Plow or shovel like pavement; ice melt with care</td>
                      </tr>
                      <tr>
                        <td>Main structural risk</td>
                        <td>Footings, ledger attachment, and framing detail</td>
                        <td>Base preparation, compaction, and drainage slope</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h2>Materials and finishes for each</h2>
                <p>
                  Which material you choose on either surface changes the maintenance conversation, the
                  feel underfoot, and how the space ages.
                </p>
                <h3>Deck surfaces</h3>
                <p>
                  Composite decking holds color and skips refinishing; wood gives you real boards,
                  warmth, and the option to change the finish later. Both work here. The details that
                  separate a good deck from a mediocre one are behind the surface — footing depth,
                  ledger flashing, joist spacing, and the fastening system. For a fuller breakdown of
                  what drives deck scope, see our{" "}
                  <a href="/blog/custom-deck-cost-capital-region">custom deck cost guide</a> and the{" "}
                  <a href="/deck-building-albany-ny">deck building page</a>, which walks through what a
                  build actually includes.
                </p>
                <h3>Patio surfaces</h3>
                <p>
                  Pavers give you pattern, color variation, and the ability to lift and reset a section if
                  something underneath needs attention. Concrete gives you a continuous surface and a
                  tighter budget, at the cost of visible cracking as it ages. A paver patio also handles
                  grade changes gracefully — a retaining wall, a step, and a curved edge can all be built
                  into it, which is exactly what our{" "}
                  <a href="/blog/patio-installation-cost">patio installation guide</a> covers when it
                  breaks down what shapes the scope.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={inlineImage}
                    alt="Completed composite deck with white vinyl railings and outdoor seating by RDP Construction in the Capital Region"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    A finished composite deck with white vinyl railings. The railings do more work than
                    people expect — they define the space, and on a raised deck they are a safety
                    component first and a design choice second.
                  </figcaption>
                </figure>

                <h2>How you&apos;ll actually use it — and what buyers notice</h2>
                <p>
                  Use matters more than resale, but both are worth thinking about honestly.
                </p>
                <p>
                  <strong>Grilling and dining</strong> work on either surface. What changes is the walk
                  from the kitchen: level and direct on a deck, one grade transition on a patio.
                </p>
                <p>
                  <strong>Kids and dogs</strong> tend to favor whatever is closest to the lawn, and a
                  ground-level patio removes the fall risk that stairs introduce. A deck with railings is
                  a contained space, which some families prefer for exactly the same reason.
                </p>
                <p>
                  <strong>Hot tubs and heavy features</strong> need structural planning either way — a
                  deck has to be framed for the load, and a patio needs a properly designed base and, in
                  most cases, a slab. Neither is a drop-in decision.
                </p>
                <p>
                  On resale, be careful with confident claims. What we can say from experience is
                  perception: buyers read a deck as a room, and they read a patio as a well-finished yard.
                  Which one reads as added value depends on the house, the lot, and the market at the
                  time. Anyone quoting you a specific return on an outdoor project is guessing.
                </p>

                <h2>What the design and build looks like with RDP</h2>
                <p>
                  We use the same four steps on a deck or a patio, and the order matters as much as the
                  content.
                </p>
                <p>
                  <strong>1. Consultation and planning.</strong> A site visit, measurements, and an honest
                  read of your grade and drainage. You get a clear plan and a written estimate before
                  anything is ordered. Estimates are free, and same-day estimate requests are available
                  if you&apos;re trying to make a decision quickly.
                </p>
                <p>
                  <strong>2. Design and material selection.</strong> Decking or paving, railings, stairs,
                  walls, and edge details, chosen with guidance and sourced by us. This is where the
                  layout gets settled — and where we&apos;ll tell you if one option is fighting your lot.
                </p>
                <p>
                  <strong>3. Build and install.</strong> Demolition of anything existing, construction, and
                  protecting the property while we&apos;re in it — access routes, lawn, and the house
                  itself.
                </p>
                <p>
                  <strong>4. Final walkthrough and cleanup.</strong> We review the finished work with you,
                  handle the last details, and leave the site clean.
                </p>
                <p>
                  You can see how these come out in the{" "}
                  <a href="/gallery">project gallery</a> — a full composite deck with white vinyl
                  railings and a stair system, and a curved retaining-wall paver patio with a pathway and
                  lit pillars. Two different lots, two different answers. Everything we build across
                  residential and commercial work is on the{" "}
                  <a href="/services">services page</a>.
                </p>

                <h2>When each one is the wrong call</h2>
                <p>
                  We would rather tell you this now than halfway through a build.
                </p>
                <p>
                  <strong>A deck is the wrong call</strong> when the grade at the door is already
                  walkable and level — you would be paying to build stairs and a structure to solve a
                  problem you don&apos;t have. It&apos;s also usually the wrong call when the owner knows
                  they will not maintain a wood surface and does not want to pay for composite, or when a
                  tight lot line leaves no room for a structure and its stairs.
                </p>
                <p>
                  <strong>A patio is the wrong call</strong> when the door sits high enough that it would
                  need a retaining wall and significant fill to reach grade — that earthwork can cost more
                  than the patio itself and it changes how water moves across the whole yard. It&apos;s
                  also the wrong call on a site with a chronic drainage problem that hasn&apos;t been
                  solved, or where the ground is unstable enough that a paved surface will fight it
                  indefinitely.
                </p>
                <p>
                  And there is a third answer worth saying out loud: sometimes the right move is to fix
                  the grade, the downspouts, or the drainage first and build the surface next season.
                  Anyone who tells you otherwise is selling a surface, not solving a yard.
                </p>

                <h2>Frequently asked questions</h2>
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

                <h2>Next step</h2>
                <p>
                  The useful thing to do before you commit to either option is have someone stand in your
                  yard and read the grade. Our consultation is free: a site visit, measurements, a clear
                  plan and estimate, and a straight answer about which surface your lot actually suits —
                  including the case where the answer is neither, yet. Call{" "}
                  <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> Monday to Friday 7am–6pm or Saturday 8am–4pm,
                  or <a href="/#quote">request a free estimate</a>. Same-day estimate requests are
                  available, financing is an option if you would rather spread the cost, and we work
                  across Albany, Rensselaer, Saratoga, and Schenectady counties. If your town is not on
                  that list, call and ask — it is usually worth the conversation.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Deck or patio — the answer is in your grade.</h2>
            <p>Book a free on-site visit and we&apos;ll read the slope, the drainage, and the door height before recommending anything.</p>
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
            <a href="/deck-building-albany-ny">Deck building</a>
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