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

const TITLE = "Commercial Renovations in Albany, NY | RDP Construction";
const DESCRIPTION =
  "Commercial renovations in Albany, NY — tenant fit-outs, office and retail remodeling, and facility upgrades by a licensed, insured Capital Region contractor. Free estimates — (518) 461-3771.";
const CANONICAL = absoluteUrl("/commercial-renovations-albany-ny");

const featuredImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/55bb5c5a-7ed0-4810-94a1-ccf15b4d36df_compressed_image000000.webp";

const inlineImage =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp";

const scopes = [
  {
    title: "Tenant fit-outs",
    text: "Turnkey build-outs for a leased space — partitions, ceilings, finishes, millwork and the trades the layout requires, sequenced so the opening date holds.",
  },
  {
    title: "Office & retail renovations",
    text: "Reconfiguring an existing space so it works better: layout, lighting, front-of-house finishes and the storage nobody planned for the first time.",
  },
  {
    title: "Facility upgrades",
    text: "Targeted work on buildings you already occupy — interior refurbishment, doors and frames, trim, and repairs that have been deferred long enough.",
  },
  {
    title: "Phased, occupied-site work",
    text: "When the business cannot close, work gets staged around operating hours and separated from customers with dust control and clean barriers.",
  },
];

const whyChoose = [
  {
    icon: ShieldCheck,
    title: "Licensed & insured",
    text: "Fully licensed and insured for commercial work, with documentation available on request.",
  },
  {
    icon: Sparkles,
    title: "Experienced crew",
    text: "27+ years of combined hands-on construction experience behind every commercial scope.",
  },
  {
    icon: Clock3,
    title: "Schedule discipline",
    text: "Commercial work runs on an opening date. We sequence trades so the date is realistic, not hopeful.",
  },
  {
    icon: BadgeCheck,
    title: "Free estimates",
    text: "A written scope and estimate before you commit — including what the site visit turns up.",
  },
];

const faqs = [
  {
    q: "Do you work with businesses in Albany and the surrounding counties?",
    a: "Yes. We serve commercial and residential clients across Albany, Rensselaer, Saratoga and Schenectady counties. If your space is outside those lines, call and ask — we will tell you honestly whether we cover it.",
  },
  {
    q: "Can you work around our business hours?",
    a: "Often, yes. When a space cannot close, we stage the work so trades are not tripping over customers: defined work zones, barriers and dust containment, and scheduling that respects your operating hours. We will be upfront during planning if a scope cannot realistically be done while you stay open.",
  },
  {
    q: "What is the difference between a fit-out and a renovation?",
    a: "A fit-out usually starts from a leased shell or a stripped space and builds the interior out to suit a tenant. A renovation reworks a space you already occupy. Both need a clear plan, but a fit-out involves more new construction while a renovation involves more decisions about what stays.",
  },
  {
    q: "Do you handle permits and inspections?",
    a: "We talk through what the scope requires during planning so nothing becomes a surprise mid-project, and we coordinate the inspections the work needs. If you need documentation for a landlord, insurer or building department, ask and we will provide it.",
  },
  {
    q: "How does a commercial project start?",
    a: "With a walkthrough. We look at the space, talk about how the business needs to operate, and put together a scope and a free estimate. From there you move into material and finish selection, then build and install in a sequence agreed with you, then a final walkthrough and cleanup.",
  },
];

