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
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/a16cd9fb-a49b-457e-aa8a-c5b3ced24053_compressed_3c3d0c54-c976-4abc-a656-33487ae9b393_compressed_image000003-3-opt.webp";

const inlineImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/c80f55ec-2495-4479-b3af-bd9532b4f891_compressed_b48d34ca-7bd1-40d1-bdbc-57a832307287_compressed_image000001-4-opt.webp";

const TITLE = "Tub-to-Shower Conversion in Albany, NY: What to Expect";
const H1 = "Tub-to-Shower Conversion in Albany, NY: What to Expect";
const DESCRIPTION =
  "Converting a tub to a shower in Albany or Schenectady? What changes behind the wall, what to plan for, and how RDP handles the work.";
const POST_URL = absoluteUrl("/blog/tub-to-shower-conversion-albany-ny");

const faqs = [
  {
    q: "Can a tub-to-shower conversion fit in the same space?",
    a: "Yes — the footprint stays. The tub and its surround come out and the shower goes in where the tub was, so an alcove that fit a standard tub fits a shower. What usually surprises people is that the room feels bigger afterward: the tub apron is gone, so the floor you can actually stand on runs right up to the glass, and the walls read as taller without the tub deck cutting across them.",
  },
  {
    q: "What is found when the old tub comes out?",
    a: "Once the tub and surround are out, the wall cavity is open and you can see what decades of steam did behind that surround. In older Capital Region homes that is exactly when moisture damage shows up — soft drywall, compromised substrate, sometimes a ledger board or framing that has been wet for years. It gets repaired before any new waterproofing goes on, because putting a new membrane over damaged substrate just hides the problem. This is the one part of a conversion that cannot be planned from a photograph, which is why we open the wall and look before promising a finish date.",
  },
  {
    q: "Do I need a permit for a bathroom renovation?",
    a: "Requirements vary by municipality, and they usually depend on how much plumbing and electrical work moves. Some towns want a permit for a valve replacement and a new fan; others only want one when the drain or supply lines relocate. The answer lives with your town or city code office, and it is worth a phone call before work starts rather than after. Ask what your municipality requires for the scope you are planning, and get it in writing if you can.",
  },
];

