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

const TITLE = "Kitchen Remodeling in Rotterdam, NY | RDP Construction";
const DESCRIPTION =
  "Kitchen remodeling in Rotterdam, NY by RDP Construction Company. Cabinetry, countertops, tile and lighting planned, built and finished by a licensed, insured Capital Region crew. Free estimates — (518) 461-3771.";
const CANONICAL = absoluteUrl("/kitchen-remodeling-rotterdam-ny");

const featuredImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp";

const inlineImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/f36929a3-10e5-4c0f-bcd7-d3e0149f12dd_compressed_07d466b4-2971-4153-b1e6-2e8b3093e8a8_compressed_image000003-2-opt.webp";

const galleryKitchenImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp";

const scopeItems = [
  {
    title: "Layout and planning",
    text: "We measure the kitchen, check what the plumbing and framing will allow, and settle the layout before demolition starts — because cabinet runs, appliance openings and lighting all get set from that first decision.",
  },
  {
    title: "Cabinetry and counters",
    text: "Cabinets get set and shimmed level before anything is templated on top of them. Countertops, backsplash and edge details follow the cabinet line, so the seams land where they should.",
  },
  {
    title: "Tile, flooring and trim",
    text: "Flooring, backsplash tile and the trim that ties the room together are installed as part of one sequence, not bolted on at the end when the schedule is already tight.",
  },
  {
    title: "Lighting and finishes",
    text: "Layered lighting — task light where you work, general light for the room — plus paint, hardware and millwork. These are the details that make a kitchen read as finished rather than remodeled.",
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
    text: "Decades of hands-on experience behind every kitchen we plan, install and finish.",
  },
  {
    icon: Clock3,
    title: "On-time completion",
    text: "A schedule we set with you before the first hammer swings, and a crew that sticks to it.",
  },
  {
    icon: BadgeCheck,
    title: "Free estimates",
    text: "We visit, measure and price the kitchen before you commit to anything. No pressure.",
  },
];

const faqs = [
  {
    q: "Do you remodel kitchens in Rotterdam and the rest of Schenectady County?",
    a: "Yes. Rotterdam sits in Schenectady County, and Schenectady County is one of the four counties we serve alongside Albany, Rensselaer and Saratoga. If you are just outside those lines, call and ask — we will tell you honestly whether we cover it.",
  },
  {
    q: "How long does a kitchen remodel take?",
    a: "It depends on the scope, and anyone who quotes a single number before seeing the room is guessing. A cabinet and counter refresh moves much faster than a full remodel where the layout, plumbing and lighting change. We give you a realistic sequence and schedule during planning, and we tell you what has to happen in what order.",
  },
  {
    q: "Can we keep our existing layout to save money?",
    a: "Often, yes. Keeping the sink, range and refrigerator where they are is the biggest lever you control, because moving them means opening walls and floors. If your layout works and the room is simply dated, a focused remodel usually gets you most of the improvement for a lot less disruption.",
  },
  {
    q: "Do you help with material selections?",
    a: "Yes. You make the choices — cabinets, counters, tile, fixtures, hardware — with guidance instead of guesswork. We flag anything that would look right in a showroom but perform badly in a kitchen that actually gets cooked in.",
  },
  {
    q: "Is financing available?",
    a: "Yes, financing is available if the scope turns out bigger than planned. You can also request a same-day estimate through the site if you are ready to move quickly.",
  },
];

