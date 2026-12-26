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

const TITLE = "Bathroom Remodeling in Schenectady, NY | RDP Construction";
const DESCRIPTION =
  "Bathroom remodeling in Schenectady, NY. Full bath renovations, tub-to-shower conversions and focused updates by a licensed, insured Capital Region contractor. Free estimates — (518) 461-3771.";
const CANONICAL = absoluteUrl("/bathroom-remodeling-schenectady-ny");

const featuredImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/a16cd9fb-a49b-457e-aa8a-c5b3ced24053_compressed_3c3d0c54-c976-4abc-a656-33487ae9b393_compressed_image000003-3-opt.webp";

const inlineImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/c80f55ec-2495-4479-b3af-bd9532b4f891_compressed_b48d34ca-7bd1-40d1-bdbc-57a832307287_compressed_image000001-4-opt.webp";

const vanityImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/238c16ef-496d-4a33-9230-1ff49cd41ac1_compressed_7b326e5b-852b-4e0d-a0c8-9db4d70979f8_compressed_image000008-opt.webp";

const rusticVanityImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/07e4da02-4b34-4c23-a8fa-cc51025742a5_compressed_4cb86c81-e15e-408a-a8c5-87758ac4137c_compressed_image000002-3-opt.webp";

const scopes = [
  {
    title: "Layout and plumbing decisions",
    text: "We measure the room, check what the existing stack allows, and decide whether the layout stays or moves — before anything is opened. Keeping the toilet, tub and sink in place is the biggest lever on budget.",
  },
  {
    title: "Waterproofing first",
    text: "Tile is the visible layer; the waterproofing behind it is what protects the ceiling below. Substrate, slope and membrane go in before a single tile is set.",
  },
  {
    title: "Tile and fixture setting",
    text: "Large-format walls, shower floors, niches and glass panels are set as one assembly so the door swings clean and the seams land where they should for years.",
  },
  {
    title: "Ventilation, light and trim",
    text: "An exhaust fan sized to the room and vented outside, layered lighting at the mirror, and moisture-rated trim. These are the details that decide whether a bath feels finished.",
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
    title: "Wet-room experience",
    text: "Decades of combined experience planning, waterproofing, tiling and finishing bathrooms.",
  },
  {
    icon: Clock3,
    title: "On-time completion",
    text: "A realistic sequence agreed before demolition, and a crew that protects the rest of your home.",
  },
  {
    icon: BadgeCheck,
    title: "100% satisfaction",
    text: "We walk the finished bathroom with you and do not call it done until you do.",
  },
];

const faqs = [
  {
    q: "Do you cover Schenectady and the surrounding towns?",
    a: "Yes. Schenectady County is one of the four counties we serve, alongside Albany, Rensselaer and Saratoga. If your address sits just outside those lines, call and ask — we will tell you honestly whether we cover it.",
  },
  {
    q: "Can you convert a tub into a walk-in shower?",
    a: "That is one of the most common bathroom projects we take on. It means relocating the drain, reworking the valve, building a sloped and waterproofed shower floor, and often adding blocking for glass and grab bars. All of it is planned before demolition so the room is not left open while decisions get made.",
  },
  {
    q: "My bathroom is small. Is a renovation still worth it?",
    a: "Usually, yes — small bathrooms benefit the most from rethinking the layout, because every inch is doing work. A wall-hung or shallow vanity, a recessed niche instead of shelves, and a proper glass panel instead of a curtain can change how a tight room functions.",
  },
  {
    q: "How long will my bathroom be out of service?",
    a: "It depends on scope, and we will not pretend otherwise before seeing the room. A focused update is measured in days; a full renovation where the layout and plumbing change is measured in weeks. We lay the sequence out during planning so you can plan around it.",
    },
  {
    q: "Do you offer free estimates and financing?",
    a: "Estimates are always free, and a same-day estimate request is available through the site if you are ready to move quickly. Financing is available when the scope turns out bigger than planned.",
  },
];

