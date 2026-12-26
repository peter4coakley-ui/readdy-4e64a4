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
  "https://readdy.ai/api/search-image?query=Cozy%20upstate%20New%20York%20home%20interior%20with%20a%20drafty%20older%20double%20hung%20window%20showing%20light%20condensation%20and%20frost%20along%20the%20lower%20glass%20edge%20on%20a%20cold%20winter%20morning%20warm%20interior%20lamp%20light%20contrasting%20with%20the%20icy%20window%20exterior%20editorial%20architectural%20photography%20crisp%20detail%20moody%20yet%20inviting&width=1600&height=1000&seq=windows-doors-signs-1&orientation=landscape";

const detailImage =
  "https://readdy.ai/api/search-image?query=Close%20up%20detail%20of%20a%20worn%20wooden%20window%20frame%20with%20peeling%20cracked%20paint%20water%20stains%20and%20a%20slight%20gap%20where%20the%20sash%20meets%20the%20frame%20showing%20clear%20signs%20of%20age%20and%20air%20leakage%20warm%20afternoon%20light%20clean%20neutral%20wall%20background%20editorial%20photography%20high%20detail&width=1200&height=800&seq=windows-doors-signs-2&orientation=landscape";

const TITLE = "Signs You Need New Windows Before a Capital Region Winter";
const DESCRIPTION =
  "Drafts, condensation, sticking sashes, and rising energy bills — the warning signs it is time to replace your windows and doors before an Upstate NY winter.";

