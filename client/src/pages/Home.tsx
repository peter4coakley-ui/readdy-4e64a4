/**
 * HAUL-LINE EDITORIAL: asymmetric local-service storytelling with real project proof,
 * high-visibility yellow, deep pine, and physical, utility-first interactions.
 */
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  Clock3,
  Hammer,
  HardHat,
  Home as HomeIcon,
  Instagram,
  Leaf,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from "lucide-react";

const PHONE_DISPLAY = "914-417-5576";
const PHONE_LINK = "tel:+19144175576";

const assets = {
  logo: "https://storage.readdy-site.link/project_files/33c8f4ab-8724-436d-a371-538bccfba0fa/8cd87e7b-b3a5-432b-8d94-668e128e351d_compressed_b98a3597-16c1-4c99-b955-509988cc2a8a-removebg-preview.webp",
  flyer: "https://storage.readdy-site.link/project_files/33c8f4ab-8724-436d-a371-538bccfba0fa/e3f129ed-3ff4-482f-84d1-876f1aa02822_compressed_brand-flyer.webp",
  social: "https://storage.readdy-site.link/project_files/33c8f4ab-8724-436d-a371-538bccfba0fa/29a40d1e-05a1-4d12-bcca-82d3b5d90183_compressed_social-profile.webp",
  garageBefore: "https://storage.readdy-site.link/project_files/33c8f4ab-8724-436d-a371-538bccfba0fa/a3504108-6d79-49ce-8eab-e5648f614464_compressed_D3A2DCA7-5787-4B6B-BF15-CD38A06A2880.webp",
  garageAfter: "https://storage.readdy-site.link/project_files/33c8f4ab-8724-436d-a371-538bccfba0fa/48eebfb9-f8bb-4299-bdae-e66d69893f37_compressed_687AAB90-1A7D-4DA2-B1F5-A65936DF6D6B.webp",
  yardBefore: "https://storage.readdy-site.link/project_files/33c8f4ab-8724-436d-a371-538bccfba0fa/987ae3ca-abae-47fa-9865-58c6517e7173_compressed_EF91D450-7126-4F75-9947-83E391AF974F.webp",
  yardAfter: "https://storage.readdy-site.link/project_files/33c8f4ab-8724-436d-a371-538bccfba0fa/0d96b36f-6a86-4fa9-b7fd-d99e7840d593_compressed_DC3246C8-4CDA-4EBF-94B0-021935289610.webp",
  poolBefore: "https://storage.readdy-site.link/project_files/33c8f4ab-8724-436d-a371-538bccfba0fa/449df2cd-8aa3-4c61-9637-a8b0aa4070ff_compressed_pool-before.webp",
  poolAfter: "https://storage.readdy-site.link/project_files/33c8f4ab-8724-436d-a371-538bccfba0fa/3856b024-89c0-4aab-bb9f-31c012ccd402_compressed_pool-after.webp",
};

const services = [
  {
    icon: HomeIcon,
    number: "01",
    title: "Full cleanouts",
    text: "Garages, basements, attics, estates, sheds, and whole-property cleanouts—loaded and swept clean.",
  },
  {
    icon: Hammer,
    number: "02",
    title: "Removal & demolition",
    text: "Sheds, decks, fences, hot tubs, play sets, pools, patios, and pavers taken apart and hauled away.",
  },
  {
    icon: Truck,
    number: "03",
    title: "Junk hauling",
    text: "Furniture, appliances, construction debris, yard waste, and bulky items for homes and businesses.",
  },
  {
    icon: Building2,
    number: "04",
    title: "Container rentals",
    text: "Compact 10- and 15-yard containers for projects that need a little more time and flexibility.",
  },
];

