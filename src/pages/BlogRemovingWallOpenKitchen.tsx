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
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp";

const inlineImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/f36929a3-10e5-4c0f-bcd7-d3e0149f12dd_compressed_07d466b4-2971-4153-b1e6-2e8b3093e8a8_compressed_image000003-2-opt.webp";

const TITLE = "Removing a Wall to Open Your Kitchen | RDP Construction";
const H1 = "Can You Remove a Wall to Open Up Your Kitchen? What to Know First";
const DESCRIPTION =
  "Thinking about removing a wall to open up your kitchen in the Capital Region? Learn what to check first, how the work is sequenced, and when not to do it.";
const POST_URL = absoluteUrl("/blog/removing-wall-open-kitchen-capital-region");

const faqs = [
  {
    q: "How can I tell if a wall is load-bearing?",
    a: "You can form a suspicion, but you cannot settle it yourself. A wall running perpendicular to the floor joists, a wall near the middle of the house, or a wall with another wall stacked above it on the second floor are all worth questioning. None of those signs is proof, and plenty of load-bearing walls look like ordinary partition walls. The determination belongs to a structural engineer or your local building department, and it should be made in writing before anyone designs the opening.",
  },
  {
    q: "Do I need a permit to remove a wall?",
    a: "Usually yes, and structural work is the category municipalities watch most closely. Requirements are set by your own town or city, so the answer for a Rotterdam address and a Troy address can differ. Call your building department with the specific scope — which wall, how wide the opening, and whether a beam is involved — before work starts, and ask what inspections they require along the way. Skipping that step is a common reason a project stalls at resale.",
  },
  {
    q: "Can we keep the kitchen usable while the wall comes out?",
    a: "Sometimes, partially. If the work is limited to one wall and the sink and range stay connected, a temporary prep area elsewhere — a basement table, a laundry counter, a plug-in appliance setup — can carry a household through much of it. If the scope turns into a full kitchen remodel with new cabinetry and counters, plan on the kitchen being out of service for the duration. We set that expectation during planning rather than in week one of demolition, because it changes how a family plans meals.",
  },
];

