import { useState } from "react";
import { absoluteUrl } from "@/seo/routeMeta";
import { ArrowRight, BadgeCheck, ChevronDown, ChevronRight, Clock3, Phone, ShieldCheck, Sparkles } from "lucide-react";
import {
  EstimateCta,
  MobileCallBar,
  RelatedPages,
  SiteFooter,
  SiteHeader,
  onImgError,
} from "@/components/feature/SiteChrome";

const PHONE_DISPLAY = "(518) 461-3771";
const PHONE_LINK = "tel:+15184613771";

const TITLE =
  "Home Additions in Rotterdam, NY | Residential Renovations | RDP Construction Company";
const DESCRIPTION =
  "RDP Construction Company builds home additions in Rotterdam, NY and residential renovations across Albany, Rensselaer, Saratoga and Schenectady counties. Call (518) 461-3771 for a free estimate.";
const CANONICAL = absoluteUrl("/residential-renovations-capital-region-ny");

const featuredImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/f36929a3-10e5-4c0f-bcd7-d3e0149f12dd_compressed_07d466b4-2971-4153-b1e6-2e8b3093e8a8_compressed_image000003-2-opt.webp";

const inlineImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/07e4da02-4b34-4c23-a8fa-cc51025742a5_compressed_4cb86c81-e15e-408a-a8c5-87758ac4137c_compressed_image000002-3-opt.webp";

const additionImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/27051f3b-b50d-4437-9bfe-a758d3421c14_compressed_a0d1e73e-0fff-4448-8014-2124134cb466_compressed_image000009-2-opt.webp";

const roomScopes = [
  {
    title: "Kitchens & baths",
    text: "The two rooms that carry the most value and the most daily use. Cabinetry, counters, tile, fixtures and lighting handled as one scope.",
  },
  {
    title: "Basements & lower levels",
    text: "Turning square footage you already own into rooms you actually use — framed, insulated, finished and trimmed to match the rest of the house.",
  },
  {
    title: "Additions & bump-outs",
    text: "More room without moving: planned so the new space meets the existing structure cleanly at the roof, walls and floor.",
  },
  {
    title: "Millwork, doors & windows",
    text: "Door and window installation, custom trim, stair work and the finishing details that make a room read finished.",
  },
];

const whyChoose = [
  {
    icon: ShieldCheck,
    title: "Licensed & insured",
    text: "Fully licensed and insured for residential work across Albany, Rensselaer, Saratoga and Schenectady counties.",
  },
  {
    icon: Sparkles,
    title: "27+ years combined",
    text: "Decades of hands-on experience in residential construction and interior renovation.",
  },
  {
    icon: Clock3,
    title: "A schedule you can plan around",
    text: "Realistic sequencing, agreed before demolition, so you know how long rooms are out of service.",
  },
  {
    icon: BadgeCheck,
    title: "100% satisfaction",
    text: "We stand behind the finished work, and we walk it with you before we call it complete.",
  },
];

const faqs = [
  {
    q: "What counts as a residential renovation?",
    a: "Anything that changes how your house works or looks — a kitchen or bath remodel, a finished basement, an addition, new doors and windows, millwork and trim, or a whole-home renovation where multiple rooms are reworked in one scope. If it is inside your home, it is likely covered.",
  },
  {
    q: "Can we live in the house during a renovation?",
    a: "Often yes, with planning. We sequence the work so at least one bathroom and the kitchen stay usable for as long as possible, contain dust with barriers, and protect floors and furniture on the path through the house. For a whole-home renovation, we will tell you honestly if staying is unrealistic.",
  },
  {
    q: "Do you handle permits and inspections?",
    a: "We talk through what the work requires during planning so nothing is a surprise mid-project, and we coordinate the inspections your scope needs. If you need documentation for a building department or an insurance requirement, ask and we will provide it.",
  },
  {
    q: "What areas do you serve?",
    a: "Albany, Rensselaer, Saratoga and Schenectady counties in New York's Capital Region — including Albany, Troy and Saratoga. If your town is not listed, call and ask; we will tell you straight whether we cover it.",
  },
  {
    q: "How does a project start?",
    a: "With a phone call and a site visit. We look at the space, talk about how you want to use it, and put together a plan and a free estimate. From there you move into design and material selection, then build and install, then a final walkthrough and cleanup.",
  },
];