const steps = [
  {
    num: "01",
    title: "Consultation and planning",
    body: "A site visit, measurements, and a look at the existing tub, surround and valve. You get a clear plan and an estimate before anything is ordered. Estimates are free, and same-day estimate requests are available if you are deciding quickly.",
  },
  {
    num: "02",
    title: "Design and material selection",
    body: "Tile, niche placement, glass, drain, valve trim, lighting and fan, chosen with guidance and sourced by us. This is where the layout gets settled — including whether a curbless entry is realistic in your floor structure.",
  },
  {
    num: "03",
    title: "Build and install",
    body: "Demolition of the tub and surround, any substrate repair, then waterproofing, slope, tile, glass and trim. Throughout, the property gets protected — access routes, flooring, and the rooms we pass through.",
  },
  {
    num: "04",
    title: "Final walkthrough and cleanup",
    body: "We review the finished shower with you, check the door swing, the drain, the fan and the caulk lines, handle the last details, and leave the site clean.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogTubToShowerConversion() {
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
          "datePublished": "2026-11-26",
          "dateModified": "2026-11-26",
          "mainEntityOfPage": POST_URL,
          "url": POST_URL,
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Tub-to-shower conversion in Albany and the Capital Region of New York"
          },
          "articleBody":
            "A tub-to-shower conversion swaps the tub for a shower in the same footprint, so the plumbing usually stays where it is. What decides whether the result lasts is not the tile but what goes behind it: the waterproofing membrane, the substrate, the slope to the drain, and a new valve and drain installed while the wall is open. RDP Construction Company, a general contractor based in Rotterdam, NY and fully licensed and insured, does bathroom remodels and tub-to-shower conversions across Albany, Schenectady, Rotterdam and New York's Capital Region, including Albany, Rensselaer, Saratoga and Schenectady counties. Bathroom work covers waterproofing, slope and tile setting plus ventilation, lighting and moisture-rated trim. RDP offers free estimates and same-day estimate requests, financing is available, and the phone number is (518) 461-3771. The company's four-step process runs consultation and planning with a site visit, measurements and an estimate; design and material selection; build and install including demolition and protecting the property; then a final walkthrough and cleanup. Winter is interior season for this business, and bathrooms carry work through the cold months."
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
              <span>Tub-to-shower conversion</span>
            </nav>
            <h1 className="blog-hero__title">{H1}</h1>
            <p className="blog-hero__lede">
              The tub comes out, the shower goes in, and the plumbing mostly stays put. What decides
              whether it lasts is the layer nobody photographs — membrane, substrate and slope.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Nov 26, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 9 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img
                src={featuredImage}
                alt="Tub and shower surround rebuilt in large-format stone-look tile with a recessed niche and brushed nickel fixtures by RDP Construction Company"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  A <strong>tub-to-shower conversion</strong> swaps the tub for a shower in the same
                  footprint: the tub and its surround come out, the shower goes in where the tub was,
                  and the plumbing usually stays where it already is. The part that decides whether it
                  lasts is not the tile. It is what sits behind the tile — the waterproofing membrane,
                  the substrate, and the slope that sends water to the drain — plus a new valve and
                  drain, installed while the wall is open. Get that layer right and the shower is a
                  fixture you stop thinking about. Skip it and you are remodeling again long before you
                  planned to.
                </p>
                <p>
                  RDP Construction Company does these conversions across Albany, Schenectady, Rotterdam
                  and the wider Capital Region, and the order of work never changes: waterproof first,
                  tile second. Here is what that actually involves, including the parts that surprise
                  people once demolition starts.
                </p>

                <h2>Why Capital Region homeowners make the switch</h2>
                <p>
                  Most of the tubs we take out are original to the house — a fiberglass or cast-iron
                  alcove tub with a three-piece surround, installed when the bathroom was built and never
                  touched since. The reasons homeowners finally pull them are practical more than
                  cosmetic.
                </p>
                <p>
                  <strong>Cleaning.</strong> A tub has more surface than it looks like: the basin, the
                  deck, the apron, the caulk line where the surround meets it, and the curtain or sliding
                  doors. A tiled shower with a glass panel has walls, a floor, a drain and a sweep. That
                  is a shorter list, and none of it requires leaning over a rim.
                </p>
                <p>
                  <strong>The room feels bigger than the tub did.</strong> This is the effect people
                  notice on the walkthrough. An alcove tub is a solid block you cannot stand next to. Once
                  the apron is gone, the floor runs right up to the glass and the walls read as taller
                  without a tub deck cutting across them at knee height. A standard alcove tub that felt
                  cramped can hold a shower that feels generous — same footprint.
                </p>
                <p>
                  <strong>Fewer edges to manage.</strong> Stepping over a tub wall is the part of a
                  bathroom that gets harder with age, and it is a genuine reason families with older
                  relatives in the house make the change. Be clear-eyed about the trade, though: a shower
                  floor is a wet surface, and a curbless one is not automatically safer than a low curb
                  that clearly marks the edge. Grab bars, a seat, a handheld shower and good lighting do
                  more for safety than the entry detail alone. What you can install and where should be
                  confirmed with whoever is doing the work, and for anyone with specific mobility concerns,
                  the right person to advise is an occupational therapist or healthcare provider.
                </p>
                <p>
                  <strong>The bathroom stops feeling dated.</strong> A tub-and-surround combination dates
                  a room faster than almost anything else, because the material and the color palette give
                  away the decade immediately. New tile, a new drain, new glass and modern trim
                  modernizes the whole room without touching the vanity or the floor.
                </p>
                <p>
                  <strong>Winter is the natural time.</strong> Bathrooms are interior work, and interior
                  work is what carries a remodeling schedule through a Capital Region winter — kitchens,
                  baths, basements and millwork. That makes a January conversion no harder to schedule
                  than a June one, and often easier.
                </p>

                <h2>What actually changes behind the wall</h2>
                <p>
                  This is the section worth reading twice, because it is the difference between a shower
                  that lasts and one that leaks into the room below.
                </p>
                <p>
                  <strong>Membrane, substrate and slope go in before a single tile is set.</strong> The
                  substrate is the backer the tile bonds to; the membrane is what makes that assembly
                  waterproof; the slope is what guarantees water reaches the drain instead of standing in
                  a low spot. None of the three is visible when the job is finished. All three are what
                  protect the ceiling below your bathroom for the next twenty years.
                </p>
                <p>
                  In practice that means the old surround and whatever is behind it come out, the framing
                  is checked, the substrate goes up, the membrane goes on with the seams and corners
                  properly treated, the pan is built or set to the right slope toward the drain, and the
                  walls get squared and prepped before tile is even unpacked. A conversion is not a
                  re-skin over the existing wall, even though that is how some of the cheapest versions
                  of it are sold.
                </p>
                <p>
                  <strong>The valve and the drain get replaced while the wall is open.</strong> The
                  cartridge in a shower valve has a service life, and the drain assembly is the other
                  common failure point. Neither is expensive relative to the labor of opening the wall, so
                  both get done now. Reusing an old valve because it still turns is how a
                  conversion turns into a repair call two winters later.
                </p>
                <p>
                  <strong>Old moisture damage gets found and fixed.</strong> Once the surround is off, the
                  cavity is open, and decades of steam are visible. Soft drywall, failed substrate,
                  a ledger that has been wet for a decade — in older Albany and Schenectady homes this is
                  common rather than exceptional. It gets repaired before new waterproofing goes on,
                  because a new membrane over damaged substrate only hides the problem.
                </p>
                <p>
                  This is also where honest scheduling matters. What is behind a surround cannot be
                  priced from a photograph taken in a hallway. Anyone quoting a firm final number without
                  opening the wall is guessing at the one part of the job that most often grows.
                </p>

                <h2>Can the plumbing stay where it is?</h2>
                <p>
                  Usually, yes. A conversion reuses the existing drain location and the existing supply
                  lines, which is exactly why it is a more affordable project than a full bathroom
                  remodel: no walls get moved, no new pipe runs get fished through the house, and the
                  floor structure stays as it is. The drain line under the shower is replaced in kind, and
                  the valve body is swapped, but the rough-in positions stay the same.
                </p>
                <p>
                  A shower drain also needs less depth than a tub drain in most alcove setups, because a
                  tub wastes several inches on the apron and the overflow. That is part of why a shower
                  fits so comfortably in the space a tub occupied.
                </p>
                <p>
                  It stops being simple the moment the layout moves. If you want the shower at the other
                  end of the room, or you are combining a tub and a shower into one larger wet area, or
                  you want the drain relocated for a linear drain along one wall, you are now moving the
                  drain line — and a drain line needs continuous fall to the stack. That is a different
                  scope with different cost and, in most municipalities, a different permit conversation.
                </p>
                <p>
                  So settle it before anything is ordered. Tile, glass and fixtures are all sized against
                  the final layout, and glass especially is cut to measurements taken after tile. Decide
                  where the shower goes first, confirm the plumbing plan second, and only then start
                  picking finishes. Doing it in that order costs nothing. Doing it backwards costs
                  material.
                </p>

                <h2>Layout choices: walk-in shower, curbless entry, recessed niche</h2>
                <p>
                  Three decisions do most of the work in how the finished shower feels and functions.
                  Here are the honest trade-offs on each.
                </p>
                <h3>A walk-in shower with a low curb</h3>
                <p>
                  The default, and usually the right answer. A curb of a few inches contains splash,
                  keeps the waterproofing detail straightforward, and works in nearly any alcove without
                  touching the floor structure. It also gives the glass something to sit on and the door
                  something to close against. If the existing bathroom floor is staying, a low curb is the
                  version that does not require rebuilding the floor around the shower.
                </p>
                <h3>A curbless entry</h3>
                <p>
                  Genuinely nice, and genuinely more work. Removing the curb means the shower floor and
                  the bathroom floor have to meet at the same level, which means the slope to the drain
                  has to be created somewhere other than a raised curb — by recessing the shower floor
                  into the framing, or by building up the rest of the bathroom floor to match. Both
                  options have consequences. Recessing means the floor structure has to allow it, which is
                  a real question in a second-floor bathroom sitting over joists. Building up means a
                  step at the door into the room. Waterproofing also has to run continuously from the
                  shower out into the bathroom floor, which is a stricter detail than a curbed pan.
                </p>
                <p>
                  None of that makes curbless a bad choice — it makes it a choice to settle early, with
                  the floor open and the structure visible. It is not a detail to add after the pan is
                  built.
                </p>
                <h3>A recessed niche</h3>
                <p>
                  The detail that makes a shower feel finished. A recessed niche is framed into the wall
                  cavity between studs before tile, so it costs nothing extra in materials and everything
                  in sequencing — once the tile is up, that option is gone. Two constraints matter: the
                  framing has to work around structure rather than through it, and the niche has to be
                  placed where the tile layout lands, or you get a shelf that cuts a tile awkwardly
                  across its face. We set niche height and width against the tile module, not before it.
                </p>
                <p>
                  If the wall is too shallow, shared with another room, or full of plumbing, a
                  surface-mounted niche or a corner shelf is the honest alternative — it protrudes instead
                  of recessing, and it still works.
                </p>

                <h2>Glass and hardware</h2>
                <p>
                  A frameless enclosure looks effortless when it is done right, and that effortlessness
                  is entirely the result of what happened before the glass was measured.
                </p>
                <p>
                  Frameless glass has no frame to hide error. It sits on the curb, meets the wall, and
                  swings on hinges that assume both surfaces are true. If the curb is not level or the
                  wall is not plumb, the door will not hang square, the gap along the hinge side will be
                  uneven, and the sweep will not seal. It will look almost right in photos and wrong every
                  time you use it. That is why we check the curb and wall for level and plumb with a level
                  before templating, not after — and why glass gets measured after tile is finished, never
                  from the rough opening.
                </p>
                <p>
                  The surround and the hardware should also be chosen as one assembly rather than
                  separately. Hinge style, handle, towel bar, and the finish on the valve trim and shower
                  head all read together, and the glass fabricator needs to know the hinge type before
                  drilling anything. Matte black hardware against large-format tile is a different design
                  than brushed nickel on a white surround, and mixing finishes by accident is one of the
                  most common regrets in a finished bathroom.
                </p>
                <p>
                  One practical note on doors: a hinged door needs clearance to swing, and an alcove
                  shower often does not have much. A sliding or pivoting panel can solve a tight room, at
                  the cost of a track or a different seal detail. That is another decision to make at
                  design, not at install.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={inlineImage}
                    alt="Frameless glass shower enclosure with matte black hardware and large-format tile surround installed by RDP Construction Company"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    A frameless enclosure with matte black hardware. No frame means no place to hide an
                    unlevel curb or an out-of-plumb wall — both get checked before the glass is
                    templated.
                  </figcaption>
                </figure>

                <h2>Ventilation and moisture-rated trim</h2>
                <p>
                  A shower produces more moisture in a smaller volume than any other fixture in the
                  house, and the parts that handle it are usually decided last. They should be decided
                  with the tile.
                </p>
                <p>
                  <strong>The fan is part of the design.</strong> It needs to be sized for the room and,
                  just as importantly, ducted somewhere it can actually exhaust — not into the attic. If
                  the existing fan is a builder-grade unit that has been running since the house was
                  built, a conversion is the moment to replace it. A fan on a timer or a humidistat
                  switch solves the more common problem, which is not that the fan is inadequate but that
                  nobody leaves it running long enough.
                </p>
                <p>
                  <strong>Trim and paint are chosen for a wet room.</strong> Standard interior paint and
                  standard MDF trim do not belong in a shower alcove. Moisture-rated trim, a proper
                  bathroom-rated paint, and sealed joints at the ceiling and floor line are what keep the
                  room from looking tired in three years. If there is a window in the shower area, that
                  detail needs thought too.
                </p>
                <p>
                  <strong>Lighting belongs in the tile plan.</strong> A recessed light over the shower
                  needs to be rated for a wet location, and its position has to work with where the tile
                  joints fall and where the glass lands. Adding it after tile means cutting a hole in a
                  finished ceiling or, worse, in a finished wall.
                </p>

                <h2>What the work looks like, step by step</h2>
                <p>
                  Every bathroom we build follows the same four steps, and the sequence is a large part
                  of why the schedule holds.
                </p>
                <div className="blog-costcards">
                  {steps.slice(0, 3).map((step) => (
                    <div className="blog-costcard" key={step.num}>
                      <span className="blog-costcard__tag">{step.num}</span>
                      <strong className="blog-costcard__value">{step.title}</strong>
                      <p className="blog-costcard__note">{step.body}</p>
                    </div>
                  ))}
                </div>
                <p>
                  <strong>04. Final walkthrough and cleanup.</strong> {steps[3].body}
                </p>
                <p>
                  You can see how finished bathrooms come out in our{" "}
                  <a href="/gallery">project gallery</a>, and the full range of what we build — home
                  additions, kitchens, basements, interior finishes and custom trim, decks and patios,
                  commercial renovations — is on the <a href="/services">services page</a>.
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
                  If your tub is original to the house, the useful thing to do is have someone look at the
                  valve, the wall and the layout before you pick a tile. Our bathroom work is detailed on
                  the{" "}
                  <a href="/bathroom-remodeling-schenectady-ny">bathroom remodeling in Albany, NY</a> page and
                  the{" "}
                  <a href="/bathroom-remodeling-schenectady-ny">bathroom remodeling in Schenectady, NY</a>{" "}
                  page. Estimates are free, same-day estimate requests are available, financing is an
                  option if you would rather spread the cost, and we work across Albany, Rensselaer,
                  Saratoga and Schenectady counties — Rotterdam, Schenectady and Albany included. Call{" "}
                  <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> or{" "}
                  <a href="/#quote">request a free estimate</a> and we will come measure the alcove.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Ready to lose the tub?</h2>
            <p>
              A free on-site visit, measurements, and a straight answer about what is behind your
              surround — before anything is ordered.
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