const faqs = [
  {
    q: "How do I know if my windows need to be replaced?",
    a: "Look for drafts near the glass or frame, condensation or fogging between the panes, sashes that stick or won't lock, peeling paint or rot, and steadily rising energy bills. If you notice two or more of these together, it's usually time to replace rather than repair.",
  },
  {
    q: "Why is there condensation between my window panes?",
    a: "Condensation between the glass means the insulated seal has failed. Once that seal breaks, the argon gas leaks out and moist air gets trapped inside, permanently fogging the glass. A failed seal can't be repaired — the glass unit or the whole window needs replacing.",
  },
  {
    q: "Can windows be replaced in the winter?",
    a: "Yes. Professional installers replace windows year-round, even in cold weather, by opening one window at a time and sealing it promptly. That said, fall and mild weather are ideal because installation is faster and more comfortable before a Capital Region winter settles in.",
  },
  {
    q: "How much does window replacement cost in the Capital Region?",
    a: "Most mid-range replacement windows in Albany and the surrounding area run roughly $600 to $1,400 per window installed, depending on size, material, and glass package. A full-home replacement of 10 to 15 windows typically lands between $8,000 and $20,000.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogWindowsDoors() {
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
          "headline": "Signs It's Time to Replace Your Windows and Doors in the Capital Region",
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-09-14",
          "dateModified": "2026-09-14",
          "mainEntityOfPage": absoluteUrl("/blog/signs-you-need-new-windows-doors-capital-region"),
          "image": featuredImage,
          "about": {
            "@type": "Thing",
            "name": "Signs you need new windows and doors in the Capital Region of New York"
          },
          "articleBody": "Drafts, condensation between glass panes, sticking sashes, rising energy bills, visible rot, and outside noise are all signs it's time to replace your windows and doors before an Upstate New York winter. RDP Construction breaks down the warning signs Capital Region homeowners should watch for and why fall is the best time to replace."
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
              <a href="/#services">Doors &amp; windows</a>
              <ChevronRight className="h-4 w-4" />
              <span>Signs you need new windows</span>
            </nav>
            <h1 className="blog-hero__title">Signs It&apos;s Time to Replace Your Windows and Doors in the Capital Region</h1>
            <p className="blog-hero__lede">
              Drafts, foggy glass, sticking sashes, and climbing bills — the early warning signs that
              your windows and doors are quietly costing you before an Upstate New York winter hits.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Sep 14, 2026</span>
              <span><User className="h-4 w-4" /> RDP Construction Company</span>
              <span><Clock3 className="h-4 w-4" /> 7 min read</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img src={featuredImage} alt="Drafty older window with condensation and frost in a Capital Region home" onError={onImgError} decoding="async" />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  Old windows and doors don&apos;t usually fail all at once — they warn you first. A draft
                  here, a foggy pane there, a sash that needs a shove. Catch those signals early and you
                  save yourself a cold winter, a bigger energy bill, and a more expensive fix down the road.
                  Here are the clearest signs it&apos;s time to replace your windows and doors in the Capital Region.
                </p>

                <h2>Drafts and Cold Spots Near Windows and Doors</h2>
                <p>
                  The most obvious early warning is a draft. On a windy day, stand near your windows and
                  exterior doors and feel for cold air seeping in around the edges. If the area next to a
                  window is noticeably colder than the rest of the room in winter, warm air is leaking out
                  and cold air is creeping in. Older single-pane windows and worn weatherstripping are
                  usually the culprits. A quick caulk and new weatherstripping can help for a while, but
                  when drafts return season after season, replacement is the lasting fix.
                </p>

                <h2>Condensation or Fogging Between the Glass Panes</h2>
                <p>
                  A little condensation on the inside of a window after a hot shower is normal. But if you
                  see fog or moisture <em>between</em> the two panes of glass, that&apos;s a failed seal. Modern
                  insulated windows are filled with argon gas to block heat transfer; once the seal breaks,
                  the gas leaks out and moist air gets trapped inside, permanently clouding the glass. A
                  failed seal can&apos;t be repaired — it means the glass unit (or the whole window) has to be
                  replaced to restore insulation and clarity.
                </p>

                <h2>Difficulty Opening, Closing, or Locking</h2>
                <p>
                  Windows and doors that stick, jam, or sag are trying to tell you something. Wood frames
                  absorb moisture and swell, sashes warp, and hinges loosen over time — especially through
                  our freeze-thaw winters. If you have to wrestle a window open or a door no longer latches
                  securely, that&apos;s not just an annoyance, it&apos;s a safety and security issue. A window that
                  won&apos;t lock or a door that won&apos;t seal is also an open invitation to drafts, pests, and
                  moisture. When basic adjustments don&apos;t fix it, replacement is the right call.
                </p>

                <h2>Rising Heating and Cooling Bills</h2>
                <p>
                  If your energy bills climb year over year while your habits stay the same, your windows
                  and doors are likely leaking. The U.S. Department of Energy estimates that heat loss
                  through windows accounts for <strong>25&ndash;30% of residential heating and cooling energy
                  use</strong>. In an upstate New York winter, every leaky window is money literally flying
                  out of the house. Replacing old single-pane or failing double-pane units with modern,
                  energy-efficient windows can cut that waste noticeably and pay for itself over time.
                </p>

                <h2>Visible Damage: Rot, Peeling Paint, Water Stains, or Cracked Frames</h2>
                <p>
                  Walk the outside of your home and inspect the window and door frames. Soft, spongy wood,
                  peeling or bubbling paint, water stains, and visible cracks are all red flags. Rot and
                  moisture intrusion weaken the frame and, left alone, spread into the surrounding wall.
                  Cracked or broken frames also break the seal that keeps conditioned air in and the
                  elements out. Once frames start to rot, patching them is a temporary bandage — a full
                  replacement is what actually protects the structure.
                </p>
                <figure className="blog-inline-image">
                  <img src={detailImage} alt="Peeling, cracked window frame showing rot and water damage in the Capital Region" onError={onImgError} decoding="async" />
                  <figcaption>Peeling paint, gaps, and rot are early warnings that a frame is failing.</figcaption>
                </figure>

                <h2>Outside Noise That Filters In</h2>
                <p>
                  Do you hear street traffic, barking dogs, or neighbors more clearly than you used to?
                  That&apos;s a sign your windows and doors aren&apos;t sealing or insulating the way they should.
                  Quality double- or triple-pane windows with good seals do double duty: they keep warm air
                  in <em>and</em> block outside noise. If your home feels louder than it should, your
                  windows have probably lost both their insulation and their soundproofing.
                </p>

                <h2>Why Fall Is the Best Time to Replace</h2>
                <p>
                  There&apos;s a reason so many Capital Region homeowners replace windows and doors in the
                  fall. You get ahead of the cold while the weather is still mild, so installers can work
                  faster and more comfortably. New windows are sealed and tested before the first hard
                  freeze, and you start the heating season with an efficient, draft-free home instead of
                  fighting leaks all winter long. If you&apos;ve been putting it off, now is the moment — book
                  ahead of the seasonal rush and check out our{" "}
                  <a href="/blog/fall-home-renovations-capital-region-ny">fall renovation guide</a> for
                  more on prepping your home before winter.
                </p>

                <figure className="blog-inline-image">
                  <img src="https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ed81287d-e6be-4c57-9795-6e5bbed76202_compressed_image000009-3.webp" alt="New wrought-iron double entry doors installed by RDP Construction in a Capital Region home" onError={onImgError} decoding="async" />
                  <figcaption>New entry doors like these seal out drafts, tighten security, and lift curb appeal before winter.</figcaption>
                </figure>

                <h2>Get a Professional Assessment</h2>
                <p>
                  The only way to know for sure what&apos;s worth replacing is to have a contractor look at
                  your specific windows and doors. At RDP Construction, we&apos;ll walk you through which units
                  are failing, what&apos;s still in good shape, and what a replacement would cost — no pressure,
                  just straight answers. Start with our <a href="/">home page</a> to get to know the team,
                  browse related <a href="/blog/kitchen-remodel-cost-albany-ny">home improvement guides</a>,
                  or <a href="/#quote">request a free estimate</a> and we&apos;ll help you plan a warmer,
                  quieter, more efficient home before winter settles in.
                </p>

                <h2>Frequently Asked Questions</h2>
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
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Ready to replace your windows and doors?</h2>
            <p>Get a free, no-pressure assessment and stay warm all winter with expert help from our Capital Region team.</p>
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