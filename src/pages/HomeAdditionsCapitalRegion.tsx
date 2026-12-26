import { useState } from "react";
import { absoluteUrl } from "@/seo/routeMeta";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  MobileCallBar,
  RelatedPages,
  SiteFooter,
  SiteHeader,
  onImgError,
} from "@/components/feature/SiteChrome";

const PHONE_DISPLAY = "(518) 461-3771";
const PHONE_LINK = "tel:+15184613771";
const EMAIL = "rdpcc123@gmail.com";

const TITLE = "Home Additions Capital Region NY | RDP Construction";
const DESCRIPTION =
  "RDP Construction builds home additions, bump-outs and sunrooms across the Capital Region. Licensed and insured, free estimates. Call (518) 461-3771.";
const CANONICAL = absoluteUrl("/home-additions-capital-region-ny");

const additionImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/27051f3b-b50d-4437-9bfe-a758d3421c14_compressed_a0d1e73e-0fff-4448-8014-2124134cb466_compressed_image000009-2-opt.webp";

const stairImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/f36929a3-10e5-4c0f-bcd7-d3e0149f12dd_compressed_07d466b4-2971-4153-b1e6-2e8b3093e8a8_compressed_image000003-2-opt.webp";

const processSteps = [
  {
    number: "01",
    title: "Consultation & planning",
    text: "We visit the house, look at where the addition would sit and talk through how you want to use the space. That visit is where the roofline, the floor level and the route for services get discussed — before any drawings exist.",
  },
  {
    number: "02",
    title: "Design & material selection",
    text: "Layout, exterior materials and interior finishes are settled while changes are still inexpensive. Siding, roof pitch, windows and trim get chosen to work with the existing house rather than compete with it.",
  },
  {
    number: "03",
    title: "Build & install",
    text: "Foundation, framing, roof tie-in, weather-tightening and mechanical rough-in come in order, then insulation, drywall, trim and finishes. The rest of the house stays protected and the site gets cleaned as we go.",
  },
  {
    number: "04",
    title: "Final walkthrough & cleanup",
    text: "You walk the new space with us — doors, trim, floors, outlets, heat — and we correct anything that is not right before we call it finished and clear the site.",
  },
];

const reasons = [
  {
    tag: "27+ years combined",
    text: "Decades of hands-on construction experience between the people doing the work.",
  },
  {
    tag: "Licensed & insured",
    text: "Fully licensed and insured for residential construction across the Capital Region.",
  },
  {
    tag: "Free estimates",
    text: "Every estimate is free, and same-day estimate requests are available if you need to move.",
  },
  {
    tag: "Financing available",
    text: "Financing is available when the scope turns out larger than the savings you had set aside.",
  },
  {
    tag: "100% satisfaction guarantee",
    text: "We stand behind the finished work and walk it with you before we call it complete.",
  },
  {
    tag: "Premium materials",
    text: "We build with premium materials, chosen during planning rather than substituted mid-project.",
  },
];

const faqs = [
  {
    q: "How much does a home addition cost in the Capital Region?",
    a: (
      <>
        What an addition costs depends on how big it is, what foundation it needs, how the new roof
        ties into the existing one, how far heating, cooling and electrical have to travel to reach
        the space, and the exterior and interior finishes you choose. Those decisions move the number
        far more than square footage alone. Our{" "}
        <a href="/blog/home-addition-cost-capital-region">home addition cost guide</a> walks through
        each factor, and a free estimate gives you an actual figure for your house.
      </>
    ),
  },
  {
    q: "Do I need a permit for an addition?",
    a: (
      <>
        Permit requirements are set by the town or city building department that has jurisdiction
        over your address, and they can differ from one municipality to the next. Confirm what your
        addition needs with that department before construction starts, and raise it during planning
        so the scope, drawings and inspections line up with what they ask for.
      </>
    ),
  },
  {
    q: "Can the addition match my existing house?",
    a: (
      <>
        Yes. Roof pitch, siding profile and color, trim, soffit and fascia, and window style are
        selected to match the house the addition joins, so the new room reads as part of the original
        structure from the street and from the yard.
      </>
    ),
  },
  {
    q: "Do you build sunrooms and window-wall additions?",
    a: (
      <>
        Yes — sunrooms and window-wall additions are part of what we build, along with smaller
        bump-outs and larger additions such as family rooms, primary suites and in-law spaces.
      </>
    ),
  },
];