export default function CommercialRenovationsAlbany() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="site-shell">
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Commercial Renovations in Albany, NY",
          serviceType: "Commercial construction and commercial renovation",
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
          areaServed: ["Albany, NY", "Albany County", "Rensselaer County", "Saratoga County", "Schenectady County"],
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
              <span>Commercial renovations Albany</span>
            </nav>
            <h1 className="blog-hero__title">Commercial Renovations in Albany, NY</h1>
            <p className="blog-hero__lede">
              RDP Construction Company renovates commercial spaces for businesses in Albany and across
              New York&apos;s Capital Region — tenant fit-outs, office and retail renovations, and
              facility upgrades. Licensed and insured, free estimates, and a schedule built around
              whether you can afford to close. Call{" "}
              <a href={PHONE_LINK} className="hero-phone-link">{PHONE_DISPLAY}</a> to walk the space.
            </p>
            <div className="blog-meta">
              <span><ShieldCheck className="h-4 w-4" /> Licensed &amp; insured</span>
              <span><Clock3 className="h-4 w-4" /> Free estimates</span>
              <span><BadgeCheck className="h-4 w-4" /> Commercial &amp; residential</span>
            </div>
          </div>
        </section>

        <section className="blog-body section">
          <div className="container">
            <div className="blog-featured">
              <img
                src={featuredImage}
                alt="Commercial interior renovation with new partitions, lighting and finishes by RDP Construction in Albany, NY"
                onError={onImgError}
                decoding="async"
              />
            </div>

            <article className="blog-article">
              <div className="blog-article__wrap">
                <h2>A commercial renovation runs on a date</h2>
                <p className="blog-lead">
                  Residential work is measured in how much disruption a household will tolerate.
                  Commercial work is measured against an opening date, a lease commencement, or a season
                  you cannot miss. The construction is often not more complicated — the coordination is.
                </p>
                <p>
                  That is why a commercial scope starts with the space and the deadline, not with
                  finishes. What has to be built, what has to be inspected, and in what order, gets settled
                  before anyone orders material. Commercial work from jobs around the region is in our{" "}
                  <a href="/gallery">project gallery</a>, and all of our construction and remodeling
                  services are listed on the <a href="/services">services page</a>.
                </p>

                <div className="blog-costcards">
                  {scopes.map((scope) => (
                    <div className="blog-costcard" key={scope.title}>
                      <span className="blog-costcard__tag">{scope.title}</span>
                      <p className="blog-costcard__note">{scope.text}</p>
                    </div>
                  ))}
                </div>

                <h2>Open, or closed? That decision shapes everything</h2>
                <h3>Working in an occupied space</h3>
                <p>
                  If the business stays open, the project has to be built around customers. That means
                  defined work zones with real barriers, dust containment, protected paths in and out for
                  material, and trades scheduled so the loud wet work happens outside your busiest hours.
                  It also means accepting a longer calendar in exchange for uninterrupted revenue.
                </p>
                <p>
                  The honest limit: some scopes genuinely cannot be done safely around an operating
                  business — anything involving the electrical service, a full ceiling replacement, or
                  major demolition on the sales floor. If that is your project, we will say so during
                  planning rather than discovering it together in week two.
                </p>
                <h3>Working in a closed space</h3>
                <p>
                  When the space can be closed, work compresses. Full demolition, trades on site at once,
                  and a clean sequence of inspections. This is the fastest and usually the most
                  cost-efficient way to build a commercial renovation, and it is the reason a realistic
                  opening date starts with an honest conversation about closing.
                </p>

                <figure className="blog-inline-image">
                  <img
                    src={inlineImage}
                    alt="Interior renovation in progress with new cabinetry, counters and flooring installed by RDP Construction"
                    onError={onImgError}
                    decoding="async"
                  />
                  <figcaption>
                    Commercial interiors live or die on sequencing — the finishes come last because
                    everything else passes through them.
                  </figcaption>
                </figure>

                <h2>What shapes a commercial renovation estimate</h2>
                <p>
                  We do not publish square-foot figures, because a retail floor, an office suite and a
                  service bay at the same size are not comparable projects. What we can tell you is what
                  moves the number.
                </p>
                <ul className="blog-list">
                  <li>
                    <strong>How the space starts.</strong> A leased shell, a stripped unit and an occupied
                    suite are three different starting lines.
                  </li>
                  <li>
                    <strong>Whether mechanical, electrical or plumbing systems change.</strong> System work
                    is the biggest cost driver in any commercial renovation, and it is the part nobody
                    sees when the project is finished.
                  </li>
                  <li>
                    <strong>Layout and partitions.</strong> New walls, doors and ceilings create framing,
                    finishing and inspection work that adds up quickly per room.
                  </li>
                  <li>
                    <strong>Finish level and durability.</strong> A front-of-house finish standard and a
                    back-of-house one should not be the same. Spending where customers look and being
                    practical where they do not is how budgets stay intact.
                  </li>
                  <li>
                    <strong>Access, hours and phasing.</strong> Working nights, in stages, or around
                    tenants costs more than an empty building — but usually far less than closing.
                  </li>
                </ul>

                <h2>Commercial renovation questions</h2>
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
                  We serve commercial and residential clients across Albany, Rensselaer, Saratoga and
                  Schenectady counties. Hours are Mon&ndash;Fri 7am&ndash;6pm and Sat 8am&ndash;4pm.
                  Homeowners planning interior work are covered on our{" "}
                  <a href="/residential-renovations-capital-region-ny">residential renovations page</a>.
                  If your space is outside the region, call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a> and
                  ask.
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
                <h2 style={{ color: "#fff" }}>Built to your opening date.</h2>
              </div>
              <p style={{ color: "#c5d0c8" }}>
                One accountable crew from walkthrough to punch list — and a schedule that respects what
                your business actually needs.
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
          title="Related pages"
          links={[
            {
              href: "/residential-renovations-capital-region-ny",
              label: "Residential renovations, Capital Region",
              text: "Whole-home renovations, basement finishing, additions and interior millwork for homeowners across the region.",
            },
            {
              href: "/blog/commercial-construction-cost-saving-tips",
              label: "Ways to keep commercial construction costs down",
              text: "The cost guide we point business owners to before planning a fit-out or renovation.",
            },
            {
              href: "/kitchen-remodeling-rotterdam-ny",
              label: "Kitchen remodeling in Rotterdam, NY",
              text: "Residential kitchen scope — cabinetry, counters, tile and lighting — planned and built by the same crew.",
            },
            {
              href: "/services",
              label: "All RDP Construction services",
              text: "Residential and commercial construction, renovations, remodeling and project management in one place.",
            },
          ]}
        />

        <EstimateCta
          heading="Walk the space with us."
          text="Tell us the deadline and what the business needs to do. We will put together a scope and a free estimate you can plan around."
        />
      </main>

      <SiteFooter />
      <MobileCallBar />
    </div>
  );
}