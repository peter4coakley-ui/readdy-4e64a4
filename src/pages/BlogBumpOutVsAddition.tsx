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
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/27051f3b-b50d-4437-9bfe-a758d3421c14_compressed_a0d1e73e-0fff-4448-8014-2124134cb466_compressed_image000009-2-opt.webp";

const inlineImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp";

const TITLE = "Bump-Out vs. Addition: Which Adds the Space You Need?";
const H1 = "Bump-Out vs. Addition: Which One Adds the Space You Need?";
const DESCRIPTION =
  "A bump-out extends a room a few feet; an addition adds a new room. How Capital Region homeowners choose, and what each involves.";
const POST_URL = absoluteUrl("/blog/bump-out-vs-addition-capital-region");

const faqs = [
  {
    q: "Do we need an architect or an engineer for an addition?",
    a: "It depends on the scope and on what your municipality asks to see. Some projects are straightforward enough that the drawings and specifications we produce are what gets reviewed; others involve a structural tie-in, a beam, or a load path that needs to be worked out by a structural engineer or an architect and stamped. We tell you at the estimate which of those your project falls into, so you are not paying for drawings the town never asked for — or discovering halfway through review that they are required.",
  },
  {
    q: "What if the town's zoning will not allow the size we want?",
    a: "Setbacks, lot coverage and height limits are set locally by the town or city, not by the contractor. If the footprint you want will not fit inside those limits, there are usually three honest options: build smaller than planned, build a bump-out instead of a full addition, or solve the space problem by reworking the interior of the existing house. This is exactly why the review happens before the design is finalized rather than after — a plan that cannot be permitted is a plan that has to be redrawn.",
  },
  {
    q: "Can the new space use the existing heating and cooling?",
    a: "Often it can, but not automatically. It depends on the capacity of the equipment you already have, the distance from it to the new room, and how a duct or a zone can get there. A short bump-out off a room that is already well served is a different question than a new wing at the far end of the house. This gets settled while the walls are still open, with the mechanical side evaluated on its own merits, because a beautiful room that is always two degrees off is a room nobody uses.",
  },
  {
    q: "Can an addition be built in phases?",
    a: "Yes, and it is a reasonable approach when the whole scope cannot happen at once. What matters is that every phase leaves the house weathertight and usable, and that the structural decisions — the foundation, the roof tie-in, the load path — are designed for the finished version, not just for phase one. Otherwise the second phase ends up undoing work from the first, which is the most expensive way to build anything.",
  },
];

const decidingQuestions = [
  {
    num: "01",
    title: "How much space, honestly?",
    body: "A bump-out buys you depth or width in one room. If the goal is a bigger kitchen, a wider family room or a primary suite that finally fits a dresser, that may be enough. If the goal is a room that does not exist yet — a bedroom, a mudroom, an office, a space for a parent — a bump-out will not invent it.",
  },
  {
    num: "02",
    title: "Which room, and what is wrong with it?",
    body: "This is the question that gets skipped. A room can feel small because it is small, or because the layout wastes the space it has, or because there is nowhere to put anything. A bump-out fixes the first problem only.",
  },
  {
    num: "03",
    title: "Where does the roofline land?",
    body: "The new space has to meet the existing roof, walls and floor cleanly. A bump-out that stops under a gable or tucks under an existing overhang is a simpler tie-in than a new wing that has to meet the house at two elevations. None of this is a reason not to build; it is a reason the tie-in is settled on paper first.",
  },
  {
    num: "04",
    title: "How far do the mechanicals have to travel?",
    body: "Heat, cooling, power and — if plumbing is involved — water and waste all have to reach the new space. Distance from the existing systems, and what sits between the source and the new room, drives both the design and the amount of work hidden behind the finished walls.",
  },
  {
    num: "05",
    title: "What does the ground look like where it is going?",
    body: "A bump-out still needs a foundation, even a shallow one. A full addition needs one across a larger footprint. Grade, drainage and how the new foundation meets the old one are settled before framing, not figured out around it.",
  },
  {
    num: "06",
    title: "What can the household tolerate?",
    body: "A bump-out pulls apart one wall and one room for a stretch. An addition does that plus an exterior envelope, and often a temporary change to how the house is entered and how the yard is used. Planning around how you actually live through the work is part of choosing the scope.",
  },
];