export default function HomeAdditionsCapitalRegion() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="site-shell">
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Home Additions in the Capital Region, NY",
          serviceType: "Home additions, bump-outs, sunrooms and residential renovations",
          description: DESCRIPTION,
          url: CANONICAL,
          image: additionImage,
          provider: {
            "@type": "LocalBusiness",
            name: "RDP Construction Company",
            telephone: "+1-518-461-3771",
            email: EMAIL,
            address: {
              "@type": "PostalAddress",
              streetAddress: "3028 Myrtle Avenue",
              addressLocality: "Rotterdam",
              addressRegion: "NY",
              postalCode: "12306",
              addressCountry: "US",
            },
          },
          areaServed: [
            "Albany County",
            "Rensselaer County",
            "Saratoga County",
            "Schenectady County",
          ],
        })}
      </script>

      <SiteHeader activeLabel="Additions" />

      <main>
        <section className="blog-hero">
          <div className="blog-hero__grain" aria-hidden="true" />
          <div className="container blog-hero__inner">
            <nav className="blog-breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <ChevronRight className="h-4 w-4" />
              <a href="/services">Services</a>
              <ChevronRight className="h-4 w-4" />
              <span>Home additions</span>
            </nav>
            <h1 className="blog-hero__title">Home Additions in the Capital Region</h1>
            <p className="blog-hero__lede">
              RDP Construction Company is a licensed and insured general contractor based in
              Rotterdam, NY that designs and builds home additions, bump-outs and sunrooms across
              Albany, Schenectady, Rensselaer and Saratoga counties. Estimates are free — including
              same-day estimate requests — and you can reach us at{" "}
              <a href={PHONE_LINK} className="hero-phone-link">{PHONE_DISPLAY}</a>.
            </p>
            <div
              style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", marginTop: "2rem" }}
            >
              <a href={PHONE_LINK} className="button button--yellow whitespace-nowrap">
                <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
              </a>
              <a href="/#quote" className="button button--dark whitespace-nowrap">
                Free estimate <ArrowRight className="h-5 w-5" />
              </a>
            </div>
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
                src={additionImage}
                alt="Home addition with a full window-wall sunroom and gray siding installed by RDP Construction"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <h2>An addition is a planning problem before it is a building problem</h2>
                <p className="blog-lead">
                  A new room has to meet the house that already exists: the same roof, the same wall
                  plane, the same floor level, and a path for heat, cooling and power to actually reach
                  it. None of that can be improvised once the frame is up.
                </p>
                <p>
                  That is why we settle those questions before anything is framed. Where does the new
                  roof die into the existing one, and how is that intersection flashed so it stays dry?
                  Does the new floor sit a step down, level, or a step up? Can the furnace or the panel
                  carry the extra load, and where does the run physically go? Which way does water drain
                  away from the new foundation?
                </p>
                <p>
                  Once those answers are fixed, the work becomes straightforward: frame the space,
                  finish it, and trim it so the new room belongs to the house instead of sitting
                  bolted onto the side of it. Exterior siding, roof pitch and window proportions are
                  matched for the same reason — an addition that reads as original is worth more than
                  one that announces itself. Finished projects of every scope are in the{" "}
                  <a href="/gallery">project gallery</a>.
                </p>

                <h2>Types of additions we build</h2>

                <h3>Additions and bump-outs</h3>
                <p>
                  A bump-out buys a few feet and solves a specific problem: an extra bedroom, a family
                  room, a primary suite, a mudroom that finally has a place for boots and coats, or a
                  home office with a door that closes. Because the footprint changes, the foundation and
                  the roofline are the first cost drivers — a small addition that tucks under the
                  existing roof is a different project from one that needs its own roof. Interior
                  finishes then decide the rest: flooring that meets the existing floor cleanly, trim
                  and casing that match, and lighting that does not look like an afterthought in a room
                  added later.
                </p>

                <h3>Sunrooms and window-wall additions</h3>
                <p>
                  A sunroom or window-wall addition is mostly glass, so the parts you do not see carry
                  the room. The glass wall is what you notice, but the structural tie-in, the insulation
                  envelope and the way the new floor meets the old one are what make it comfortable in
                  February as well as June. Heating and cooling have to reach a space with far less wall
                  to insulate, exterior siding and trim have to meet the house cleanly at both ends of
                  the glass run, and the interior finish has to handle sun and temperature swing without
                  looking worn in a season.
                </p>

                <h3>Whole-home renovation, done phase by phase</h3>
                <p>
                  Sometimes the addition is one part of a bigger plan — the new space goes on, and the
                  kitchen, bath or lower level it connects to gets reworked at the same time or later.
                  Planning those phases together is what keeps the finished house consistent: the same
                  door and casing profiles, the same flooring transitions, the same trim at the seams
                  where new meets old. If the budget only stretches to the addition this year, the
                  remaining work can follow in a phase that starts where this one stopped.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={stairImage}
                    alt="Finished interior staircase with warm wood treads, white risers and a painted shaker railing by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    Interior finish work — stairs, railings, casing and trim — is what makes a new or
                    reworked space read as original to the house.
                  </figcaption>
                </figure>

                <h2>What to decide before the first permit is pulled</h2>
                <p>
                  Most of the expensive decisions on an addition get made on paper, long before a
                  shovel touches the ground. These are the four we work through with homeowners first.
                </p>
                <ul className="blog-list">
                  <li>
                    <strong>How the new room connects to the rest of the house.</strong> A doorway from
                    a hallway is a different project from an opening cut into a load-bearing wall. Decide
                    early whether the addition should be a private room or an extension of the rooms it
                    touches — that single answer reshapes the plan, the structure and the finishes.
                  </li>
                  <li>
                    <strong>Whether plumbing or mechanicals move.</strong> Adding a bathroom or a
                    laundry to the new space means supply, drain and vent lines have to get there, and
                    that is far cheaper decided during planning than discovered during framing. If the
                    addition only needs heat, cooling and power, the scope stays simpler.
                  </li>
                  <li>
                    <strong>How the exterior will match.</strong> Siding profile and color, roof pitch,
                    shingle, window style, soffit and fascia all have to be settled as a set. Matching an
                    older house takes a deliberate selection rather than whatever is in stock, and the
                    choice affects both the look from the street and how the tie-in is detailed.
                  </li>
                  <li>
                    <strong>All at once, or in phases.</strong> Building the full addition in one scope
                    means one foundation, one framing crew and one disruption. Phasing spreads the cost
                    but often means re-opening finished work later, which is where the savings quietly
                    disappear. Be honest about which one your budget and patience actually support.
                  </li>
                </ul>
                <p>
                  If any of these still feels open, that is the right time to talk it through rather
                  than the week before framing. Call{" "}
                  <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> and we will walk the options with you.
                </p>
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
              <h2>How the work runs</h2>
              <p>
                The same four steps on every addition, from a small bump-out to a full sunroom — so you
                always know what happens next and what we need from you.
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

        <section className="section" style={{ background: "var(--paper)" }}>
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <div className="section-label">
                  <span className="section-label__line" /> Why RDP Construction
                </div>
                <h2>Why homeowners choose RDP Construction</h2>
              </div>
              <p>
                Additions are planned, built and finished by the same team — so the roofline, the
                mechanicals and the trim are one conversation instead of three.
              </p>
            </div>
            <div className="blog-costcards">
              {reasons.map((reason) => (
                <div className="blog-costcard" key={reason.tag}>
                  <span className="blog-costcard__tag">{reason.tag}</span>
                  <p className="blog-costcard__note">{reason.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "var(--white)" }}>
          <div className="container">
            <div className="section-label">
              <span className="section-label__line" /> Where we build
            </div>
            <h2 style={{ margin: "1.1rem 0 1.5rem", fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
              Based in Rotterdam. Building across the Capital Region.
            </h2>
            <div style={{ maxWidth: "780px" }}>
              <p>
                Our base is 3028 Myrtle Avenue, Rotterdam, NY 12306, and we build additions across
                Albany, Rensselaer, Saratoga and Schenectady counties — including Rotterdam,
                Schenectady and Albany. If you are nearby and not sure whether we cover your town, call{" "}
                <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> and ask.
              </p>
              <div className="blog-meta" style={{ marginTop: "1.5rem", color: "var(--gray)" }}>
                <span><MapPin className="h-4 w-4" /> 3028 Myrtle Avenue, Rotterdam, NY 12306</span>
                <span><Clock3 className="h-4 w-4" /> 9 AM&ndash;6 PM, 7 days a week</span>
                <span><Sparkles className="h-4 w-4" /> Albany &middot; Rensselaer &middot; Saratoga &middot; Schenectady counties</span>
              </div>
              <p style={{ marginTop: "1.5rem" }}>
                Additions rarely stand alone. If the plan also touches the kitchen or a bath, our{" "}
                <a href="/kitchen-remodeling-rotterdam-ny">kitchen remodeling page</a> and{" "}
                <a href="/bathroom-remodeling-schenectady-ny">bathroom remodeling page</a> explain how those
                scopes are sequenced alongside one, and the{" "}
                <a href="/residential-renovations-capital-region-ny">residential renovations page</a>{" "}
                covers whole-home work. Everything we build is listed on the{" "}
                <a href="/services">services page</a>.
              </p>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <article className="blog-article">
              <div className="blog-article__wrap">
                <h2>Home addition questions</h2>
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
              </div>
            </article>
          </div>
        </section>

        <RelatedPages
          title="Related pages"
          links={[
            {
              href: "/residential-renovations-capital-region-ny",
              label: "Residential renovations in the Capital Region",
              text: "Whole-home renovations, basement finishing and interior work planned alongside an addition.",
            },
            {
              href: "/kitchen-remodeling-rotterdam-ny",
              label: "Kitchen remodeling in Rotterdam, NY",
              text: "Cabinetry, counters, tile and lighting for the rooms the new space usually connects to.",
            },
            {
              href: "/bathroom-remodeling-schenectady-ny",
              label: "Bathroom remodeling in Albany, NY",
              text: "Full bath renovations and fixture updates, including baths added inside a new addition.",
            },
            {
              href: "/blog/home-addition-cost-capital-region",
              label: "What shapes a home addition estimate",
              text: "The guide we point homeowners to before planning an addition, a bump-out or a sunroom.",
            },
          ]}
        />

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Start with a free estimate.</h2>
            <p>
              Tell us what the house is missing. We will walk the site with you and put together a plan
              and a free estimate. Call {PHONE_DISPLAY}, email{" "}
              <a href={`mailto:${EMAIL}`} style={{ color: "var(--yellow)" }}>{EMAIL}</a>, or visit us
              at 3028 Myrtle Avenue, Rotterdam, NY 12306 — 9 AM to 6 PM, 7 days a week.
            </p>
            <div className="gallery-cta__actions">
              <a href={PHONE_LINK} className="button button--yellow whitespace-nowrap">
                <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
              </a>
              <a href="/#quote" className="button button--dark whitespace-nowrap">
                Free estimate <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileCallBar />
    </div>
  );
}