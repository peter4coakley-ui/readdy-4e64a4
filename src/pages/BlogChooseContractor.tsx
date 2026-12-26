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
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/68d9077d-c06b-4520-a60c-5a7d5e3ccccd_compressed_image000008-2.webp";

const ogImage =
  "https://static.readdy.ai/image/633ccc535a6901131efc564705fde891/0f8306f67cd4dddafaee70d736a5c0e8.jpeg?ogv=1jympgp";

const TITLE = "How to Choose a Contractor in the Capital Region";
const DESCRIPTION =
  "What to ask before hiring a contractor in New York's Capital Region — licensing, insurance, written scopes, schedules and red flags, from RDP Construction.";
const POST_URL = absoluteUrl("/blog/how-to-choose-a-contractor-capital-region");

const faqs = [
  {
    q: "Should I hire the lowest bid?",
    a: "Rarely on its own. A low number is only meaningful next to a written scope. Two bids can differ entirely because one leaves out the decking upgrade, the disposal, or the trim package. Compare line by line, and if one quote is far below the others, ask specifically what it excludes before you treat it as the best deal.",
  },
  {
    q: "How do I check a contractor's insurance?",
    a: "Ask for a certificate of insurance and read it rather than glancing at it. You want to see general liability coverage and workers' compensation, and you want the coverage to be current. If a contractor cannot produce a certificate or hesitates, that is your answer — move on.",
  },
  {
    q: "Do I need a written contract for a small job?",
    a: "Yes. The size of the job changes how long the document is, not whether it exists. Even a modest scope should say what is being built, what materials are specified, who is responsible for what, how the schedule works, and how payment is structured. A verbal agreement protects nobody once work begins.",
  },
  {
    q: "What if the contractor finds something unexpected once walls are open?",
    a: "In older Capital Region homes, that happens — and it is exactly why transparency about costs up front matters. The right process is a written change order you approve before the extra work proceeds, with the added cost and schedule impact stated plainly. No surprise line items at the end.",
  },
];

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function BlogChooseContractor() {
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
          "headline": TITLE,
          "description": DESCRIPTION,
          "author": { "@type": "Organization", "name": "RDP Construction Company" },
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "datePublished": "2026-11-11",
          "dateModified": "2026-11-11",
          "mainEntityOfPage": POST_URL,
          "url": POST_URL,
          "image": ogImage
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
              <span>Choosing a contractor</span>
            </nav>
            <h1 className="blog-hero__title">How to Choose a Contractor in the Capital Region</h1>
            <p className="blog-hero__lede">
              The questions that separate a contractor from a salesman — licensing, insurance, written
              scopes, schedules, payment terms, and the red flags worth walking away from.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Nov 11, 2026</span>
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
                alt="Kitchen remodel mid-installation with new white shaker cabinets and black countertops during an active RDP Construction job in the Capital Region"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <p className="blog-lead">
                  Pick a <strong>licensed and insured local contractor</strong>, get a written scope and
                  schedule, confirm who actually runs the job, and check references before you sign
                  anything. Those four steps catch most of what goes wrong on a renovation — because
                  nearly every bad story starts with one of them being skipped. Everything below is the
                  detail behind those four: what to ask, what a good answer sounds like, and what should
                  make you keep looking.
                </p>

                <h2>Verify the licence and insurance before anything else</h2>
                <p>
                  This is not paperwork theatre. It is the difference between a project that goes wrong
                  financially and one that goes wrong financially <em>and</em> lands on you.
                </p>
                <p>
                  <strong>Licensing</strong> tells you the contractor is accountable to a governing body
                  rather than just to a handshake. Ask whether they are licensed for the work you need —
                  the answer is not always the same for a deck versus a structural addition — and ask
                  for it in writing.
                </p>
                <p>
                  <strong>Insurance</strong> is the one people skip, and it is the one that matters most.
                  Ask for a certificate of insurance and actually read it. You want general liability
                  coverage and workers&apos; compensation. If an uninsured worker is hurt on your
                  property, the exposure can follow you, not their employer. RDP Construction Company is
                  fully licensed and insured, and we will hand you the certificate without being asked
                  twice — it should never be an uncomfortable question.
                </p>
                <p>
                  One practical note: a certificate can expire. If work runs over months, ask for an
                  updated one when it renews. A contractor who finds that reasonable is a contractor who
                  keeps their coverage current.
                </p>

                <h2>Ask who will actually be on site every day</h2>
                <p>
                  You will meet the person who sells the job. You will not necessarily meet the person
                  who runs it — and that gap is where a lot of disappointment lives.
                </p>
                <p>
                  Ask directly: who is my point of contact, and who is on site daily? Is that person an
                  employee of the company or a subcontractor? Who supervises the trades when several are
                  working at once? If the answer is vague, assume the answer is &quot;whoever is
                  available,&quot; which is how schedules slip.
                </p>
                <p>
                  This is the part of our business we are most specific about. Every RDP project has a
                  dedicated manager supervising the trades on site, coordinating scheduling, and managing
                  the budget — one name, one number, someone who knows your project rather than reading
                  about it. It is also why our process starts with a site visit, measurements, and a
                  clear plan and estimate instead of an emailed guess.
                </p>

                <h2>Get a written scope, not a verbal ballpark</h2>
                <p>
                  &quot;About thirty-five, give or take&quot; is not a scope. A written scope is the
                  document you will refer back to the first time something is disputed — and there will
                  eventually be something to refer back to, even on a smooth job.
                </p>
                <p>A usable written scope should tell you:</p>
                <ul>
                  <li><strong>Exactly what is included</strong> — dimensions, materials and brands, finishes, hardware, what gets removed and what gets reused.</li>
                  <li><strong>What is excluded</strong> — this is the half people never ask about, and it is where surprise costs hide.</li>
                  <li><strong>Who supplies what</strong> — if you are buying fixtures or appliances, the document should say so, along with who is responsible for delivery timing.</li>
                  <li><strong>How the space is protected and cleaned</strong> — dust control, floor protection, debris removal, and what condition the space is left in.</li>
                  <li><strong>How the work is finished</strong> — a final walkthrough, a punch list, and a conversation about anything that is not right.</li>
                </ul>
                <p>
                  On older Capital Region homes this section carries extra weight. Homes built decades
                  ago are full of potential and sometimes surprises — knob-and-tube wiring, out-of-square
                  framing, a previous owner&apos;s shortcut behind a wall. A contractor who has worked in
                  these houses knows to write contingency into the scope rather than pretend the walls
                  will be perfect.
                </p>

                <h2>How the schedule should be set — and tracked</h2>
                <p>
                  A schedule you never see again is not a schedule. Before work starts, ask for the
                  sequence in writing: start date, the order trades come through, any long-lead material
                  deliveries, and the target completion.
                </p>
                <p>
                  Then ask how it is tracked. Who tells you when something slips, and how quickly? On a
                  renovation, a two-day delay on a cabinet delivery cascades into countertop templating,
                  then plumbing trim, then paint. A contractor who flags a slip early can re-sequence the
                  work around it. One who mentions it on the last day has simply moved the problem to
                  you.
                </p>
                <p>
                  Realistic schedules beat optimistic ones every time. If a builder promises a timeline
                  that sounds faster than everyone else&apos;s, ask what they are cutting to get there —
                  inspections, drying time, or cure time usually have to come from somewhere. On-time
                  completion is a commitment we make, and it only works because the schedule was
                  realistic when we set it.
                </p>

                <h2>Questions that matter for Capital Region homes specifically</h2>
                <p>
                  Local experience is not a marketing line here — our climate shapes what fails.
                </p>
                <h3>How do you handle frost and drainage?</h3>
                <p>
                  Footings, grading, and water management decide whether a deck, patio, or addition
                  survives our freeze-thaw cycles. Ask what the builder does about drainage before they
                  talk about finishes. A contractor who starts with the surface material is selling
                  appearance; one who starts with the base is building something that lasts.
                </p>
                <h3>What have you done in houses like mine?</h3>
                <p>
                  A 1920s city house in Albany, a 1970s colonial in Clifton Park, and a newer build in
                  Saratoga have different failure modes. Ask for projects in your county and your era of
                  housing. Then look at the gallery images critically — do the details look finished, or
                  just photographed well?
                </p>
                <h3>How do you work through winter?</h3>
                <p>
                  Upstate winters change the sequence of everything. Ask what work continues, what gets
                  protected, and what waits. An honest answer will involve some things genuinely waiting —
                  and a plan for the rest.
                </p>
                <h3>Will you handle permitting and inspections?</h3>
                <p>
                  Ask plainly who is responsible for permits and inspections and who schedules them.
                  Requirements vary by municipality, so treat any confident blanket statement about
                  &quot;what the code requires&quot; with a little caution — the local code official makes
                  the final call, and a good contractor will say so.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={inlineImage}
                    alt="New custom home under construction with green house wrap and exposed framing during an RDP Construction build in the Capital Region"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    A custom home mid-build in the Capital Region. The framing stage is when a
                    contractor&apos;s standards — spacing, flashing, bracing, sequencing — are visible
                    before any finish hides them.
                  </figcaption>
                </figure>

                <h2>Payment schedule and change orders: what &quot;no surprises&quot; should look like</h2>
                <p>
                  Payment structure tells you a lot about how a contractor funds their work — and how much
                  risk sits with you.
                </p>
                <p>
                  Be cautious with large deposits up front and with requests to pay for the next phase
                  before the last one is complete. A normal schedule follows progress: an initial deposit
                  to secure materials and a start date, then payments tied to milestones you can actually
                  see. Cash-only demands, or a request to pay a subcontractor directly, are reasons to
                  slow down.
                </p>
                <p>
                  Change orders deserve the same rigour. A change order should be written, should state
                  the added cost and the schedule impact, and should be approved by you <em>before</em>{" "}
                  the work proceeds. The moment a change is agreed verbally on a Tuesday and appears as a
                  line item at the end, you have lost the ability to make a decision about it. Transparent
                  costs mean no surprise change orders — that is not a slogan, it is a process: price it,
                  write it, approve it, then build it.
                </p>

                <h2>What to ask a contractor&apos;s references</h2>
                <p>
                  Asking for references is table stakes; most people do it badly. Calling and asking
                  &quot;were you happy?&quot; gets you politeness. Ask instead:
                </p>
                <ul>
                  <li>What did they build for you, and how long ago?</li>
                  <li>Did the final cost match the original number? If not, why?</li>
                  <li>Did the schedule hold? What slipped, and were you told early?</li>
                  <li>Who was your day-to-day contact, and how quickly did they respond?</li>
                  <li>How did they handle the one thing that went wrong? Because something did.</li>
                  <li>Would you use them again — and would you let them work in your house while you were away?</li>
                </ul>
                <p>
                  If possible, visit a finished project in person. Photos crop out the parts that matter:
                  how the trim meets the floor, whether the deck boards still sit flat, how a doorway
                  transition was handled.
                </p>

                <h2>Red flags worth walking away from</h2>
                <p>
                  No single item here is automatically disqualifying, but two or three together is a
                  pattern:
                </p>
                <ul>
                  <li>A big deposit demanded before any written scope exists.</li>
                  <li>No certificate of insurance, or visible irritation at being asked.</li>
                  <li>A quote that is dramatically lower than every other bid, with no explanation of what is excluded.</li>
                  <li>Pressure to sign today because &quot;the price changes tomorrow.&quot;</li>
                  <li>No physical address, no voicemail greeting with the business name, no paper trail.</li>
                  <li>Unwillingness to put the schedule or the payment milestones in writing.</li>
                  <li>Vague answers about who is on site, or a promise that the owner will personally do everything.</li>
                </ul>
                <p>
                  One more, less obvious: a contractor who never says no. If every idea is a great idea
                  and every timeline is fine, nobody is actually planning your project.
                </p>

                <h2>Why a local Capital Region contractor is usually the better call</h2>
                <p>
                  A crew that works here year-round knows what our freeze-thaw does to footings, which
                  municipalities inspect what, which suppliers actually deliver on time in February, and
                  what a 1950s Albany house hides behind plaster. That knowledge is not transferable from
                  a contractor three hours away.
                </p>
                <p>
                  It also matters after the job. A local contractor can come back. RDP Construction
                  Company serves Albany, Rensselaer, Saratoga, and Schenectady counties, and we back our
                  work with a 100% satisfaction guarantee — if something is not right, we make it right.
                  That promise is only meaningful from someone who is still in the area when you call.
                </p>
                <p>
                  The work itself spans five lines: residential construction like custom homes, additions,
                  garages, and structural and foundation work; commercial construction including tenant
                  fit-outs and commercial renovations; home renovations across kitchens, bathrooms,
                  basement finishing, and whole-home projects; remodeling and finishes like doors,
                  windows, trim, decks, patios, railings, fencing, and interior finishes; and project
                  management with a dedicated manager on site. You can see the range in the{" "}
                  <a href="/gallery">project gallery</a> — a composite deck with white vinyl railings and
                  a stair system, a curved retaining wall paver patio with a pathway and lit pillars, a
                  decorative concrete driveway with a geometric diamond pattern.
                </p>
                <p>
                  If you are weighing a bigger investment, our guide to{" "}
                  <a href="/blog/basement-finishing-capital-region">whether finishing a basement is worth it</a>{" "}
                  covers the decision honestly, including when the answer is not yet. And if you are
                  comparing trades for a bathroom, our{" "}
                  <a href="/bathroom-remodeling-schenectady-ny">bathroom remodeling page</a> shows how we scope
                  that work from consultation through final walkthrough.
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
                  The most useful thing you can do before hiring anyone is get one real number from
                  someone who has stood in your space. Our consultation is free: a site visit,
                  measurements, a clear plan and estimate, and a straight answer about what your project
                  involves — plus the certificate of insurance and the references, without you having to
                  chase them. Call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> or{" "}
                  <a href="/#quote">request a free estimate</a>. Estimates are free, financing is
                  available if you would rather spread the cost, and you can see the full scope of what
                  we build on our <a href="/services">services page</a>.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Want a number from a contractor who answers questions?</h2>
            <p>Book a free on-site visit — written scope, realistic schedule, and references you can call.</p>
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