export default function BathroomRemodelingSchenectady() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="site-shell">
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Bathroom Remodeling in Schenectady, NY",
          serviceType: "Bathroom remodeling and bathroom renovation",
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
          areaServed: ["Schenectady, NY", "Schenectady County", "Albany County", "Saratoga County", "Rensselaer County"],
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
              <span>Bathroom remodeling Schenectady</span>
            </nav>
            <h1 className="blog-hero__title">Bathroom Remodeling in Schenectady, NY</h1>
            <p className="blog-hero__lede">
              RDP Construction Company renovates bathrooms for homeowners in Schenectady and across
              Schenectady County — full gut renovations, tub-to-shower conversions, and focused updates
              where the layout already works. Licensed, insured, free estimates, and a written plan
              before demolition. Call{" "}
              <a href={PHONE_LINK} className="hero-phone-link">{PHONE_DISPLAY}</a> to talk it through.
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
                alt="Frameless glass shower enclosure with matte black hardware and large-format tile surround by RDP Construction"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <h2>What sets a bathroom renovation apart</h2>
                <p className="blog-lead">
                  A bathroom is the smallest room in the house and the one with the least margin for
                  shortcuts. Water sits on every surface, tile hides the waterproofing that matters most,
                  and a vanity that is not set right shows it within a season. That is why we build baths
                  in a fixed order and do not skip ahead.
                </p>
                <p>
                  Finished bathrooms and interior work from jobs around the region are in our{" "}
                  <a href="/gallery">project gallery</a>, and the full range of what we build is on the{" "}
                  <a href="/services">services page</a>.
                </p>

                <div className="blog-costcards">
                  {scopes.map((scope) => (
                    <div className="blog-costcard" key={scope.title}>
                      <span className="blog-costcard__tag">{scope.title}</span>
                      <p className="blog-costcard__note">{scope.text}</p>
                    </div>
                  ))}
                </div>

                <h2>Three bathroom projects, three different answers</h2>
                <h3>Tub to walk-in shower</h3>
                <p>
                  The most requested change we see. It is not a swap of one fixture for another: the drain
                  moves, the valve is reworked, the floor gets built to slope and waterproof, and the walls
                  usually need blocking for glass and grab bars. Planned properly, it turns the room into
                  something a household can actually age with. Improvised, it becomes the leak you find
                  through the kitchen ceiling two winters later.
                </p>
                <h3>Full renovation where the layout moves</h3>
                <p>
                  When the toilet, vanity and shower all move, the room opens up entirely. Fixtures can be
                  sized to the space instead of the space being worked around, storage goes where you need
                  it, and every finish matches instead of blending with whatever was there before. The
                  trade-off is time: walls open, rough work gets inspected in sequence, and the bathroom is
                  out of service for the duration.
                </p>
                <h3>Focused update in a working layout</h3>
                <p>
                  New vanity and countertop, a fixture package, re-tiled shower surround or floor, fresh
                  paint and trim — all without moving plumbing. Less money, less disruption, and a
                  bathroom that reads current. The limit is honest: it cannot fix a layout that does not
                  work, and it cannot make a cramped shower bigger.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={inlineImage}
                    alt="Tub and shower surround rebuilt in large-format stone-look tile with a recessed niche and brushed nickel fixtures by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    Large-format tile, a framed niche and new fixtures — a focused update that changes how
                    the room looks and feels without moving plumbing.
                  </figcaption>
                </figure>

                <div className="photo-pair">
                  <figure>
                    <img
                      src={vanityImage}
                      alt="Updated bathroom with dark wood vanity, white quartz countertop and brushed nickel fixtures by RDP Construction"
                      onError={onImgError}
                      decoding="async"
                    />
                    <figcaption>Dark wood vanity, white quartz top and brushed nickel fixtures.</figcaption>
                  </figure>
                  <figure>
                    <img
                      src={rusticVanityImage}
                      alt="Rustic bathroom remodel with a wood vanity, marble countertop, barn-door mirror and beadboard wainscoting by RDP Construction"
                      onError={onImgError}
                      decoding="async"
                    />
                    <figcaption>Wood vanity, marble top and beadboard wainscoting in a working layout.</figcaption>
                  </figure>
                </div>

                <h2>What shapes a Schenectady bathroom estimate</h2>
                <p>
                  We do not publish bathroom figures, because two bathrooms of the same size can be very
                  different projects. Here is what actually moves the number.
                </p>
                <ul className="blog-list">
                  <li>
                    <strong>Whether the layout or plumbing moves.</strong> Keeping the toilet, tub and sink
                    in place is the single biggest lever you control.
                  </li>
                  <li>
                    <strong>Room size and configuration.</strong> Square footage matters, but awkward
                    corners, an off-center window or a door that swings into usable wall space add detail
                    work that costs more than the area suggests.
                  </li>
                  <li>
                    <strong>Tile selection and layout.</strong> A simple grid and a small pattern-laid
                    mosaic are not the same job even at the same price per square foot — one takes far more
                    cutting and setting time.
                  </li>
                  <li>
                    <strong>What is behind the walls.</strong> Bathrooms get opened to find things the last
                    renovation covered up: out-of-date plumbing, undersized framing, old electrical or
                    moisture damage from a leak that was never fixed.
                  </li>
                  <li>
                    <strong>Accessibility changes.</strong> A curbless shower, blocking for grab bars or a
                    comfort-height toilet are modest line items planned up front and expensive to retrofit
                    later.
                  </li>
                </ul>

                <h2>Materials and details worth getting right</h2>
                <h3>Vanity and countertop</h3>
                <p>
                  The vanity is the biggest visible piece in the room and takes the most daily abuse. Look
                  for moisture-tolerant cabinet construction and a top that handles standing water and
                  cosmetics without staining — at a depth that still lets the door open.
                </p>
                <h3>Floor and shower tile</h3>
                <p>
                  Floors need enough texture to be safe when wet; shower walls need a surface that sheds
                  water and cleans easily. What matters more is what sits behind the tile: correct
                  waterproofing and slope. Failed waterproofing does not show up as a tile problem — it
                  shows up downstairs.
                </p>
                <h3>Fixtures</h3>
                <p>
                  Faucets, shower valves and drains are worth buying once. A valve buried in a wall is the
                  most expensive thing in the room to replace because it works.
                </p>
                <h3>Lighting and ventilation</h3>
                <p>
                  Layer the light — task at the mirror plus general light — so the room does not read as a
                  cave. And size the exhaust fan to the room, vented outside, not into an attic: moisture
                  that cannot leave becomes peeling paint and mold years later.
                </p>

                <h2>Bathroom remodeling questions in Schenectady</h2>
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

                <h2>Schedule a free bathroom estimate</h2>
                <p>
                  Call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> and we will set up an on-site visit, or{" "}
                  <a href="/#quote">request a free estimate</a> through the site. Hours are Mon&ndash;Fri
                  7am&ndash;6pm and Sat 8am&ndash;4pm. If you are also planning a kitchen, our{" "}
                  <a href="/kitchen-remodeling-rotterdam-ny">Rotterdam kitchen remodeling page</a> covers
                  that scope the same way, and the{" "}
                  <a href="/blog/bathroom-remodel-cost-albany-ny">bathroom cost guide</a> explains where
                  the money goes.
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
                <h2 style={{ color: "#fff" }}>Why homeowners choose us</h2>
              </div>
              <p style={{ color: "#c5d0c8" }}>
                Free estimates on every bathroom, same-day estimate requests available on the site, and
                financing if the scope turns out bigger than planned.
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
              label: "Bathroom remodeling in Albany, NY",
              text: "Our original bathroom page: full renovations versus focused updates, materials, and how a bath is planned and built.",
            },
            {
              href: "/kitchen-remodeling-rotterdam-ny",
              label: "Kitchen remodeling in Rotterdam, NY",
              text: "Cabinetry, countertops, tile and lighting for Schenectady County homeowners — planned and built by one crew.",
            },
            {
              href: "/blog/bathroom-remodel-cost-albany-ny",
              label: "What shapes a bathroom remodel estimate",
              text: "Layout, plumbing, tile and what older Capital Region homes tend to hide behind the walls.",
            },
            {
              href: "/residential-renovations-capital-region-ny",
              label: "Residential renovations, Capital Region",
              text: "Whole-home renovations, basement finishing and additions across Albany, Rensselaer, Saratoga and Schenectady counties.",
            },
          ]}
        />

        <EstimateCta
          heading="Start with a free bathroom estimate."
          text="Tell us what bothers you about the bathroom. We will come measure it and tell you what it takes — full renovation or focused update."
        />
      </main>

      <SiteFooter />
      <MobileCallBar />
    </div>
  );
}