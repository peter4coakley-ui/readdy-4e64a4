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
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/27051f3b-b50d-4437-9bfe-a758d3421c14_compressed_a0d1e73e-0fff-4448-8014-2124134cb466_compressed_image000009-2-opt.webp";

const inlineImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/dd405d67-cca9-4faf-b154-b6e1cce4f5a7_compressed_image000007-3.webp";

const TITLE = "Signs It's Time to Replace Siding in the Capital Region";
const DESCRIPTION =
  "Drafts, warping, fading and peeling paint — the warning signs your Capital Region home needs new siding, and what to do about it.";

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogSidingSigns() {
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
          "headline": "Signs It's Time to Replace Siding in the Capital Region",
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-10-20",
          "dateModified": "2026-10-20",
          "mainEntityOfPage": absoluteUrl("/blog/signs-you-need-new-siding-capital-region"),
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Signs it's time to replace siding in the Capital Region, NY"
          },
          "articleBody": "Siding replacement signs a Capital Region homeowner should not ignore: cracked or warped panels, fading and chalking, loose or missing boards, moisture behind the wall, mold and rot, peeling paint or wallpaper inside the house, and rising energy bills. Capital Region winters accelerate wear through repeated freeze-thaw cycles, snow and ice sitting against the wall, and sun beating on south and west facades. RDP Construction Company, fully licensed and insured, replaces siding for residential and commercial clients across Albany, Rensselaer, Saratoga, and Schenectady counties using a four-step process: consultation and planning with a free on-site visit, design and material selection, build and install, then a final walkthrough and cleanup."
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
              <a href="/services">Services</a>
              <ChevronRight className="h-4 w-4" />
              <span>Siding replacement signs</span>
            </nav>
            <h1 className="blog-hero__title">Signs It&apos;s Time to Replace Siding in the Capital Region</h1>
            <p className="blog-hero__lede">
              The symptoms most homeowners miss, what they mean for the wall behind the siding, and
              how to tell a small repair from a full replacement — from a Capital Region contractor
              that does both.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Oct 20, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 6 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img
                src={featuredImage}
                alt="Finished home exterior with new gray siding, white trim, and a window-wall addition installed by RDP Construction in Saratoga County, NY"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  If your siding is cracked, warped, chalking, or paint is peeling on the walls
                  <em> inside</em> the house, another coat of paint won&apos;t fix it — it&apos;s time
                  to replace siding. The short version: replace when panels stop shedding water and
                  start trapping it. A few damaged boards are a repair. Widespread cracking, buckling,
                  soft spots, and moisture showing up indoors mean the wall assembly behind the siding
                  is at risk. Here&apos;s how to tell the difference, and why Capital Region winters
                  push homes toward replacement faster than most homeowners expect.
                </p>

                <h2>What siding actually does — and why the wall behind it matters</h2>
                <p>
                  Siding is a rain screen, not a seal. Its job is to shed bulk water away from the
                  wall, let the assembly dry out, and absorb the abuse of sun, wind, and ice so the
                  framing and sheathing underneath don&apos;t have to. That distinction matters when
                  you&apos;re deciding whether to repair or replace, because the visible panel is
                  usually the <em>last</em> thing to fail. Water that gets behind failing siding
                  reaches the sheathing, the studs, and eventually the insulation — and none of that
                  shows up in a photograph from the curb.
                </p>
                <p>
                  This is also why a siding inspection is really a moisture inspection. When we look
                  at a house, we&apos;re checking panels <strong>and</strong> the things panels protect:
                  caulk lines, penetrations where trim and outlets meet the wall, the transition at the
                  roof and foundation, and whether anything feels soft under hand pressure.
                </p>

                <h2>The warning signs it&apos;s time to replace siding</h2>
                <p>
                  These are the siding replacement signs we see most often on Capital Region homes.
                  One of them is a maintenance item. Several together usually point to replacement.
                </p>

                <h3>Cracks, and panels that warp or buckle</h3>
                <p>
                  A hairline crack near a corner can often be sealed. Long cracks running through
                  panels, oil-canning between fasteners, or boards that visibly pull away from the wall
                  are different — the material has lost its shape, and no amount of caulk restores a
                  flat, shed-water surface. Buckling in particular often means the fasteners were set
                  too tight or the panel was nailed hard against a corner, so the material had nowhere
                  to move when temperatures swung.
                </p>

                <h3>Fading, chalking, and a color that won&apos;t come back</h3>
                <p>
                  Chalking is the powdery white film that wipes off on your hand when you brush a wall.
                  Some of it is normal weathering. When it returns within a season and the finish looks
                  washed out after a cleaning, the surface layer that protects the substrate is gone.
                  Washing will buy you a few weeks of looking better — it won&apos;t stop the material
                  from absorbing water from here on.
                </p>

                <h3>Loose or missing boards</h3>
                <p>
                  Siding that has come loose is an open invitation. Every gap lets wind-driven rain in
                  behind the wall, and once water is behind a panel it drains down inside the assembly
                  rather than off it. A missing piece after a storm should be replaced quickly — and if
                  it happens repeatedly, the fastening or substrate underneath is the real problem.
                </p>

                <h3>Moisture, mold, and rot</h3>
                <p>
                  Look for green or black staining on the lower courses, dark streaks below windows,
                  and paint that bubbles instead of peeling cleanly. Probe any suspicious spot with a
                  screwdriver: soft wood or crumbly trim means water has been getting in for a while.
                  Rot at the sill or corner boards is one of the few genuine emergencies on this list,
                  because it moves into framing and doesn&apos;t stop on its own.
                </p>

                <h3>Peeling paint or lifting wallpaper inside the house</h3>
                <p>
                  This is the sign homeowners most often attribute to something else. Paint failing on
                  an interior wall, wallpaper lifting at seams, or a musty smell in a room that shares
                  an exterior wall all point to moisture migrating inward. If it&apos;s happening on
                  more than one wall or more than one floor, the exterior envelope is the place to look
                  first — inside paint is a symptom, not the problem.
                </p>

                <h3>Energy bills that keep climbing</h3>
                <p>
                  Siding itself isn&apos;t insulation, but gaps, failed caulk joints, and loose panels
                  let air move freely through the wall. If your heating and cooling costs have drifted
                  upward on the same equipment and the same habits, air sealing and new siding are part
                  of the answer — along with the windows. We wrote a companion piece on{" "}
                  <a href="/blog/signs-you-need-new-windows-doors-capital-region">the signs your windows and doors need replacing</a>,
                  because these two projects usually get weighed together.
                </p>

                <h2>Why Capital Region winters wear siding out faster</h2>
                <p>
                  Our climate is unusually hard on exterior materials because it rarely stays cold or
                  stays warm. Freeze-thaw cycles repeat all winter: snowmelt and rain soak into a
                  crack or a failed caulk joint during the day, then freeze and expand overnight. That
                  expansion is relentless, and it widens cracks, pries open seams, and works fasteners
                  loose a little more each time. It&apos;s the same cycle we design patios and decks
                  around, and it applies to walls just as directly.
                </p>
                <p>
                  Add snow and ice sitting against the lower wall for weeks, plus sun beating hard on
                  south- and west-facing facades, and the two sides of the same house can age at very
                  different rates. It&apos;s common to see one elevation in far worse shape than the
                  others — which is worth knowing before you assume the whole house needs the same
                  scope. Sometimes it does. Sometimes it doesn&apos;t, and that affects the estimate.
                </p>

                <h2>Repair vs. replace: where the line usually falls</h2>
                <p>
                  Our general rule of thumb: <strong>repair</strong> when the damage is isolated and
                  the wall behind it is dry — a handful of cracked panels, one storm-damaged section,
                  failed caulk at a few penetrations, or peeling paint on a single elevation that&apos;s
                  otherwise sound. Matching material is the main limitation there; older profiles may
                  no longer be available, and a patch that doesn&apos;t match can look worse than the
                  crack did.
                </p>
                <p>
                  <strong>Replacement</strong> starts to make more sense when failures show up across
                  multiple elevations, when rot has reached trim or framing, when the same spot has
                  been patched twice, or when you&apos;re repainting on a short cycle just to keep the
                  house looking decent. Adding insulation or house wrap at the same time is far cheaper
                  during a replacement than as a separate project later, and it&apos;s the one moment
                  the wall is actually open.
                </p>
                <p>
                  One thing worth saying plainly: don&apos;t let anyone sell you a full replacement off
                  a photo. A definitive call needs someone on a ladder actually probing the wall,
                  checking the penetrations, and looking at how the assembly behaves at the bottom
                  course. If you&apos;re unsure which side of the line your house is on,{" "}
                  <a href="/#quote">have us inspect it</a> — that&apos;s what the free on-site visit is
                  for, and we&apos;ll tell you if a repair is the honest answer.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={inlineImage}
                    alt="New custom home under construction with tan siding and green house wrap installed by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    New siding is the one time the wall is open — the moment to get house wrap, flashing,
                    and insulation details right.
                  </figcaption>
                </figure>

                <h2>What to expect when RDP replaces your siding</h2>
                <p>
                  We&apos;re fully licensed and insured, work with residential and commercial clients
                  across Albany, Rensselaer, Saratoga, and Schenectady counties, and we&apos;ve been
                  doing this long enough to know that the visible install is the easy part. Our
                  process is the same on every job:
                </p>
                <h3>1. Consultation &amp; planning</h3>
                <p>
                  A free on-site visit where we measure, inspect the existing wall, and talk through
                  what you actually want fixed. You get a clear, itemized estimate — scope, materials,
                  and what we found behind the siding — before anything is ordered.
                </p>
                <h3>2. Design &amp; material selection</h3>
                <p>
                  Profile, color, trim details, and how the new siding ties into your roofline,
                  windows, and entry. This is where we sort out the details that make a house look
                  finished rather than recovered.
                </p>
                <h3>3. Build &amp; install</h3>
                <p>
                  Removal, inspection and repair of any sheathing or trim, then the install — with
                  flashing and caulk done properly at every penetration, because that&apos;s where
                  water gets in. Premium materials only, and we only use what we&apos;d put on our own
                  homes.
                </p>
                <h3>4. Final walkthrough &amp; cleanup</h3>
                <p>
                  We walk the job with you, show you what was replaced and what was repaired, and leave
                  the property clean. On-time completion and a 100% satisfaction guarantee back it up.
                </p>
                <p>
                  If your project is bigger than siding alone, it can be sequenced with other exterior
                  work — trim, doors, windows, porch repairs, railings. We handle all of it in-house,
                  and you can see finished exterior work in the{" "}
                  <a href="/gallery">project gallery</a>. If you&apos;re also getting the house ready
                  for the cold, our guide to{" "}
                  <a href="/blog/fall-home-renovations-capital-region-ny">preparing a Capital Region home for fall</a>{" "}
                  covers what to tackle first.
                </p>

                <h2>Next step: request a free estimate</h2>
                <p>
                  If you recognized two or three of the signs above, the useful next move isn&apos;t a
                  decision — it&apos;s an inspection. Free and same-day estimates are available, we can
                  look at financing if the scope is larger than you expected, and we&apos;ll give you a
                  straight answer on repair versus replace. Call{" "}
                  <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>, or{" "}
                  <a href="/#quote">request a free estimate</a> and we&apos;ll set up a time to walk
                  the exterior with you. You can also see the full list of what we do on our{" "}
                  <a href="/services">services page</a> — siding sits alongside doors, windows, custom
                  trim, decks, paver patios, vinyl railings, fencing, and porch repairs.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Not sure if your siding needs replacing?</h2>
            <p>Get a free on-site inspection and an honest repair-or-replace answer from our Capital Region team.</p>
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