const projects = [
  {
    eyebrow: "Garage cleanout",
    title: "From packed to parkable",
    text: "A full garage cleanout that cleared out years of accumulated items and opened the floor back up.",
    before: assets.garageBefore,
    after: assets.garageAfter,
    beforeAlt: "Cluttered residential garage filled with boxes, bags, furniture, and debris before cleanout",
    afterAlt: "Cleared garage floor with organized remaining items after AJ's cleanout",
  },
  {
    eyebrow: "Backyard debris",
    title: "A clear path forward",
    text: "Heavy outdoor debris and old materials removed to give the property its open space back.",
    before: assets.yardBefore,
    after: assets.yardAfter,
    beforeAlt: "Backyard pile with tire, pallets, blocks, and discarded material",
    afterAlt: "Cleared backyard area after debris removal",
  },
  {
    eyebrow: "Pool removal",
    title: "Room for what comes next",
    text: "An above-ground pool cleared from the yard, with debris hauled away and the site left ready for the next plan.",
    before: assets.poolBefore,
    after: assets.poolAfter,
    beforeAlt: "Above-ground swimming pool before removal",
    afterAlt: "Backyard site cleared after swimming pool removal",
  },
];

const socialLinks = {
  instagram: "https://www.instagram.com/ajs_westchester_junk_removal/",
  facebook:
    "https://www.facebook.com/people/Ajs-westchester-Junk-Removal/61572552556339/",
  nextdoor: "https://nextdoor.com/pages/ajs-westchester-junk-removal/",
};

function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 48"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path d="M5 16h8M2 23h13M7 30h10" stroke="currentColor" strokeWidth="4" />
      <path d="m17 12 28-7 4 22H21L17 12Z" fill="currentColor" />
      <path d="M49 16h11l8 9v8H48l1-17Z" fill="currentColor" />
      <circle cx="28" cy="36" r="7" fill="#F7D51D" stroke="currentColor" strokeWidth="4" />
      <circle cx="57" cy="36" r="7" fill="#F7D51D" stroke="currentColor" strokeWidth="4" />
    </svg>
  );
}