const steps = [
  {
    num: "01",
    title: "Engineer and drawing",
    body: "A structural engineer determines whether the wall carries load and, if it does, what size beam or header replaces it. That determination gets drawn before anything is priced or ordered, because it decides the whole scope.",
  },
  {
    num: "02",
    title: "Permits and inspections",
    body: "The scope, the drawing and the engineer's letter go to your municipality. Structural work usually needs a permit and at least two inspections — one before the wall is closed up, one after. Confirm the requirements with your own town or city.",
  },
  {
    num: "03",
    title: "Temporary shoring",
    body: "Before a stud comes out, the load above is carried temporarily by posts and beams on both sides of the opening. This is the step nobody photographs and the one that keeps the floor above from moving.",
  },
  {
    num: "04",
    title: "Demolition",
    body: "The wall comes out to the opening the drawings specify — no more, no less. Dust control, floor protection and a defined path through the house all go in first.",
  },
  {
    num: "05",
    title: "Beam or header install",
    body: "The permanent beam or header goes in, gets properly bearing on both ends, and is strapped and nailed per the drawing. Only then does the shoring come out.",
  },
  {
    num: "06",
    title: "Rerouting mechanicals",
    body: "Electrical, plumbing and heating runs that lived in the wall get relocated into the ceiling, a nearby wall, or a soffit — designed rather than improvised.",
  },
  {
    num: "07",
    title: "Closing up",
    body: "Framing gets inspected, then insulation, drywall, tape and finish. Ceiling and wall patches get blended into the existing surfaces, which is harder than new drywall in an empty room.",
  },
  {
    num: "08",
    title: "Finishing, flooring and final inspection",
    body: "Trim, paint, and flooring that has to meet an existing floor line. Then the final inspection and a walkthrough where the opening, the transitions and the mechanicals all get checked together.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogRemovingWallOpenKitchen() {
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
          "datePublished": "2026-12-03",
          "dateModified": "2026-12-03",
          "mainEntityOfPage": POST_URL,
          "url": POST_URL,
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Removing a wall to open up a kitchen in New York's Capital Region"
          },
          "articleBody":
            "Often a wall between a kitchen and an adjoining room can come out, but only after two questions are answered: does the wall carry load, and what runs inside it. Nobody should decide by knocking on the drywall. A structural engineer or the local building department settles whether the wall is load-bearing, and only then can a design be drawn. RDP Construction Company is a general contractor based in Rotterdam, NY with 27+ years of combined experience, fully licensed and insured, serving Albany, Schenectady, Troy, Saratoga Springs and the towns in between. The company takes a planning-first approach: layout, work triangle and lighting are settled before any demolition, and kitchen remodels include cabinetry, countertops, backsplash, tile, flooring and trim. Free estimates and same-day estimate requests are available, financing is an option, and the phone number is (518) 461-3771. The sequence for opening a wall runs structural engineer and drawing, permits and inspections, temporary shoring, demolition, installing the beam or header, rerouting electrical, plumbing and heating runs, closing up with insulation and drywall, then trim, flooring and a final inspection."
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
              <a href="/blog">Blog</a>
              <ChevronRight className="h-4 w-4" />
              <span>Removing a wall to open a kitchen</span>
            </nav>
            <h1 className="blog-hero__title">{H1}</h1>
            <p className="blog-hero__lede">
              Sometimes the wall can come out and sometimes it is the wrong project entirely. The
              difference is decided before demolition — by an engineer, a drawing and a look inside the
              wall.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Dec 3, 2026</span>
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
                alt="Open kitchen with white shaker cabinetry, dark stone countertops and a clear sightline into the adjoining room, remodeled by RDP Construction Company"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  Often, yes — you can <strong>remove a wall to open your kitchen</strong>, but only after
                  two questions are answered: does that wall carry load, and what runs inside it? Nobody
                  should decide by knocking on the drywall and listening. Whether a wall is structural is
                  determined by a structural engineer or your local building department, and that
                  determination comes before any design, any order and any demolition. Get it wrong and
                  you are not opening a kitchen, you are loading a floor that was never meant to carry
                  that span.
                </p>
                <p>
                  RDP Construction Company opens up kitchens across Rotterdam, Albany, Schenectady, Troy,
                  Saratoga Springs and the towns in between, and the order of work never starts with a
                  sledgehammer. Here is what actually gets checked, what the work involves, and the cases
                  where leaving the wall alone is the better project.
                </p>

                <h2>&ldquo;It&rsquo;s probably not load-bearing&rdquo; is not good enough</h2>
                <p>
                  This is the most expensive sentence in home renovation, and it is usually said by
                  somebody standing in a doorway with a coffee. A wall can look like a thin interior
                  partition and still be carrying the floor above it. It can look thick and substantial
                  and be doing nothing at all. Thickness, colour, whether it sounds hollow, whether it has
                  a door in it — none of those settle the question.
                </p>
                <p>
                  <strong>Load does not stop at the wall you are looking at.</strong> The floor above
                  spans between joists; the joists land on something; that something is often a wall
                  running perpendicular to them, sometimes near the middle of the house. From there the
                  load continues down through the framing to the foundation. A wall in that path is
                  structural even if it looks ordinary, even if a previous owner already cut a doorway
                  through it, and even if a contractor once told you it was fine. Opening it up without
                  replacing what it carries sends that load somewhere it was never designed to go — and
                  the symptom shows up later as a sloped floor, cracked plaster above a door, or a
                  sticking window on the second floor.
                </p>
                <p>
                  <strong>An engineer&rsquo;s determination comes before design.</strong> That is not
                  bureaucracy, it is the only way the project gets priced honestly. The engineer decides
                  whether the wall carries load. If it does, they size the beam or header that replaces
                  it, which in turn decides how wide the opening can be, how much bearing the beam needs
                  at each end, and whether a post has to land somewhere in the middle of your new open
                  plan. Every one of those answers changes the design. Designing first and engineering
                  afterwards is how a beautiful drawing becomes an expensive change order.
                </p>

                <h2>What may be inside the wall</h2>
                <p>
                  Load is only half the question. The other half is what was run through that cavity
                  over the last several decades, because the wall you want gone is often the most
                  convenient place in the house for trades to have put things.
                </p>
                <p>
                  <strong>Electrical.</strong> Outlets, switches, and the cable feeding them are the
                  obvious find. The less obvious one is a circuit that passes through the wall on its way
                  somewhere else, or a junction box buried in the cavity — both of which have to be
                  relocated to a reachable location, not simply abandoned in a wall that no longer exists.
                </p>
                <p>
                  <strong>Plumbing.</strong> In a kitchen wall, this can be a supply line to a sink or
                  dishwasher, or a drain and vent stack running up through the house. A vent stack is
                  often the single most awkward thing to move, because it has to stay vertical and it has
                  to keep going up through the roof. If the wall hides one, the plan changes: sometimes
                  the stack gets furred into a shallow chase, sometimes it becomes a deliberate column,
                  sometimes the opening gets narrower than you wanted.
                </p>
                <p>
                  <strong>Heating and cooling.</strong> Ductwork, a return air path, or baseboard and
                  radiator piping. A return path in particular is easy to lose and hard to replace — close
                  it off and the rooms on either side get stuffy and noisy, and nobody connects the two
                  facts until winter.
                </p>
                <p>
                  This is why the honest answer to &ldquo;how much does it cost to take this wall
                  out?&rdquo; is that nobody knows until the cavity is inspected. What is behind the
                  drywall is the single most common reason a straightforward opening turns into a bigger
                  project, and it is the reason we look before promising anything.
                </p>

                <h2>How the work is sequenced</h2>
                <p>
                  Order is not a formality here. Each step exists because doing it out of sequence costs
                  more or creates a safety problem, and some steps cannot be undone once passed.
                </p>
                <div className="blog-costcards">
                  {steps.slice(0, 3).map((step) => (
                    <div className="blog-costcard" key={step.num}>
                      <span className="blog-costcard__tag">{step.num} &middot; {step.title}</span>
                      <p className="blog-costcard__note">{step.body}</p>
                    </div>
                  ))}
                </div>
                <ul className="blog-list">
                  {steps.slice(3).map((step) => (
                    <li key={step.num}>
                      <strong>{step.num} &middot; {step.title}.</strong> {step.body}
                    </li>
                  ))}
                </ul>
                <p>
                  The reason the sequence matters is that two of those steps lock in decisions. Shoring
                  before demolition keeps the structure where it was; and the beam going in before the
                  shoring comes out is what makes the opening permanent. Get those two in the wrong order
                  and nothing downstream can fix it.
                </p>
                <p>
                  The mechanicals step is the other one that punishes bad sequencing. Electrical, plumbing
                  and ductwork have to move while the framing is still open. Close the wall first and every
                  later change means opening a finished surface again — which is why a discovered vent
                  stack is a planning problem, not an installation problem.
                </p>

                <h2>What drives cost and schedule</h2>
                <p>
                  We do not publish dollar figures for this work, because the same nominal opening can be
                  two entirely different projects. What we can tell you is what moves the number, so you
                  can see where your own project is likely to land.
                </p>
                <ul className="blog-list">
                  <li>
                    <strong>Span and load.</strong> A wide opening carrying a floor above needs a deeper
                    beam than a narrow one. Depth has consequences: it may need to sit below the ceiling
                    line, which changes how the opening reads.
                  </li>
                  <li>
                    <strong>Whether a beam is needed at all.</strong> A genuinely non-load-bearing
                    partition is a different, smaller job. This is the biggest single reason the engineer
                    comes first.
                  </li>
                  <li>
                    <strong>Moving mechanicals.</strong> A circuit is quick. A vent stack that has to
                    stay vertical, or ductwork that has to find a new path, is not.
                  </li>
                  <li>
                    <strong>Matching flooring and ceiling.</strong> A new opening means a floor that has
                    to meet an existing floor line, and a ceiling patch that has to disappear. Blending
                    into an existing surface takes more time than hanging fresh drywall in an empty room.
                  </li>
                  <li>
                    <strong>Finish details.</strong> Cased opening, drywall return, a wrapped beam, or
                    trim matched to the rest of the house — each looks different and each prices
                    differently.
                  </li>
                  <li>
                    <strong>Permit and inspection timing.</strong> Structural inspections happen at
                    specific points, and the wall cannot be closed up until they do. That is calendar
                    time you cannot compress by working faster.
                  </li>
                  <li>
                    <strong>How much of the kitchen gets rebuilt afterward.</strong> This is the one
                    homeowners underestimate most. Removing a wall usually means a cabinet run changes, a
                    counter gets re-templated, a backsplash ends, and flooring has a new edge. Opening the
                    room is often the start of a kitchen remodel rather than a standalone job.
                  </li>
                </ul>

                <figure className="blog-inline-image">
                  <img
                    src={inlineImage}
                    alt="Finished interior woodwork with warm wood stair treads, white risers and a painted railing, showing how new openings and trim are blended into an existing house by RDP Construction Company"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    The measure of a good opening is that it looks original to the house — trim, casing
                    and floor transitions matched rather than added.
                  </figcaption>
                </figure>

                <h2>When removing the wall is the wrong move</h2>
                <p>
                  Plenty of the walls we are asked about should stay exactly where they are, and it is
                  more useful to say so before you spend money than after.
                </p>
                <p>
                  <strong>When the load path is complex.</strong> If the wall carries a floor above, and
                  the beam needed would have to be deep, and there is nowhere for a post to land without
                  sitting in the middle of the room — the honest answer may be that the opening cannot be
                  as wide as you want, or that it cannot happen at all without structural work far beyond
                  the kitchen.
                </p>
                <p>
                  <strong>When mechanicals get expensive fast.</strong> A vent stack, a main return, or a
                  cluster of circuits can turn a modest opening into a project that costs more than the
                  improvement is worth. Sometimes the better return is a smaller opening, or a cased
                  half-wall that keeps the light and the sightline without relocating everything.
                </p>
                <p>
                  <strong>When you need the wall.</strong> It is easy to see the wall as the obstacle and
                  forget what it was doing. On one side, it is often the only place a refrigerator can
                  plug in, a broom closet can live, or a range hood can vent. Take it away and the kitchen
                  has to solve those problems somewhere else — sometimes at the cost of the counter space
                  you were trying to gain.
                </p>
                <p>
                  <strong>When the open plan does not suit the household.</strong> An open kitchen is
                  wonderful for entertaining and less wonderful for anyone who wants to cook without the
                  television, the toys, or the conversation in the same room. Cooking smells travel
                  further, sound travels everywhere, and mess is on display. If you cook ambitiously and
                  like a door between you and the rest of the house, an open plan is a step backward, and
                  no finish selection fixes that.
                </p>

                <h2>How RDP approaches an open-concept kitchen</h2>
                <p>
                  Our approach is planning-first, and it is deliberately slow at the beginning. Before
                  anything is torn out, we settle three things: the layout, the work triangle between
                  sink, range and refrigerator, and where the lighting goes.
                </p>
                <p>
                  <strong>Layout and work triangle.</strong> Opening a wall changes how you move through
                  the kitchen, not just how it looks. Once the wall is gone, the path from the
                  refrigerator to the sink may run straight through the middle of the room, or the island
                  may now be something to walk around rather than lean on. We test those paths on paper
                  while they are still free to change.
                </p>
                <p>
                  <strong>Lighting.</strong> An open plan has fewer walls to hang light from and more
                  sightlines to light evenly. Recessed layout, under-cabinet task light and any pendant
                  over an island all get decided with the ceiling open, because adding a circuit later
                  means opening a finished surface again.
                </p>
                <p>
                  <strong>Trades in sequence.</strong> Structural, then rough electrical, plumbing and
                  HVAC, then inspection, then insulation and drywall, then cabinetry and counter
                  templating, then tile, flooring and trim. One crew coordinates that sequence, so the
                  electrician is not waiting on the framer and the counter template is not booked before
                  the cabinets are level.
                </p>
                <p>
                  <strong>Finishing so it reads as original.</strong> A new opening should not look like
                  a renovation. Casing profiles, ceiling height, trim and the transition between old and
                  new flooring all get matched, because the goal is a room that feels like it was always
                  this way. Cabinetry, countertops, backsplash, tile, flooring and trim are all part of the
                  same kitchen scope on our{" "}
                  <a href="/kitchen-remodeling-rotterdam-ny">kitchen remodeling service page</a>.
                </p>
                <p>
                  We are based in Rotterdam and remodel homes across Albany, Schenectady, Troy, Saratoga
                  Springs and the surrounding towns — 27+ years of combined experience, fully licensed and
                  insured. If the project grows beyond the kitchen, it is often worth looking at the whole
                  house at once rather than in pieces; our{" "}
                  <a href="/residential-renovations-capital-region-ny">residential renovations page</a>{" "}
                  covers what a phased whole-home scope looks like, and the{" "}
                  <a href="/services">services overview</a> lists everything we build.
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
                  If you are standing in your kitchen wondering whether that wall can go, the useful
                  thing is to have someone look at the framing and the cavity before you pick a finish.
                  Estimates are free, same-day estimate requests are available, and financing is an
                  option if the scope grows. Call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> or{" "}
                  <a href="/#quote">request a free estimate</a>, and we will come measure the room and
                  tell you plainly what the wall is doing. More articles like this one live on the{" "}
                  <a href="/blog">RDP Construction blog</a>.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Wondering if your wall can come out?</h2>
            <p>
              A free on-site visit, an honest read on what the wall carries, and a plan for what happens
              next — before anything gets ordered.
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