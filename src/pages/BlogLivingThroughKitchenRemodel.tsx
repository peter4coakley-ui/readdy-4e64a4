import { useEffect, useMemo, useState } from "react";
import { absoluteUrl } from "@/seo/routeMeta";
import {
  ArrowRight,
  BadgeCheck,
  Calendar,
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
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp";

const TITLE = "Living Through a Kitchen Remodel | Capital Region";
const H1 = "Living Through a Kitchen Remodel in the Capital Region";
const DESCRIPTION =
  "What a kitchen remodel is really like to live through in the Capital Region — temporary kitchen setup, dust control, and the no-counter stretch.";
const POST_URL = absoluteUrl("/blog/living-through-a-kitchen-remodel-capital-region");
const DATE_PUBLISHED = "2026-12-25";

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogLivingThroughKitchenRemodel() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
          "datePublished": DATE_PUBLISHED,
          "dateModified": DATE_PUBLISHED,
          "mainEntityOfPage": POST_URL,
          "url": POST_URL,
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Living through a kitchen remodel in New York's Capital Region"
          },
          "articleBody":
            "Yes, a household can stay in the home through a kitchen remodel. What decides how bearable the work is comes down to three things settled before demolition: where the temporary kitchen lives, how dust and access are contained, and knowing which stretch of the schedule will be hardest. On RDP Construction Company kitchen projects that hardest stretch is usually after the cabinets are set and shimmed level but before the countertop is templated and installed, because the counter is measured off the cabinet line. RDP Construction Company is a family and owner-led general contractor at 3028 Myrtle Avenue in Rotterdam, NY, fully licensed and insured with 27+ years of combined experience, serving Albany, Rensselaer, Saratoga and Schenectady counties. Kitchen work settles the layout, work triangle and lighting placement on paper before demolition, sets and shims cabinets level first, templates countertops off that line, then follows with backsplash, seams and lighting. Bathroom work puts waterproofing, substrate and slope in before tile. The process runs consultation and planning with a site visit, measurements and a clear estimate; design and material selection; build and install; then a final walkthrough and cleanup. Published work hours are Monday through Friday 7 AM to 6 PM and Saturday 8 AM to 4 PM. Free estimates and same-day estimate requests are available, financing is an option, and the phone number is (518) 461-3771.",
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
              <span>Living through a kitchen remodel</span>
            </nav>
            <h1 className="blog-hero__title">{H1}</h1>
            <p className="blog-hero__lede">
              Most of what makes a kitchen remodel hard to live through is decided before demolition —
              not by the weather, and not by the size of the room.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Dec 25, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 8 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img
                src={featuredImage}
                alt="Remodeled kitchen with white cabinetry, stone countertops and a center island, built by RDP Construction Company in the Capital Region"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  Yes, you can stay in your home through a{" "}
                  <strong>kitchen remodel</strong>. What decides how bearable it is is not how long the
                  job runs — it is three things settled before demolition: where the temporary kitchen
                  lives, how dust and access are contained, and knowing which stretch of the schedule
                  will be the hardest. On our kitchen projects, that hardest stretch is usually after
                  the cabinets are set and shimmed level but before the countertop is templated and
                  installed, because the counter is measured off the cabinet line.
                </p>
                <p>
                  RDP Construction Company is a family and owner-led general contractor at 3028 Myrtle
                  Avenue in Rotterdam. The crew handles demolition, construction, installation and the
                  final cleanup itself, and the company is fully licensed and insured with 27+ years of
                  combined experience across Albany, Rensselaer, Saratoga and Schenectady counties. Here
                  is what living through the work actually looks like, in the order you will meet it.
                </p>

                <h2>Set up the temporary kitchen before demolition day</h2>
                <p>
                  The temporary kitchen is the single decision that most determines how the weeks feel,
                  and it works better when it is made early rather than improvised in the first week.
                  Pick the room first: a basement corner, a laundry room, the back of a garage with a
                  folding table against the wall. What matters is a flat surface at working height and a
                  place to put the fridge where it can be plugged in and opened without moving anything
                  else.
                </p>
                <p>
                  Then think through the appliances in the order you actually use them: refrigerator,
                  microwave, coffee maker, kettle, toaster, and a dishwashing bin. A slow cooker or an
                  electric skillet earns its place because it only needs an outlet, not a range.
                </p>
                <p>
                  The wash setup matters more than the cooking setup, and this is the part people
                  underestimate. Washing dishes in the bathroom sink is the fastest way to resent a
                  remodel. A laundry or utility sink with a bus tub and a drying rack is a far better
                  arrangement, even if it means carrying plates down a flight of stairs. Set that up
                  before demolition, not after the kitchen sink is gone.
                </p>
                <p>
                  Our published work hours are Monday through Friday 7 AM to 6 PM and Saturday 8 AM to
                  4 PM, so the noisiest part of the day starts when the crew arrives and eases after
                  that. Plan around it: which parking spot the trucks need, which door becomes the
                  material path, and what time the house needs to be quiet. Move the everyday items out
                  of the kitchen the night before demolition, on a calm evening, instead of pulling
                  drawers apart while the crew is standing in the driveway waiting to start.
                </p>

                <h2>Plan for the stretch with no countertop</h2>
                <p>
                  This is the part of a kitchen remodel that catches households off guard, and it is
                  not a mistake in the schedule — it is how the work has to run.{" "}
                  <strong>Cabinets are set and shimmed level first</strong>, because the countertop
                  template, the backsplash and every seam downstream are measured off that cabinet line.
                  The counter is not cut from the drawing and it is not measured off the wall; it is
                  measured off the cabinets that are actually in the room.
                </p>
                <p>
                  So there is a real window where the cabinets are in, the room finally looks like a
                  kitchen, and there is no counter, no sink and often no running water at that location.
                  It is the stretch when the room looks finished and cannot be used, which is exactly why
                  it feels longer than it is.
                </p>
                <p>
                  The practical move is to ask at the estimate when the counter gets templated and
                  installed, and then size the temporary kitchen for that window rather than for the
                  whole project. If you set up the folding table and the bus tub for the entire job, you
                  will have spent weeks working around a setup you only needed for part of it. If you
                  plan the kitchen method in more detail, the{" "}
                  <a href="/kitchen-remodeling-rotterdam-ny">kitchen remodeling page</a> walks through
                  the order of cabinets, counter, backsplash and lighting.
                </p>

                <h2>Dust, floors and the path through the house</h2>
                <p>
                  Dust control is not a courtesy — it is the difference between a remodel that stays
                  contained and one that slowly coats the rest of the house. It is set up at the kitchen
                  opening before demolition, so the barrier is in place before the first cabinet comes
                  down rather than after the first cloud.
                </p>
                <p>
                  Along with the containment, three things are worth confirming at the start:
                </p>
                <ul className="blog-list">
                  <li>
                    <strong>One route through the house, kept clear.</strong> Material comes in and
                    debris goes out on the same path. When the route is defined, the rest of the house
                    stays out of the work zone instead of becoming part of it.
                  </li>
                  <li>
                    <strong>Floor protection along that route.</strong> The path from the door to the
                    kitchen takes more traffic than the kitchen does, and it is usually the hallway or
                    the stairs nobody thought to cover.
                  </li>
                  <li>
                    <strong>Daily cleanup, plus a full clean at the end.</strong> Sweeping out at the
                    close of each day is what keeps the dust from migrating overnight, and the full
                    cleanup is step four of our process — the final walkthrough and cleanup that leaves
                    the space clean, not just finished.
                  </li>
                </ul>
                <p>
                  One question worth asking the crew, because it is easy to overlook and annoying to
                  discover: how the HVAC return near the kitchen is handled during demolition. A return
                  duct pulls air from the rooms around it, and drywall dust in the air is exactly what a
                  return will happily carry through the system. It is a small planning detail with a
                  large consequence.
                </p>

                <h2>The messiest days are demolition and tile — plan around them</h2>
                <p>
                  Two stretches produce most of the dust in a kitchen remodel: demolition at the start,
                  and the tile and backsplash work later on. Demolition is obvious. The tile stretch is
                  less so, because cutting tile and mixing thinset generates fine dust that behaves
                  differently from construction debris — it drifts and settles.
                </p>
                <p>
                  If someone in the household works from home, has asthma or allergies, or is sensitive
                  to dust, those are the days to be out of the house if it can be arranged, or the days
                  to keep the containment zipped and settle the window strategy in advance. Opening
                  windows to clear dust works in one season and not another, so it is worth deciding
                  which windows get used and when, rather than making that call in the middle of a tile
                  saw running.
                </p>
                <p>
                  Say it plainly: this is a scheduling question for the estimate, not something to
                  discover mid-project. Naming the sensitive days at the beginning is how they get
                  planned around instead of endured.
                </p>

                <h2>If the bathroom is being remodeled too, keep one usable</h2>
                <p>
                  Combining a kitchen and a bathroom is common, and doing them at the same time is how a
                  manageable project turns into a household with no working sink, no place to cook and no
                  shower. Sequence them instead of running them concurrently.
                </p>
                <p>
                  It is worth understanding why a bathroom cannot simply be rushed. In our bathroom work,{" "}
                  <strong>the waterproofing, substrate and slope go in before any tile is set</strong>.
                  That hidden layer is what protects the ceiling below, and it cannot be compressed or
                  skipped to shorten a disruption. The result is that a bathroom is out of service for a
                  real stretch — not a day, and not a weekend.
                </p>
                <p>
                  That is manageable when the house has a second bathroom. If it has only one full bath,
                  say so at the estimate so the plan can be sequenced around it: which bathroom is worked
                  on first, when it comes back into service, and where everyone goes in between. The{" "}
                  <a href="/bathroom-remodeling-schenectady-ny">bathroom remodeling page</a> covers the
                  order of waterproofing, tile, fixtures and ventilation.
                </p>

                <h2>Decide these before anything is torn out</h2>
                <p>
                  Changes made during a kitchen remodel cost more than changes made before it, and the
                  reason is structural to the way the room gets built. Four decisions are worth locking
                  down first:
                </p>
                <ul className="blog-list">
                  <li>
                    <strong>Layout and work triangle, settled on paper.</strong> The relationship between
                    sink, range and refrigerator decides where everything else goes. Moving that after
                    the cabinets are ordered is not a preference change, it is a redesign.
                  </li>
                  <li>
                    <strong>Lighting placement, decided with the general lighting.</strong> Recessed
                    lights, under-cabinet lighting and any pendant positions are planned together with
                    the layout, because the ceiling is closed and the cabinets are hung around those
                    decisions. Adding a light after the ceiling is finished means opening it again.
                  </li>
                  <li>
                    <strong>Finishes and materials, chosen early and together.</strong> Cabinetry,
                    counters, tile, flooring and trim constrain each other. Choosing the floor after the
                    cabinets arrive is how a project waits on an order it did not have to wait on.
                  </li>
                  <li>
                    <strong>Any change of heart, made before the cabinets are ordered.</strong> This is
                    the deadline that matters most, and it arrives earlier than most homeowners expect.
                  </li>
                </ul>
                <p>
                  The cost consequence of missing that last one is concrete: once the counter is
                  templated off the cabinet line, a later change ripples through the backsplash and every
                  seam that was measured from it. The{" "}
                  <a href="/blog/kitchen-remodel-cost-capital-region-ny">
                    kitchen remodel cost guide for the Capital Region
                  </a>{" "}
                  explains which of those items carry the most weight, so the decisions can be made in
                  the order that protects the budget.
                </p>

                <h2>What a workday actually looks like</h2>
                <p>
                  The crew arrives at 7 AM on weekdays, and the noise is front-loaded: the loud work
                  happens early in the day rather than being spread out until 5 PM. On Saturdays the
                  start is 8 AM. Planning a work-from-home call schedule around that is easier than
                  hoping it will be quiet.
                </p>
                <p>
                  A few small things make the days run smoother. Keep the driveway passable so material
                  can be delivered and loaded without a shuffle. Keep a bathroom accessible to the crew
                  so nobody is wandering through the house looking for one. Secure pets before the door
                  opens, not after — the material path is an open door for most of the day. And get a
                  name and a number for the person leading the job, so questions get answered while they
                  are small instead of piling up until the walkthrough.
                </p>
                <p>
                  What we do not do is quote a week count and hope it holds. The schedule comes in
                  writing with the estimate, built around the actual scope and the material lead times
                  for your selections, because a promised number that ignores those is not a schedule —
                  it is a guess with a date on it.
                </p>

                <h2>When it makes sense to move out instead</h2>
                <p>
                  For a kitchen alone, moving out is usually not necessary. The room is out of service,
                  the rest of the house is not, and a temporary kitchen plus containment covers most
                  households comfortably.
                </p>
                <p>
                  It may make sense in a few specific situations. If the only bathroom is being redone at
                  the same time, the house can lose both its kitchen and its only bath, and that is a
                  different proposition. If the scope is a whole-home renovation rather than a kitchen,
                  the work zone is everywhere at once. And if dust or air quality is a genuine health
                  concern in the household, moving out for the demolition and tile stretches is a
                  reasonable answer rather than an overreaction.
                </p>

                <h2>Get the schedule with the estimate</h2>
                <p>
                  RDP Construction Company gives free estimates, same-day estimate requests are
                  available, financing is an option, and the plan you get includes the sequence, the
                  containment approach and the stretch to plan the temporary kitchen around — before
                  anything is torn out. Call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>, email{" "}
                  <a href="mailto:rdpcc123@gmail.com">rdpcc123@gmail.com</a>, or{" "}
                  <a href="/#quote">request a free estimate</a>. We are at 3028 Myrtle Avenue, Rotterdam,
                  NY 12306, and we work across Albany, Rensselaer, Saratoga and Schenectady counties,
                  including Albany, Schenectady, Troy, Saratoga Springs, Clifton Park, Niskayuna and the
                  towns between. Everything we build is listed on the{" "}
                  <a href="/services">services page</a>, and more articles like this one live on the{" "}
                  <a href="/blog">RDP Construction blog</a>.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Want the schedule before the demolition starts?</h2>
            <p>
              A free on-site visit, measurements, and a written plan and estimate that includes the
              sequence and the temporary-kitchen window.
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