export default function KitchenRemodelingRotterdam() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="site-shell">
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Kitchen Remodeling in Rotterdam, NY",
          serviceType: "Kitchen remodeling and kitchen renovation",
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
          areaServed: ["Rotterdam, NY", "Schenectady County", "Albany County", "Saratoga County", "Rensselaer County"],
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
              <span>Kitchen remodeling Rotterdam</span>
            </nav>
            <h1 className="blog-hero__title">Kitchen Remodeling in Rotterdam, NY</h1>
            <p className="blog-hero__lede">
              RDP Construction Company plans, builds and finishes kitchens for homeowners in Rotterdam
              and across Schenectady County. Cabinetry, countertops, tile, flooring and lighting are
              handled by one licensed and insured crew, with a written plan before demolition and a
              walkthrough when the last detail is done. Estimates are free — call{" "}
              <a href={PHONE_LINK} className="hero-phone-link">{PHONE_DISPLAY}</a> or send the details
              through the site.
            </p>
            <div className="blog-meta">
              <span><ShieldCheck className="h-4 w-4" /> Licensed &amp; insured</span>
              <span><Clock3 className="h-4 w-4" /> Free estimates</span>
              <span><BadgeCheck className="h-4 w-4" /> Schenectady County</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img
                src={featuredImage}
                alt="Kitchen remodel in progress with white shaker cabinets, black granite countertops and new wood-look flooring by RDP Construction"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <h2>What a Rotterdam kitchen remodel with RDP includes</h2>
                <p className="blog-lead">
                  The kitchen is the hardest working room in the house and the one where order matters
                  most. Cabinets dictate the counter template. The counter dictates the backsplash. The
                  layout decides where the lighting goes. Get that sequence wrong and every trade after
                  it is fixing someone else&apos;s work.
                </p>
                <p>
                  So we build kitchens in a fixed order, and every part of the scope maps to a step you
                  can see coming. Have a look at finished kitchens and interior work in our{" "}
                  <a href="/gallery">project gallery</a> to see how that plays out in real rooms.
                </p>

                <div className="blog-costcards">
                  {scopeItems.map((item) => (
                    <div className="blog-costcard" key={item.title}>
                      <span className="blog-costcard__tag">{item.title}</span>
                      <p className="blog-costcard__note">{item.text}</p>
                    </div>
                  ))}
                </div>

                <h2>Planning a kitchen around how you actually cook</h2>                <p>
                  A kitchen that photographs well and a kitchen that works are not always the same
                  kitchen. Before we talk finishes, we ask the boring questions: where do you land when
                  you walk in with groceries, how many people cook at once, do you need counter space to
                  prep or counter space to serve, and where does everything actually get stored.
                </p>
                <p>
                  Those answers set the layout — the work triangle between sink, range and refrigerator,
                  clearances at the doors, how much counter sits next to the range, and whether an island
                  or peninsula helps or just becomes something to walk around. Finishes come after. It is
                  much cheaper to move a cabinet run on paper than after it is installed.
                </p>

                <h3>Where the budget really goes</h3>
                <p>
                  We do not publish kitchen figures, because two kitchens of the same size are often very
                  different projects. What we can tell you is what moves the number, so you can see where
                  your own budget is likely to land.
                </p>
                <ul className="blog-list">
                  <li>
                    <strong>Whether the layout or plumbing moves.</strong> Keeping the sink, range and
                    refrigerator in place is the single biggest lever. Moving a drain or supply line means
                    opening floors or walls.
                  </li>
                  <li>
                    <strong>Cabinet scope.</strong> Refacing or painting existing boxes is a different
                    job than a full replacement, and both are different from reconfiguring the run.
                  </li>
                  <li>
                    <strong>Counter material and edge detail.</strong> Templating, seams and edge profiles
                    vary more than most homeowners expect.
                  </li>
                  <li>
                    <strong>Tile and flooring.</strong> A large-format tile set in a simple grid and a small
                    pattern-laid mosaic are not the same job even at the same price per square foot — one
                    takes far more cutting and setting time.
                  </li>
                  <li>
                    <strong>What is behind the walls.</strong> Older homes in the Capital Region
                    regularly turn up out-of-date plumbing, undersized framing or electrical that was
                    covered up years ago. We plan for that possibility up front so a discovery changes the
                    scope, not the schedule conversation.
                  </li>
                </ul>

                <figure className="blog-inline-image">
                  <img
                    src={galleryKitchenImage}
                    alt="Kitchen remodel in progress with white shaker cabinets and dark granite countertops by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    White shaker cabinets and dark counters mid-remodel — the cabinet line every counter,
                    backsplash and seam downstream is measured from.
                  </figcaption>
                </figure>

                <figure className="blog-inline-image">
                  <img
                    src={inlineImage}
                    alt="Finished interior staircase with warm wood treads, white risers and painted railing installed by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    Kitchens rarely live alone — millwork, stairs and trim usually get refreshed in the
                    same project.
                  </figcaption>
                </figure>

                <h2>Full remodel vs. a cabinet and counter refresh</h2>
                <p>
                  Most homeowners arrive knowing they want &ldquo;a new kitchen&rdquo; and leave the first
                  conversation knowing which of these two projects they actually need.
                </p>
                <h3>A full remodel buys you the layout</h3>
                <p>
                  A full remodel opens the room to change: the sink can move under a window, the range can
                  relocate to a real venting wall, storage can grow to the ceiling, and every finish in the
                  room can be matched instead of blended. That is the real value — not new cabinets, but a
                  kitchen that finally works the way you cook.
                </p>
                <p>
                  The cost is time and disruption. Walls come open, plumbing and lighting get reworked,
                  inspections happen in sequence, and the kitchen is out of service for the duration. That
                  is exactly why we insist on settling the plan before demolition instead of improvising
                  mid-project.
                </p>
                <h3>A refresh buys you value per dollar</h3>
                <p>
                  A focused remodel — new doors and drawer fronts or paint, a new counter, backsplash,
                  sink and faucet, updated lighting, fresh flooring — costs less and disrupts less because
                  it leaves the layout and the plumbing where they are. You get a kitchen that feels
                  current without opening walls.
                </p>
                <p>
                  The honest limit is that a refresh cannot fix a layout that does not work. If the
                  kitchen is cramped, the appliances are in the wrong place, or there is nowhere to set
                  down a hot pan, a cosmetic update will look better and function exactly the same.
                </p>

                <h2>Materials that hold up in a kitchen</h2>
                <h3>Cabinets</h3>
                <p>
                  Box construction, drawer hardware and hinge quality decide whether a kitchen still feels
                  solid in ten years. It is the least visible money in the room and the most important.
                </p>
                <h3>Countertops</h3>
                <p>
                  Heat, knives, citrus and standing water are the daily test. We walk through how you use
                  the counter before recommending a material, because the right answer for a baker is not
                  always the right answer for a household that orders in.
                </p>
                <h3>Flooring and backsplash</h3>
                <p>
                  Floors need to survive dropped pans and spilled water; backsplashes need to clean up
                  easily behind a range. What matters more than the tile itself is the substrate and
                  waterproofing underneath it.
                </p>
                <h3>Lighting and ventilation</h3>
                <p>
                  Layer the light — task at the counters, general for the room — and vent the range
                  properly to the outside. A kitchen that cannot clear smoke and moisture shows it in the
                  paint and cabinets within a couple of seasons.
                </p>

                <h2>Kitchen remodeling questions in Rotterdam</h2>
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

                <h2>Where Rotterdam fits in our service area</h2>
                <p>
                  Rotterdam is in Schenectady County, which we cover alongside Albany, Rensselaer and
                  Saratoga counties. Hours are Mon&ndash;Fri 7am&ndash;6pm and Sat 8am&ndash;4pm. Not sure
                  about your street? Call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> and ask — the worst
                  answer is that we are too far out, and we will say so straight.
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
                <h2 style={{ color: "#fff" }}>Built different. Built right.</h2>
              </div>
              <p style={{ color: "#c5d0c8" }}>
                One accountable team from the first measurement to the final walkthrough — licensed,
                insured, and clear about what your kitchen actually needs.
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
          title="More renovation pages"
          links={[
            {
              href: "/bathroom-remodeling-schenectady-ny",
              label: "Bathroom remodeling in Schenectady, NY",
              text: "Full bath renovations and focused updates for Schenectady County homeowners, including tile, waterproofing and tub-to-shower conversions.",
            },
            {
              href: "/residential-renovations-capital-region-ny",
              label: "Residential renovations, Capital Region",
              text: "Whole-home renovations, basement finishing and additions for homeowners across Albany, Rensselaer, Saratoga and Schenectady counties.",
            },
            {
              href: "/blog/kitchen-remodel-cost-capital-region-ny",
              label: "What shapes a kitchen remodel estimate",
              text: "The cost guide we point homeowners to before the site visit — layout, cabinetry, counters, tile and what older homes tend to hide.",
            },
            {
              href: "/kitchen-remodeling-info",
              label: "Kitchen remodeling information, Albany & Rotterdam",
              text: "Hours, address, service area and every scope RDP Construction Company builds across the Capital Region.",
            },
            {
              href: "/services",
              label: "All RDP Construction services",
              text: "Residential and commercial construction, renovations, remodeling and project management in one place.",
            },
          ]}
        />

        <section className="section" style={{ background: "var(--paper)" }}>
          <div className="container" style={{ maxWidth: 780 }}>
            <div className="section-label">
              <span className="section-label__line" /> Start here
            </div>
            <h2 style={{ margin: "1.1rem 0 1rem", fontSize: "clamp(1.9rem, 4vw, 3rem)" }}>
              Ready to talk about your kitchen?
            </h2>
            <p style={{ color: "var(--gray)", fontSize: "1.05rem", lineHeight: 1.8 }}>
              Call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> and we will set up a free on-site visit, or{" "}
              <a href="/#quote">request a free estimate</a> through the site and we will get back to you
              with a time. If you are comparing projects at the same time, our{" "}
              <a href="/bathroom-remodeling-schenectady-ny">bathroom remodeling page</a> and{" "}
              <a href="/blog/basement-finishing-capital-region">basement finishing guide</a> explain what
              shapes those estimates the same honest way.
            </p>
            <a href="/#quote" className="button button--dark whitespace-nowrap">
              Free estimate <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </section>

        <EstimateCta
          heading="Rotterdam kitchens, built once and built right."
          text="Tell us what does not work about your kitchen. We will come measure it and tell you what it takes — full remodel or focused refresh."
        />
      </main>

      <SiteFooter />
      <MobileCallBar />
    </div>
  );
}