const sequence = [
  {
    num: "01",
    title: "Drawings and the structural question",
    body: "The scope gets drawn, and the load path gets settled. Whether the new space needs a beam, a post, a header or a reinforced connection to the existing frame is decided here, because it determines what gets built later.",
  },
  {
    num: "02",
    title: "Review with the local building department",
    body: "Scope, setbacks and what the town or city wants to see are confirmed with the local municipality, and the permit and inspection sequence is set. Requirements are local, so this step looks different in Rotterdam than it does in Troy or Saratoga Springs.",
  },
  {
    num: "03",
    title: "Site work and foundation",
    body: "The ground gets opened, the foundation goes in, and the new footprint becomes real. This is the phase most exposed to weather, which is why it is the one that has to be scheduled rather than assumed.",
  },
  {
    num: "04",
    title: "Framing and the tie-in",
    body: "Walls and roof go up, and then the part people underestimate: the new structure meets the old house. Roof, siding, trim and the floor line all have to read as one building rather than two that happen to touch.",
  },
  {
    num: "05",
    title: "Mechanicals and the envelope",
    body: "Heat, cooling, power and any plumbing run into the new space while the walls are still open. Insulation and air sealing follow, because the envelope is what makes the room comfortable in February, not the finish.",
  },
  {
    num: "06",
    title: "Interior finishes, then the walkthrough",
    body: "Drywall, flooring, trim, paint and fixtures — chosen after the plan, not before it — then a final inspection and a walkthrough together. The room is not finished until the transitions and details hold up close.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogBumpOutVsAddition() {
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
          "datePublished": "2026-12-17",
          "dateModified": "2026-12-17",
          "mainEntityOfPage": POST_URL,
          "url": POST_URL,
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Choosing between a bump-out and a home addition in New York's Capital Region"
          },
          "articleBody":
            "The choice between a bump-out and an addition comes down to how much space is needed and whether the existing house can absorb it. A bump-out extends an existing room by a limited amount and ties into the existing roof, walls and floor. A full addition adds a new room or wing, which needs its own foundation and a real tie-in where its roof and walls meet the house. RDP Construction Company is a general contractor based in Rotterdam, NY, fully licensed and insured with 27+ years of combined experience, serving Albany, Rensselaer, Saratoga and Schenectady counties including Albany, Schenectady, Troy and Saratoga Springs. The company's stated planning principle is that an addition is a planning problem before it is a building problem: the new space has to meet the existing roof, walls and floor cleanly, and the mechanicals have to reach it, and that tie-in is settled before anything is framed. The work sequence runs drawings and the structural question, review with the local building department, site work and foundation, framing and the tie-in, mechanicals and the envelope, then interior finishes and a final walkthrough. Free estimates and same-day estimate requests are available, financing is an option, and the phone number is (518) 461-3771.",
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
              <span>Bump-out vs. addition</span>
            </nav>
            <h1 className="blog-hero__title">{H1}</h1>
            <p className="blog-hero__lede">
              One extends a room you already have. The other adds a room that does not exist. The
              difference is not only size — it is foundation, roofline, mechanicals and how much of the
              house gets taken apart.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Dec 17, 2026</span>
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
                alt="Home addition with a full window-wall sunroom and gray siding, tied into the existing roofline of a Capital Region house by RDP Construction Company"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  The <strong>bump-out vs addition</strong> decision comes down to how much space you
                  actually need, and whether the house can absorb it. A <strong>bump-out</strong>{" "}
                  extends an existing room by a limited amount — a few feet deeper or wider — and ties
                  into the roof, walls and floor that are already there. A full <strong>addition</strong>{" "}
                  adds a new room or wing: it needs its own footprint and foundation, plus a genuine
                  tie-in where its roof and walls meet the house. One is a smaller version of the same
                  planning problem. The other is a new piece of building attached to an old one.
                </p>
                <p>
                  RDP Construction Company is based in Rotterdam and works on additions, bump-outs,
                  sunrooms and whole-home renovations across Albany, Rensselaer, Saratoga and
                  Schenectady counties, including Albany, Schenectady, Troy and Saratoga Springs. Here
                  is how we walk a homeowner through the choice — including the cases where a bump-out
                  is the wrong answer.
                </p>

                <h2>A bump-out is a small project with the same hidden work</h2>
                <p>
                  A bump-out looks like the modest option, and often it is. But it is not a matter of
                  pushing a wall out and closing the gap. It still carries a foundation under the new
                  floor area. It still has to meet the existing roof — either by extending it, by
                  tucking the new space under an existing overhang, or by building a small roof of its
                  own that looks deliberate rather than improvised. And it still has to connect to the
                  existing wall in a way that is structural, not cosmetic.
                </p>
                <p>
                  Then there is everything that has to arrive in the new space: heat, cooling, power, and
                  light. A few extra feet of floor does not automatically come with a duct, a circuit or
                  a window, and retrofitting them after the drywall is up is the expensive way to do it.
                  Our own description of the rule is that the new space has to meet the existing roof,
                  walls and floor cleanly, and the mechanicals have to reach it — and that this is
                  settled before anything is framed, not discovered once the walls are up.
                </p>
                <p>
                  Where a bump-out earns its place: a kitchen that needs a few more feet of counter and
                  a place for the refrigerator to live, a family room that stops functioning when more
                  than four people are in it, a primary bedroom with no wall long enough for the
                  furniture. In those cases the room is right and the size is the problem.
                </p>

                <h2>An addition is a planning problem before it is a building problem</h2>
                <p>
                  A full addition is a different category of work, because it adds conditioned volume to
                  the house rather than enlarging what exists. That means a new footprint, a foundation
                  across it, an exterior envelope on three sides, and a roof that has to meet the
                  existing roof somewhere — and look like it was always meant to.
                </p>
                <p>
                  The same principle applies, only more so: an addition is a planning problem before it
                  is a building problem. Before a wall is framed, four things get answered on paper. How
                  the new roof pitch meets the old one. How the new floor line meets the existing floor,
                  because a step at a doorway is a decision, not an accident. Where the walls connect
                  and how the load travels down. And how heat, cooling, power and any plumbing get out
                  to a space that did not exist when the house was wired and ducted.
                </p>
                <p>
                  This is also where the local municipality enters the picture. Setbacks, lot coverage,
                  height and what the building department wants to see on drawings are set locally, so
                  the scope gets reviewed with your town or city rather than assumed. The details are
                  local; the order is not negotiable.
                </p>

                <h2>What sunroom and window-wall additions change about the answer</h2>
                <p>
                  A sunroom or a window-wall addition sits between the two categories. It is an addition
                  — new footprint, new foundation, new roof meeting the old one — but the part everyone
                  pictures is the glass. The glass wall is what you see. What makes the room usable is
                  everything behind it: the structural tie-in, the insulation, and the way the new floor
                  meets the old one. A glass room that is cold in January or that steps down awkwardly
                  from the kitchen is not a room anybody spends time in, no matter how it photographs.
                </p>

                <h2>The questions that actually decide it</h2>
                <p>
                  Most homeowners arrive at an estimate already leaning one way. These are the questions
                  that usually settle it properly.
                </p>
                <div className="blog-costcards">
                  {decidingQuestions.slice(0, 2).map((item) => (
                    <div className="blog-costcard" key={item.num}>
                      <span className="blog-costcard__tag">{item.num} &middot; {item.title}</span>
                      <p className="blog-costcard__note">{item.body}</p>
                    </div>
                  ))}
                </div>
                <ul className="blog-list">
                  {decidingQuestions.slice(2).map((item) => (
                    <li key={item.num}>
                      <strong>{item.title}</strong> {item.body}
                    </li>
                  ))}
                </ul>
                <p>
                  If more than one of those answers points at a new room rather than more of an existing
                  one, a bump-out is being asked to do something it cannot do. That is not a reason to
                  stretch it — it is a reason to price the addition honestly and compare.
                </p>

                <h2>What a bump-out cannot fix</h2>
                <p>
                  This is the part worth reading twice, because the wrong scope is expensive to discover
                  after the foundation is poured.
                </p>
                <ul className="blog-list">
                  <li>
                    <strong>A layout problem.</strong> A kitchen whose work triangle has the range
                    across the room from the sink does not get better with more floor. It gets bigger
                    and still awkward. If the room does not work at its current size, adding depth
                    rarely fixes why — see the{" "}
                    <a href="/kitchen-remodeling-rotterdam-ny">kitchen remodeling page</a> for how the
                    layout gets settled before anything is ordered.
                  </li>
                  <li>
                    <strong>Storage that does not exist.</strong> Adding floor area without adding
                    cabinetry, closets or built-ins produces a larger room with the same clutter. The
                    millwork and trim work is usually the cheaper half of that answer.
                  </li>
                  <li>
                    <strong>A missing room.</strong> If the household needs a bedroom, a mudroom, an
                    office or a bathroom that is not there, extending the living room does not provide
                    it.
                  </li>
                  <li>
                    <strong>A plumbing or mechanical problem.</strong> Wanting a bathroom where there is
                    no drain is not a bump-out question. Moving water and waste is its own scope, and it
                    belongs in the plan from the beginning rather than appearing as a change order.
                  </li>
                  <li>
                    <strong>A site that will not allow it.</strong> If setbacks or lot coverage limit how
                    far the house can grow, the honest options are a smaller addition, a bump-out, or
                    solving the space problem inside the existing footprint.
                  </li>
                </ul>

                <h2>How the work is sequenced</h2>
                <p>
                  Both scopes follow the same order, at different sizes. The order is what keeps a
                  project from being redone.
                </p>
                <div className="blog-costcards">
                  {sequence.slice(0, 2).map((step) => (
                    <div className="blog-costcard" key={step.num}>
                      <span className="blog-costcard__tag">{step.num} &middot; {step.title}</span>
                      <p className="blog-costcard__note">{step.body}</p>
                    </div>
                  ))}
                </div>
                <ul className="blog-list">
                  {sequence.slice(2).map((step) => (
                    <li key={step.num}>
                      <strong>{step.num} &middot; {step.title}.</strong> {step.body}
                    </li>
                  ))}
                </ul>

                <figure className="blog-inline-image">
                  <img
                    src={inlineImage}
                    alt="Remodeled kitchen with white cabinetry, stone countertops, a center island and recessed lighting, showing how a layout is solved before adding floor area"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    Sometimes the answer is not more floor. Settling the layout and the work triangle
                    first is how a homeowner finds out which problem they actually have.
                  </figcaption>
                </figure>

                <h2>What living through it actually looks like</h2>
                <p>
                  A bump-out takes one wall apart and disrupts one room. For the stretch when that wall
                  is open, the room is not usable, and the house loses a little heat through the opening
                  until the new envelope is closed and insulated. Dust control, a defined route in and
                  out, and protection on the floors matter more than they sound, because the work zone
                  is usually a room the household uses every day.
                </p>
                <p>
                  An addition adds an exterior job site to that. The yard gets used for staging and
                  access, the house may be entered differently for a while, and there is a period when
                  the new space is framed and roofed but not yet tied into the heating and cooling. That
                  is the phase where weather matters most — which is why the exterior work gets scheduled
                  rather than squeezed in, while the interior phases of a project can keep running
                  through the cold months. In the Capital Region, winter is genuinely interior season:
                  kitchens, baths, basements and millwork carry the work while decks and patios wait.
                </p>

                <h2>What to bring to an estimate</h2>
                <p>
                  The estimate gets sharper the more of this you bring, and none of it requires a
                  drawing:
                </p>
                <ul className="blog-list">
                  <li>
                    <strong>A plain description of what is not working.</strong> Not the solution —
                    the problem. "We cannot get around the table" tells us more than "we want four more
                    feet."
                  </li>
                  <li>
                    <strong>How the household actually lives.</strong> Where people gather, where the
                    traffic goes, what gets stored and where it ends up. Our planning starts from that,
                    not from a floor plan.
                  </li>
                  <li>
                    <strong>Any drawings, surveys or permits you already have.</strong> An old survey or
                    a prior permit saves a step and can reveal what the town already knows about the
                    lot.
                  </li>
                  <li>
                    <strong>Photos of the exterior wall and roofline where the new space would go.</strong>{" "}
                    A phone photo of the corner in question is enough to start the tie-in conversation.
                  </li>
                  <li>
                    <strong>Any deadline that is real.</strong> A household change or a season-driven
                    need is useful context. A deadline nobody stated is how schedules get unrealistic.
                  </li>
                  <li>
                    <strong>Your comfort range, and whether financing is part of the plan.</strong>{" "}
                    Financing is available through RDP, and knowing it is in play changes how a scope
                    gets phased rather than what it costs.
                  </li>
                </ul>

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
                  If you are weighing the two, the useful next move is a walk through the space with
                  someone who builds both. Our{" "}
                  <a href="/home-additions-capital-region-ny">home additions page</a> covers additions,
                  bump-outs and sunrooms in more detail, and the{" "}
                  <a href="/blog/home-addition-cost-capital-region">addition cost guide</a> explains what
                  drives the number before you commit to a scope. Estimates are free, same-day estimate
                  requests are available, and we are fully licensed and insured with 27+ years of
                  combined experience. Call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> or{" "}
                  <a href="/#quote">request a free estimate</a>, and we will tell you honestly whether
                  your problem is a few feet or a new room. Everything we build is listed on the{" "}
                  <a href="/services">services page</a>, and more articles like this one live on the{" "}
                  <a href="/blog">RDP Construction blog</a>.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Not sure whether you need a bump-out or an addition?</h2>
            <p>
              A free on-site visit, measurements, and a clear plan and estimate — with the roof, floor
              and mechanical tie-in settled before anything is framed.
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