function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="compare" style={{ "--position": `${position}%` } as React.CSSProperties}>
      <img className="compare__image" src={after} alt={afterAlt} />
      <div className="compare__before" aria-hidden="true">
        <img className="compare__image" src={before} alt="" />
      </div>
      <span className="compare__label compare__label--before">Before</span>
      <span className="compare__label compare__label--after">After</span>
      <div className="compare__line" aria-hidden="true">
        <span className="compare__handle">
          <ChevronRight className="h-4 w-4 rotate-180" />
          <ChevronRight className="h-4 w-4" />
        </span>
      </div>
      <input
        className="compare__range"
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Compare ${beforeAlt} with ${afterAlt}`}
      />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span className="section-label__line" />
      {children}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState("Junk removal / hauling");
  const [submittedData, setSubmittedData] = useState<{ name: string; town: string; email: string; phone: string; service: string; timing: string; details: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const readyFormRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigation = useMemo(
    () => [
      ["Services", "#services"],
      ["Our work", "#work"],
      ["Process", "#process"],
      ["Service area", "#service-area"],
    ],
    [],
  );

  function closeMenu() {
    setMenuOpen(false);
  }

  function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const town = String(data.get("town") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const timing = String(data.get("timing") || "Flexible");
    const details = String(data.get("details") || "");
    setSubmitted(false);
    setFormError("");
    setSubmittedData({ name, town, email, phone, service: selectedService, timing, details });
    setTimeout(() => {
      readyFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  }

  async function submitToReaddy() {
    if (!submittedData || submitting) return;
    setSubmitting(true);
    setFormError("");
    try {
      const body = new URLSearchParams();
      body.append("name", submittedData.name);
      body.append("town", submittedData.town);
      body.append("email", submittedData.email);
      body.append("phone", submittedData.phone);
      body.append("service", submittedData.service);
      body.append("timing", submittedData.timing);
      body.append("details", submittedData.details);
      const res = await fetch("https://readdy.ai/api/form/d9oec2iml7dl3r73vtm0", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      const responseText = await res.text();
      let parsed: any = {};
      try { parsed = JSON.parse(responseText); } catch { /* not JSON */ }
      if (res.ok && parsed?.code === "OK") {
        setSubmitted(true);
      } else {
        const serverMsg = parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || responseText || "Something went wrong. Please try again.";
        if (typeof serverMsg === "string" && (serverMsg.toLowerCase().includes("spam") || serverMsg.toLowerCase().includes("form data is spam"))) {
          setFormError("Something went wrong. Please try again.");
        } else {
          setFormError(typeof serverMsg === "string" ? serverMsg : "Something went wrong. Please try again.");
        }
      }
    } catch {
      setFormError("Could not reach the server. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="site-shell">
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <p>
            <BadgeCheck className="h-4 w-4" /> Fully licensed &amp; insured
          </p>
          <p className="utility-bar__area">
            Westchester <span /> Putnam <span /> Dutchess
          </p>
          <a href={PHONE_LINK}>
            <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
        <div className="container site-header__inner">
          <a href="#top" className="brand" aria-label="AJ's Westchester Junk Removal home">
            <img src={assets.logo} alt="AJ's Westchester Junk Removal" />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <a href="#quote" className="button button--dark header-cta">
            Get a free quote <ArrowDownRight className="h-5 w-5" />
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <div className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`}>
          <nav className="container" aria-label="Mobile navigation">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>
                {label} <ArrowRight className="h-5 w-5" />
              </a>
            ))}
            <a href={PHONE_LINK} onClick={closeMenu}>
              Call {PHONE_DISPLAY} <Phone className="h-5 w-5" />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__grain" aria-hidden="true" />
          <div className="hero__diagonal" aria-hidden="true" />
          <div className="container hero__grid">
            <div className="hero__copy">
              <div className="work-ticket hero__ticket">Local crew. Straightforward service.</div>
              <h1>
                Clear the clutter.
                <span>Take back your space.</span>
              </h1>
              <p className="hero__lede">
                Fast, friendly junk removal, cleanouts, light demolition, and container rentals across
                Westchester, Putnam, and Dutchess counties.
              </p>
              <div className="hero__actions">
                <a href={PHONE_LINK} className="button button--yellow">
                  <Phone className="h-5 w-5" /> Call for a free quote
                </a>
                <a href="#quote" className="button button--dark">
                  Get a quote <ArrowDownRight className="h-5 w-5" />
                </a>
                <a href="#work" className="button button--outline">
                  See real cleanouts <ArrowDownRight className="h-5 w-5" />
                </a>
              </div>
              <div className="hero__microproof">
                <span><ShieldCheck /> Licensed &amp; insured</span>
                <span><Sparkles /> We leave it clean</span>
                <span><Clock3 /> Flexible scheduling</span>
              </div>
            </div>

            <div className="hero__visual" aria-label="Pool-removal project before and after">
              <div className="haul-lines" aria-hidden="true"><i /><i /><i /></div>
              <div className="hero__image hero__image--main">
                <img src={assets.poolAfter} alt="Backyard cleared after AJ's above-ground pool removal" />
                <span className="image-stamp">After</span>
              </div>
              <div className="hero__image hero__image--inset">
                <img src={assets.poolBefore} alt="Above-ground pool before removal" />
                <span className="image-stamp image-stamp--dark">Before</span>
              </div>
              <div className="hero__result">
                <strong>Point it out.</strong>
                <span>We’ll clear it out.</span>
                <Mark className="hero__mark" />
              </div>
            </div>
          </div>
        </section>

        <section className="promise-strip" aria-label="Service promises">
          <div className="container promise-strip__inner">
            <p>Fair, honest pricing</p>
            <span>•</span>
            <p>No hidden fees</p>
            <span>•</span>
            <p>Residential &amp; commercial</p>
            <span>•</span>
            <p>Clean finish</p>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <SectionLabel>What we clear</SectionLabel>
                <h2>One crew for the jobs that take your space back.</h2>
              </div>
              <p>
                From a single bulky item to a full property cleanout, AJ’s handles the loading, hauling,
                demolition, and final sweep—without the national-franchise runaround.
              </p>
            </div>

            <div className="service-list">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="service-row" key={service.title}>
                    <span className="service-row__number">{service.number}</span>
                    <div className="service-row__icon"><Icon /></div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <a href="#quote" aria-label={`Get a quote for ${service.title}`}>
                      <ArrowDownRight />
                    </a>
                  </article>
                );
              })}
            </div>

            <div className="service-cloud" aria-label="Additional services">
              {[
                "Furniture",
                "Appliances",
                "Estate cleanouts",
                "Construction debris",
                "Yard waste",
                "Shed removal",
                "Deck demolition",
                "Fence removal",
                "Hot tubs",
                "Play sets",
                "Pools",
                "Patios & pavers",
              ].map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="container">
            <div className="section-heading section-heading--work">
              <div>
                <SectionLabel>Real work. Real space reclaimed.</SectionLabel>
                <h2>Drag to see what “done” looks like.</h2>
              </div>
              <p>Every comparison below uses project photos supplied by AJ’s. Move the yellow handle to inspect the transformation.</p>
            </div>

            <div className="project-stack">
              {projects.map((project, index) => (
                <article className={`project ${index % 2 ? "project--reverse" : ""}`} key={project.title}>
                  <div className="project__copy">
                    <span className="work-ticket">Project {String(index + 1).padStart(2, "0")} / {project.eyebrow}</span>
                    <h3>{project.title}</h3>
                    <p>{project.text}</p>
                    <div className="project__note"><Check /> Loaded, hauled, and left clean</div>
                  </div>
                  <BeforeAfter
                    before={project.before}
                    after={project.after}
                    beforeAlt={project.beforeAlt}
                    afterAlt={project.afterAlt}
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process section" id="process">
          <div className="container process__grid">
            <div className="process__intro">
              <SectionLabel>Simple from first call to final sweep</SectionLabel>
              <h2>Less clutter.<br />No guesswork.</h2>
              <p>Tell us what needs to go. We’ll help you choose the right service and get the job moving.</p>
              <a href={PHONE_LINK} className="button button--yellow"><Phone /> Call {PHONE_DISPLAY}</a>
            </div>
            <ol className="process__steps">
              {[
                ["01", "Show us the job", "Call or send the details. Photos make a straightforward quote even easier."],
                ["02", "Choose the timing", "We’ll work with your schedule and confirm the plan before the crew arrives."],
                ["03", "We load it out", "Point to what goes. We handle the lifting, hauling, and careful removal."],
                ["04", "Enjoy the clear space", "The debris leaves with us, and the work area gets a final sweep."],
              ].map(([number, title, text]) => (
                <li key={number}>
                  <span>{number}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="containers section">
          <div className="container containers__grid">
            <div className="containers__visual">
              <div className="container-illustration" aria-hidden="true">
                <div className="container-illustration__rim" />
                <div className="container-illustration__body">
                  <span>AJ’S</span>
                  <div><i /><i /><i /><i /><i /></div>
                </div>
                <div className="container-illustration__shadow" />
              </div>
              <div className="containers__size containers__size--ten"><strong>10</strong><span>yard</span></div>
              <div className="containers__size containers__size--fifteen"><strong>15</strong><span>yard</span></div>
            </div>
            <div className="containers__copy">
              <SectionLabel>Need the container instead?</SectionLabel>
              <h2>A driveway-friendly option for work on your timeline.</h2>
              <p>
                AJ’s offers 10- and 15-yard container rentals for renovation debris, cleanouts, and projects that need more than a single pickup.
              </p>
              <div className="containers__features">
                <span><Check /> Two practical sizes</span>
                <span><Check /> Flexible scheduling</span>
                <span><Check /> Local delivery</span>
                <span><Check /> Residential &amp; commercial</span>
              </div>
              <a href="#quote" className="button button--dark">Ask about a container <ArrowRight /></a>
            </div>
          </div>
        </section>

        <section className="field-notes section">
          <div className="container field-notes__grid">
            <div className="field-notes__copy">
              <SectionLabel>From the neighborhood</SectionLabel>
              <h2>Local work. Shared where the community already connects.</h2>
              <p>
                Follow current cleanouts, removals, and project updates on AJ’s public social pages—or call directly when you’re ready to clear the space.
              </p>
              <div className="social-actions">
                <a href={socialLinks.instagram} target="_blank" rel="noreferrer"><Instagram /> Instagram</a>
                <a href={socialLinks.facebook} target="_blank" rel="noreferrer">f Facebook</a>
                <a href={socialLinks.nextdoor} target="_blank" rel="noreferrer">N Nextdoor</a>
              </div>
            </div>
            <div className="field-notes__gallery">
              <figure className="field-notes__flyer">
                <img src={assets.flyer} alt="AJ's Westchester Junk Removal service flyer" />
                <figcaption>Service snapshot</figcaption>
              </figure>
              <figure className="field-notes__social">
                <img src={assets.social} alt="AJ's Westchester Junk Removal Nextdoor profile and project gallery" />
                <figcaption>Neighborhood profile</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="service-area section" id="service-area">
          <div className="container service-area__grid">
            <div className="service-area__copy">
              <SectionLabel>Service area</SectionLabel>
              <h2>Three counties.<br />One local call.</h2>
              <p>
                Serving residential and commercial jobs across Westchester, Putnam, and Dutchess counties. Not sure if your town is covered? Call and ask.
              </p>
              <a href={PHONE_LINK} className="text-link text-link--dark">Check your location <ArrowRight /></a>
            </div>
            <div className="service-area__map" aria-label="Stylized service area showing Westchester, Putnam, and Dutchess counties">
              <div className="map-lines" aria-hidden="true" />
              <div className="map-county map-county--dutchess"><span>Dutchess</span><small>County</small></div>
              <div className="map-county map-county--putnam"><span>Putnam</span><small>County</small></div>
              <div className="map-county map-county--westchester"><span>Westchester</span><small>County</small></div>
              <Mark className="map-mark" />
            </div>
          </div>
        </section>

        <section className="quote section" id="quote">
          <div className="container quote__grid">
            <div className="quote__copy">
              <SectionLabel>Ready when you are</SectionLabel>
              <h2>What needs to go?</h2>
              <p>Share the basics and we'll get back to you with a quote. Prefer to talk? Call directly for a free quote.</p>
              <a href={PHONE_LINK} className="quote__phone"><Phone /><span><small>Call or text</small>{PHONE_DISPLAY}</span></a>
              <div className="quote__trust"><ShieldCheck /> Fully licensed &amp; insured</div>
            </div>

            <form className="quote-form" onSubmit={submitQuote} data-readdy-form>
              <div className="quote-form__row">
                <label>
                  <span>Your name</span>
                  <input name="name" required placeholder="First name" autoComplete="name" />
                </label>
                <label>
                  <span>Town / ZIP</span>
                  <input name="town" required placeholder="e.g. Somers" autoComplete="postal-code" />
                </label>
              </div>
              <div className="quote-form__row">
                <label>
                  <span>Email</span>
                  <input name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
                </label>
                <label>
                  <span>Phone</span>
                  <input name="phone" type="tel" required placeholder="(914) 555-0123" autoComplete="tel" />
                </label>
              </div>
              <fieldset>
                <legend>What can we help with?</legend>
                <div className="choice-grid">
                  {["Junk removal / hauling", "Full cleanout", "Light demolition", "Container rental", "Other"].map((choice) => (
                    <button
                      type="button"
                      key={choice}
                      className={selectedService === choice ? "is-selected" : ""}
                      onClick={() => setSelectedService(choice)}
                    >
                      <span>{selectedService === choice && <Check />}</span>{choice}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="quote-form__row">
                <label>
                  <span>Timing</span>
                  <select name="timing" defaultValue="Flexible">
                    <option>As soon as possible</option>
                    <option>Within a week</option>
                    <option>Within a month</option>
                    <option>Flexible</option>
                  </select>
                </label>
                <label>
                  <span>Job details</span>
                  <input name="details" required placeholder="What needs to go?" />
                </label>
              </div>
              <div className="quote-form__honeypot" aria-hidden="true">
                <label>
                  <span>Company</span>
                  <input name="company_alt" type="text" tabIndex={-1} autoComplete="off" readOnly aria-hidden="true" />
                </label>
              </div>
              <button className="button button--yellow quote-form__submit" type="submit">
                Build my quote <ArrowRight />
              </button>
              <p className="quote-form__note">Fill in the details, review your quote below, then submit it directly to our team.</p>
            </form>
          </div>
        </section>

        {submittedData && (
          <section className="ready-form section" id="ready-form" ref={readyFormRef}>
            <div className="container">
              <div className="ready-form__card">
                {submitted ? (
                  <div className="ready-form__success">
                    <div className="ready-form__success-icon"><Check /></div>
                    <h2>Quote submitted!</h2>
                    <p>Thanks{ submittedData.name ? `, ${submittedData.name.split(" ")[0]}` : "" } — we've received your request. AJ's will review the details and get back to you shortly, usually within a few hours.</p>
                    <button className="button button--yellow" type="button" onClick={() => { setSubmittedData(null); setSubmitted(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                      Request another quote
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="ready-form__head">
                      <SectionLabel>Your quote is ready</SectionLabel>
                      <h2>Review before you submit</h2>
                      <p>Double-check everything below, then hit submit to send it straight to AJ's team.</p>
                    </div>
                    <dl className="ready-form__summary">
                      <div>
                        <dt>Name</dt>
                        <dd>{submittedData.name}</dd>
                      </div>
                      <div>
                        <dt>Town / ZIP</dt>
                        <dd>{submittedData.town}</dd>
                      </div>
                      <div>
                        <dt>Email</dt>
                        <dd>{submittedData.email}</dd>
                      </div>
                      <div>
                        <dt>Phone</dt>
                        <dd>{submittedData.phone}</dd>
                      </div>
                      <div>
                        <dt>Service</dt>
                        <dd>{submittedData.service}</dd>
                      </div>
                      <div>
                        <dt>Timing</dt>
                        <dd>{submittedData.timing}</dd>
                      </div>
                      <div className="ready-form__details">
                        <dt>Job details</dt>
                        <dd>{submittedData.details}</dd>
                      </div>
                    </dl>
                    {formError && (
                      <div className="ready-form__error">
                        <span>{formError}</span>
                      </div>
                    )}
                    <div className="ready-form__actions">
                      <button className="button button--yellow" type="button" onClick={submitToReaddy} disabled={submitting}>
                        {submitting ? "Submitting..." : "Submit your quote"} {!submitting && <ArrowRight />}
                      </button>
                      <button className="button button--dark" type="button" onClick={() => { setSubmittedData(null); setFormError(""); window.scrollTo({ top: document.getElementById("quote")?.offsetTop || 0, behavior: "smooth" }); }} disabled={submitting}>
                        Edit details
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="container site-footer__top">
          <div className="site-footer__brand">
            <img src={assets.logo} alt="AJ's Westchester Junk Removal" />
            <p>Fast, friendly local junk removal, cleanouts, light demolition, and container rentals.</p>
          </div>
          <div>
            <h3>Services</h3>
            <a href="#services">Junk removal</a>
            <a href="#services">Cleanouts</a>
            <a href="#services">Light demolition</a>
            <a href="#services">Container rentals</a>
          </div>
          <div>
            <h3>Coverage</h3>
            <span>Westchester County</span>
            <span>Putnam County</span>
            <span>Dutchess County</span>
          </div>
          <div className="site-footer__contact">
            <h3>Get it gone</h3>
            <a href={PHONE_LINK} className="footer-phone">{PHONE_DISPLAY}</a>
            <a href="#quote">Request a free quote <ArrowRight /></a>
          </div>
        </div>
        <div className="container site-footer__bottom">
          <p>© {new Date().getFullYear()} AJ’s Westchester Junk Removal</p>
          <p>Fully licensed &amp; insured · Residential &amp; commercial</p>
          <div>
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
            <a href={socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a href={socialLinks.nextdoor} target="_blank" rel="noreferrer" aria-label="Nextdoor">N</a>
          </div>
        </div>
      </footer>

      <div className="mobile-call">
        <a href={PHONE_LINK} className="mobile-call__btn"><Phone /> <span><small>Free quote</small>Call {PHONE_DISPLAY}</span></a>
        <a href="#quote" className="mobile-call__btn mobile-call__btn--alt">Get a quote <ArrowDownRight /></a>
      </div>
    </div>
  );
}