export default function ResidentialRenovationsCapitalRegion() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="site-shell">
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Residential Renovations in the Capital Region, NY",
          serviceType: "Residential remodeling and home renovation",
          description: DESCRIPTION,
          url: CANONICAL,
          provider: {
            "@type": "LocalBusiness",
            name: "RDP Construction Company",
            telephone: "+1-518-461-3771",
            email: "rdpcc123@gmail.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Capital Region",
              addressRegion: "NY",
              addressCountry: "US",
            },
          },
          areaServed: ["Albany County", "Rensselaer County", "Saratoga County", "Schenectady County"],
        })}
      </script>

      <SiteHeader activeLabel="Services" />

      <main>
        <section className="blog-hero">
          <div className="blog-hero__grain" aria-hidden="true" />
          <div className="container blog-hero__inner">
            <nav className="blog-breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <ChevronRight className="h-4 w-4" />
              <a href="/services">Services</a>
              <ChevronRight className="h-4 w-4" />
              <span>Residential renovations</span>
            </nav>
            <h1 className="blog-hero__title">
              Home Additions in Rotterdam, NY &amp; Residential Renovations in the Capital Region
            </h1>
            <p className="blog-hero__lede">
              RDP Construction Company renovates homes across Albany, Rensselaer, Saratoga and
              Schenectady counties — whole-home remodels, finished basements, additions, kitchens,
              baths, doors, windows and interior millwork. Licensed and insured, free estimates, and a
              process you can follow from the first measurement to the final walkthrough. Call{" "}
              <a href={PHONE_LINK} className="hero-phone-link">{PHONE_DISPLAY}</a> to start.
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
                alt="Finished interior staircase with warm wood treads, white risers and painted shaker railing by RDP Construction"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <h2>A renovation should fix how the house works</h2>
                <p className="blog-lead">
                  Most homeowners come to us with a list of things that bother them: a kitchen with no
                  counter space, a bathroom nobody wants to use, a basement full of storage that could be
                  a room, a staircase that looks unfinished. The renovation is how that list gets solved —
                  as one planned scope rather than a series of unrelated favors.
                </p>
                <p>
                  That is why we start with how you actually live in the house, then decide what gets
                  opened, moved and rebuilt. Finishes come after the plan, not before it. Finished work
                  from jobs around the region is in our <a href="/gallery">project gallery</a>, and the
                  full range of construction and remodeling services is on the{" "}
                  <a href="/services">services page</a>.
                </p>

                <div className="blog-costcards">
                  {roomScopes.map((scope) => (
                    <div className="blog-costcard" key={scope.title}>
                      <span className="blog-costcard__tag">{scope.title}</span>
                      <p className="blog-costcard__note">{scope.text}</p>
                    </div>
                  ))}
                </div>

                <h2>Home additions in Rotterdam, NY: more room without moving house</h2>
                <p>
                  An addition is the one scope that changes the footprint of the house, so it is planned
                  furthest ahead. The new space has to meet the existing roof, walls and floor cleanly,
                  and heat, power and light have to reach it — which means the tie-in gets designed before
                  anything is framed, not discovered once the walls are up.
                </p>
                <p>
                  A sunroom or window-wall addition is a good example of why that matters. The glass wall
                  is the part you see, but what makes the room usable is the structural tie-in, the
                  insulation and the way the new floor meets the old one.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={additionImage}
                    alt="Home addition with a full window-wall sunroom and gray siding installed by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    A window-wall sunroom addition in gray siding — a new room tied into the existing
                    house at the roof, walls and floor.
                  </figcaption>
                </figure>

                <h2>Whole-home renovation, or one room at a time?</h2>
                <h3>One scope, done once</h3>
                <p>
                  When several rooms are reworked together, the messy parts happen once: one demolition
                  phase, one material delivery, one crew on site, one sequence of inspections. The house
                  is disrupted for a defined stretch instead of being picked at for a year, and finishes
                  chosen at the same time actually match room to room.
                </p>
                <p>
                  The trade-off is commitment. A larger scope means a longer stretch of disruption and a
                  bigger decision up front. It only makes sense when the plan is settled first — which is
                  exactly why we insist on nailing down the layout, materials and sequence before
                  demolition instead of deciding as we go.
                </p>
                <h3>Phased, room by room</h3>
                <p>
                  A phased approach spreads the cost and disruption out. Kitchens and baths first, then
                  basement or millwork, is a common order because those rooms carry the most daily impact.
                  You keep more of the house usable throughout, and you can adjust the plan based on how
                  the first phase goes.
                </p>
                <p>
                  The honest limit is that phasing costs a little more per room and takes longer overall,
                  and finish selections made a year apart are harder to keep consistent. If the whole house
                  needs work, doing it in one planned scope is usually the better answer.
                </p>

                <h2>Living in the house while it happens</h2>
                <p>
                  Renovation is disruptive by nature. What we control is how much of that disruption
                  reaches you.
                </p>
                <ul className="blog-list">
                  <li>
                    <strong>Sequence the essentials last.</strong> We keep at least one bathroom and the
                    kitchen usable for as long as the scope allows.
                  </li>
                  <li>
                    <strong>Contain the dust.</strong> Barriers at the work zone, floor protection along
                    the path through the house, and a daily cleanup routine.
                  </li>
                  <li>
                    <strong>Protect what stays.</strong> Furniture, floors and trim on the route in and out
                    get covered before the first load of material comes through the door.
                  </li>
                  <li>
                    <strong>Tell you what is next.</strong> You should always know what is happening this
                    week, what we need from you, and who to call with a question.
                  </li>
                </ul>

                <figure className="blog-inline-image">
                  <img
                    src={inlineImage}
                    alt="Bathroom remodel with a wood vanity, marble countertop and beadboard wainscoting by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    Kitchens and baths usually anchor a residential renovation — the rooms that change how
                    the house works day to day.
                  </figcaption>
                </figure>

                <h2>What shapes a residential renovation estimate</h2>
                <p>
                  We do not publish per-room figures, because two rooms of the same size are often very
                  different projects. What we can tell you is what actually moves the number.
                </p>
                <ul className="blog-list">
                  <li>
                    <strong>Whether walls, plumbing or the layout move.</strong> The biggest lever you
                    control. Keeping services where they are avoids opening floors and ceilings.
                  </li>
                  <li>
                    <strong>How many rooms are in scope.</strong> One planned scope shares demo, delivery
                    and supervision costs across the whole project.
                  </li>
                  <li>
                    <strong>Material selections.</strong> Cabinetry, tile layout, counter material and
                    fixture tiers move the number more than square footage does.
                  </li>
                  <li>
                    <strong>What is behind the walls in older homes.</strong> Capital Region housing stock
                    regularly turns up out-of-date plumbing, undersized framing or old electrical that a
                    previous renovation covered. We plan for that possibility up front.
                  </li>
                  <li>
                    <strong>Accessibility and life-planning changes.</strong> A curbless shower, blocking
                    for grab bars or a wider doorway are modest line items planned early and expensive to
                    retrofit.
                  </li>
                </ul>

                <h2>Residential renovation questions</h2>
                <div className="blog-faq">
                  {faqs.map((item, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div className={`blog-faq__item ${isOpen ? "blog-faq__item--open" : ""}`} key={item.q}>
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

                <h2>Where we work</h2>
                <p>
                  We serve homeowners across Albany, Rensselaer, Saratoga and Schenectady counties.
                  Hours are Mon&ndash;Fri 7am&ndash;6pm and Sat 8am&ndash;4pm. Commercial clients are
                  covered on our{" "}
                  <a href="/commercial-renovations-albany-ny">commercial renovations page</a>. If your
                  town is not listed, call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> and ask.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="services-why section">
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <div className="section-label">
                  <span className="section-label__line" /> Why RDP Construction
                </div>
                <h2 style={{ color: "#fff" }}>One team. Every room.</h2>
              </div>
              <p style={{ color: "#c5d0c8" }}>
                Planning, materials, construction and cleanup handled by the same crew — so you are not
                coordinating three contractors to finish one hallway.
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

        <RelatedPages
          title="Related renovation pages"
          links={[
            {
              href: "/kitchen-remodeling-rotterdam-ny",
              label: "Kitchen remodeling in Rotterdam, NY",
              text: "Cabinetry, counters, tile, flooring and lighting for kitchens in Schenectady County and the wider Capital Region.",
            },
            {
              href: "/bathroom-remodeling-schenectady-ny",
              label: "Bathroom remodeling in Schenectady, NY",
              text: "Full bath renovations, tub-to-shower conversions and focused updates where the layout already works.",
            },
            {
              href: "/commercial-renovations-albany-ny",
              label: "Commercial renovations in Albany, NY",
              text: "Tenant fit-outs, office and retail renovations, and facility work for businesses across the Capital Region.",
            },
            {
              href: "/blog/home-addition-cost-capital-region",
              label: "What shapes a home addition estimate",
              text: "The guide we point homeowners to before planning an addition, a bump-out or a basement conversion.",
            },
          ]}
        />

        <EstimateCta
          heading="Plan the whole renovation once."
          text="Tell us what does not work about the house. We will walk it with you and put together a scope and a free estimate."
        />
      </main>

      <SiteFooter />
      <MobileCallBar />
    </div>
  );
}