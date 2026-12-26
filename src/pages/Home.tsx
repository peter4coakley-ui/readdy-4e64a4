import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  BadgeCheck,
  Calendar,
  Check,
  CheckCircle,
  ChevronRight,
  Clock,
  Clock3,
  DoorOpen,
  Hammer,
  HardHat,
  Home as HomeIcon,
  ImagePlus,
  Instagram,
  Landmark,
  Menu,
  Phone,
  Ruler,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { AnimCardFanSpread } from "@readdy/anim/card/card-fan-spread/react";
import HomeServiceSections from "@/components/feature/HomeServiceSections";
import HomeCostGuides from "@/components/feature/HomeCostGuides";
import HomeKitchenCostSection from "@/components/feature/HomeKitchenCostSection";
import HomeFaq from "@/components/feature/HomeFaq";
import HomeAreasServed from "@/components/feature/HomeAreasServed";
import HomeReviewsProof from "@/components/feature/HomeReviewsProof";

const PHONE_DISPLAY = "(518) 461-3771";
const PHONE_LINK = "tel:+15184613771";
const FINANCING_URL = "https://www.hfsfinancial.net/promo/6a73582f90c9b175582fe21c";

const assets = {
  logo: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/522677e5-bfcd-4eca-95ee-969ec16f94fb_compressed_logo-274.webp",
  socialProfile: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/4eac62fe-9a09-4664-a2ae-38e52a834e8f_compressed_23ec5ebe-5e5e-4104-a060-ca3320e4af0b_compressed_IMG_9828-opt.webp",
  heroMain: "https://readdy.ai/api/search-image?query=Modern%20kitchen%20renovation%20with%20white%20shaker%20cabinets%2C%20quartz%20countertops%20with%20subtle%20gray%20veining%2C%20subway%20tile%20backsplash%20in%20herringbone%20pattern%2C%20brushed%20brass%20pendant%20lights%20over%20a%20large%20island%20with%20bar%20seating%2C%20wide%20plank%20light%20oak%20hardwood%20floors%2C%20recessed%20ceiling%20lighting%2C%20professional%20real%20estate%20photography%20style%2C%20warm%20neutral%20tones%2C%20bright%20and%20airy%20interior%2C%20clean%20composition&width=1200&height=900&seq=gallery-kitchen-01&orientation=landscape",
  heroInset: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/f36929a3-10e5-4c0f-bcd7-d3e0149f12dd_compressed_07d466b4-2971-4153-b1e6-2e8b3093e8a8_compressed_image000003-2-opt.webp",
  project1: "https://readdy.ai/api/search-image?query=Open%20concept%20luxury%20kitchen%20with%20dark%20navy%20lower%20cabinets%20and%20white%20upper%20cabinets%2C%20marble%20waterfall%20island%20with%20seating%2C%20polished%20chrome%20fixtures%2C%20stainless%20steel%20professional%20range%20with%20custom%20range%20hood%2C%20under%20cabinet%20lighting%2C%20engineered%20hardwood%20flooring%20in%20warm%20gray%2C%20natural%20window%20light%2C%20high%20end%20residential%20interior%20photography%2C%20clean%20composition&width=1200&height=900&seq=gallery-kitchen-02&orientation=landscape",
  project2: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/a16cd9fb-a49b-457e-aa8a-c5b3ced24053_compressed_3c3d0c54-c976-4abc-a656-33487ae9b393_compressed_image000003-3-opt.webp",
  project3: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/c80f55ec-2495-4479-b3af-bd9532b4f891_compressed_b48d34ca-7bd1-40d1-bdbc-57a832307287_compressed_image000001-4-opt.webp",
  project4: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/f36929a3-10e5-4c0f-bcd7-d3e0149f12dd_compressed_07d466b4-2971-4153-b1e6-2e8b3093e8a8_compressed_image000003-2-opt.webp",
  qualityImage: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/07e4da02-4b34-4c23-a8fa-cc51025742a5_compressed_4cb86c81-e15e-408a-a8c5-87758ac4137c_compressed_image000002-3-opt.webp",
  fieldNote1: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/522677e5-bfcd-4eca-95ee-969ec16f94fb_compressed_logo-274.webp",
  fieldNote2: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/4eac62fe-9a09-4664-a2ae-38e52a834e8f_compressed_23ec5ebe-5e5e-4104-a060-ca3320e4af0b_compressed_IMG_9828-opt.webp",
  kitchenFeature: "https://readdy.ai/api/search-image?query=Contemporary%20kitchen%20renovation%20with%20flat%20panel%20walnut%20cabinets%2C%20white%20quartz%20countertops%2C%20full%20height%20marble%20backsplash%2C%20integrated%20stainless%20steel%20appliances%2C%20island%20with%20waterfall%20edge%20and%20integrated%20sink%2C%20minimalist%20pendant%20lights%2C%20ceramic%20wood%20look%20tile%20floor%2C%20professional%20interior%20photography%2C%20bright%20natural%20light%2C%20clean%20composition&width=1200&height=900&seq=gallery-kitchen-03&orientation=landscape",
  bathFeature: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/238c16ef-496d-4a33-9230-1ff49cd41ac1_compressed_7b326e5b-852b-4e0d-a0c8-9db4d70979f8_compressed_image000008-opt.webp",
  additionFeature: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/27051f3b-b50d-4437-9bfe-a758d3421c14_compressed_a0d1e73e-0fff-4448-8014-2124134cb466_compressed_image000009-2-opt.webp",
};

const services = [
  { icon: HomeIcon, number: "01", title: "Home additions & whole-home renovations", text: "Additions, bump-outs, sunrooms, finished basements, and whole-home renovations that turn square footage you already own into rooms you actually use." },
  { icon: Hammer, number: "02", title: "Kitchen remodels", text: "Layout, cabinetry, countertops, backsplash, lighting, and flooring planned as one sequence — the work triangle settled before anything gets torn out." },
  { icon: Sparkles, number: "03", title: "Bathroom remodels", text: "Full bathroom renovations and tub-to-shower conversions — waterproofing, slope, and substrate first, then tile, fixtures, ventilation, and moisture-rated trim." },
  { icon: DoorOpen, number: "04", title: "Doors, windows & interior finishes", text: "Door and window installation, custom trim, stair work, and the finishing details that make a room read finished." },
  { icon: Ruler, number: "05", title: "Decks, patios & outdoor living", text: "Custom decks, paver patios, railings, and fencing — planned and scheduled for the season that suits the build." },
];

const projects = [
  { eyebrow: "Kitchen remodel", title: "A kitchen built around how you actually cook", text: "A finished open-concept kitchen: navy base cabinetry, white uppers above, a marble waterfall island and a professional range under a custom hood. The layout and the work triangle were settled on paper first — cabinets get set and shimmed level before the counters are templated, because every seam downstream is measured off that first line.", image: assets.project1, alt: "Finished open-concept kitchen with navy and white cabinetry and a marble waterfall island by RDP Construction" },
  { eyebrow: "Bath remodel", title: "Tub and shower, rebuilt in stone-look tile", text: "Large-format tile, a recessed niche framed into the wall, and brushed nickel fixtures. Setting big tile true starts with a flat substrate.  That prep is what decides how the finished wall reads.", image: assets.project2, alt: "Tub and shower surround remodeled in large-format stone-look tile with a recessed niche and brushed nickel fixtures by RDP Construction" },
  { eyebrow: "Glass & tile", title: "Frameless glass, matte black hardware", text: "A frameless enclosure only looks effortless when the curb is level and the wall is plumb before the glass is measured. We set the surround and the hardware as one assembly so the door swings clean for years.", image: assets.project3, alt: "Frameless glass shower enclosure with matte black hardware and large-format tile surround by RDP Construction" },
  { eyebrow: "Millwork & stairs", title: "Staircase and railing, finished right", text: "Warm wood treads, white risers, and a painted shaker railing. Stairs carry more visual weight per square foot than any other part of a house, so the balusters, stringer casing, and trim get finished as one continuous detail.", image: assets.project4, alt: "Finished interior staircase with warm wood treads, white risers, and a painted shaker railing by RDP Construction" },
];

const coreProjects = [
  {
    ticket: "Home additions",
    title: "Additions that add room without moving house",
    text: "An addition is a planning problem before it is a building problem. The new space has to meet the existing roof, walls and floor cleanly, and the mechanicals have to reach it. We settle that first, then frame, finish and trim the new room to match the house it joins.",
    caption: "Window-wall sunroom addition with gray siding.",
    image: assets.additionFeature,
    alt: "Home addition with a full window-wall sunroom and gray siding installed by RDP Construction",
    points: ["Additions and bump-outs", "Sunrooms and window walls", "Whole-home renovation phase by phase"],
    href: "/residential-renovations-capital-region-ny",
    linkLabel: "Residential renovations, Capital Region",
  },
  {
    ticket: "Kitchen remodeling",
    title: "Kitchens planned before anything gets torn out",
    text: "Cabinets get set and shimmed level first, because the counter template, the backsplash and every seam downstream are measured off that one line. Settle the layout, the work triangle and where the light lands on paper while they are still cheap to change, and the finished kitchen reads as one room instead of a set of new parts.",
    caption: "Walnut cabinetry, quartz counters and a full-height marble backsplash.",
    image: assets.kitchenFeature,
    alt: "Finished contemporary kitchen with walnut cabinets, white quartz countertops and a marble backsplash by RDP Construction",
    points: ["Cabinetry, countertops and backsplash", "Tile, flooring and trim in one sequence", "Task and general lighting planned together"],
    href: "/kitchen-remodeling-rotterdam-ny",
    linkLabel: "Kitchen remodeling in Rotterdam, NY",
  },
  {
    ticket: "Bathroom remodeling",
    title: "Bathrooms built around waterproofing, not just tile",
    text: "Tile is the layer you see. The membrane, substrate and slope behind it are what protect the ceiling below. Those go in before a single tile is set, whether the layout stays where it is or the plumbing moves.",
    caption: "Dark wood vanity with a white quartz top.",
    image: assets.bathFeature,
    alt: "Updated bathroom with dark wood vanity, white quartz countertop and brushed nickel fixtures by RDP Construction",
    points: ["Full renovations and tub-to-shower conversions", "Waterproofing, slope and tile setting", "Ventilation, lighting and moisture-rated trim"],
    href: "/bathroom-remodeling-schenectady-ny",
    linkLabel: "Bathroom remodeling in Schenectady, NY",
  },
];

const socialLinks = {
  instagram: "https://www.instagram.com/rdpcc/",
  facebook: "https://www.facebook.com/profile.php?id=61592790172179",
};

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

function Mark({ className = "" }: { className?: string }) {
  return <HardHat className={className} />;
}

function ProjectShowcase({ image, alt }: { image: string; alt: string }) {
  return (
    <div className="project-showcase">
      <img src={image} alt={alt} onError={onImgError} decoding="async" />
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
  const [selectedService, setSelectedService] = useState("Kitchen & bath renovation");
  const [submittedData, setSubmittedData] = useState<{ name: string; town: string; email: string; phone: string; service: string; timing: string; details: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const readyFormRef = useRef<HTMLDivElement>(null);

  const [selectedSameDayService, setSelectedSameDayService] = useState("Kitchen & bath renovation");
  const [sameDayStep, setSameDayStep] = useState(0);
  const [sameDaySubmitting, setSameDaySubmitting] = useState(false);
  const [sameDaySubmitted, setSameDaySubmitted] = useState(false);
  const [sameDayFormError, setSameDayFormError] = useState("");
  const [sameDayName, setSameDayName] = useState("");
  const [sameDayData, setSameDayData] = useState<{ name: string; town: string; email: string; phone: string; service: string; details: string } | null>(null);
  const [quoteImages, setQuoteImages] = useState<File[]>([]);
  const [sameDayImages, setSameDayImages] = useState<File[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mql.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const navigation = useMemo(() => [
    ["Services", "/services"],
    ["Our work", "#work"],
    ["Gallery", "/gallery"],
    ["Blog", "/blog"],
    ["Process", "#process"],
    ["Service area", "#service-area"],
    ["Same Day Estimates", "#same-day"],
  ], []);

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
      const body = new FormData();
      body.append("name", submittedData.name);
      body.append("town", submittedData.town);
      body.append("email", submittedData.email);
      body.append("phone", submittedData.phone);
      body.append("service", submittedData.service);
      body.append("timing", submittedData.timing);
      body.append("details", submittedData.details);
      quoteImages.forEach((file) => body.append("images", file));
      const res = await fetch("https://readdy.ai/api/form/d9ojah4it35ii3jdm8pg", {
        method: "POST",
        body,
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

  async function submitSameDay(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const town = String(data.get("town") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const details = String(data.get("details") || "");

    const honeypot = String(data.get("company_alt") || "").trim();
    if (honeypot) {
      setSameDaySubmitted(true);
      setSameDayName(name);
      setTimeout(() => {
        window.open("https://square.link/u/lyzjaOaZ", "_blank");
      }, 800);
      return;
    }

    if (sameDayStep === 0) {
      setSameDayData({ name, town, email, phone, service: selectedSameDayService, details });
      setSameDayStep(1);
      setSameDayFormError("");
      window.open("https://square.link/u/lyzjaOaZ", "_blank");
      return;
    }

    if (sameDayStep === 1) {
      if (!sameDayData) return;
      setSameDaySubmitting(true);
      setSameDayFormError("");
      try {
        const body = new FormData();
        body.append("name", sameDayData.name);
        body.append("town", sameDayData.town);
        body.append("email", sameDayData.email);
        body.append("phone", sameDayData.phone);
        body.append("service", sameDayData.service);
        body.append("timing", "Today");
        body.append("details", sameDayData.details);
        sameDayImages.forEach((file) => body.append("images", file));
        const res = await fetch("https://readdy.ai/api/form/d9ojabkit35ii3jdm8p0", {
          method: "POST",
          body,
        });
        const responseText = await res.text();
        let parsed: any = {};
        try { parsed = JSON.parse(responseText); } catch { /* not JSON */ }
        if (res.ok && parsed?.code === "OK") {
          setSameDaySubmitted(true);
          setSameDayName(sameDayData.name);
        } else {
          const serverMsg = parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || responseText || "Something went wrong. Please try again.";
          if (typeof serverMsg === "string" && (serverMsg.toLowerCase().includes("spam") || serverMsg.toLowerCase().includes("form data is spam"))) {
            setSameDayFormError("Something went wrong. Please try again.");
          } else {
            setSameDayFormError(typeof serverMsg === "string" ? serverMsg : "Something went wrong. Please try again.");
          }
        }
      } catch {
        setSameDayFormError("Could not reach the server. Please check your connection and try again.");
      } finally {
        setSameDaySubmitting(false);
      }
    }
  }

  function handleQuoteImages(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      setQuoteImages(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  }
  function removeQuoteImage(index: number) {
    setQuoteImages(prev => prev.filter((_, i) => i !== index));
  }
  function handleSameDayImages(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      setSameDayImages(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  }
  function removeSameDayImage(index: number) {
    setSameDayImages(prev => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="site-shell">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": "https://rdpcc.org/#business",
          "name": "RDP Construction Company",
          "telephone": "+1-518-461-3771",
          "email": "rdpcc123@gmail.com",
          "image": assets.heroMain,
          "logo": assets.logo,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "3028 Myrtle Avenue",
            "addressLocality": "Rotterdam",
            "addressRegion": "NY",
            "postalCode": "12306",
            "addressCountry": "US"
          },
          "url": "https://rdpcc.org/",
          "sameAs": [socialLinks.instagram, socialLinks.facebook],
          "openingHours": ["Mo-Fr 07:00-18:00", "Sa 08:00-16:00"],
          "areaServed": [
            { "@type": "AdministrativeArea", "name": "Albany County NY" },
            { "@type": "AdministrativeArea", "name": "Rensselaer County NY" },
            { "@type": "AdministrativeArea", "name": "Saratoga County NY" },
            { "@type": "AdministrativeArea", "name": "Schenectady County NY" }
          ]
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
          <a href="#top" className="brand" aria-label="RDP Construction Company home">
            <img src={assets.logo} alt="RDP Construction Company" onError={onImgError} decoding="async" />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <a href="#same-day" className="button button--dark header-cta whitespace-nowrap">Priority Same-Day Estimate <ArrowDownRight className="h-5 w-5" /></a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-nav"
            onClick={() => setMenuOpen(v => !v)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <div
          id="site-mobile-nav"
          className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`}
          aria-hidden={!menuOpen}
        >
          <nav className="container" aria-label="Mobile navigation">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label} <ArrowRight className="h-5 w-5" /></a>
            ))}
            <a href={PHONE_LINK} onClick={() => setMenuOpen(false)}>Call {PHONE_DISPLAY} <Phone className="h-5 w-5" /></a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__grain" aria-hidden="true" />
          <div className="hero__diagonal" aria-hidden="true" />
          <div className="container hero__grid">
            <div className="hero__copy">
              <div className="work-ticket hero__ticket">Winter project season. Additions, kitchens &amp; baths.</div>
              <h1>Your Capital Region contractor<br /> <span>for home additions, kitchen remodels and bathroom remodels.</span></h1>
              <p className="hero__lede">Based in Rotterdam, RDP Construction Company remodels homes in Albany, Schenectady, Troy, Saratoga Springs and the towns in between. We build additions and renovate kitchens and baths. For retailers and facility managers, we handle carpentry, door repairs, painting and fixture installation. Call (518) 461-3771 for a free estimate.</p>
              <div className="hero__actions">
                <a href="https://rdpconstructioncompany.simplywise.com" target="_blank" rel="noopener" className="button button--yellow hero__action">Get a Fast Estimate <ArrowRight className="h-5 w-5" /></a>
                <a href={PHONE_LINK} className="button button--yellow hero__action"><Phone className="h-5 w-5" /> Call now</a>
              </div>
              <div className="hero__links">
                <a href="#same-day" className="text-link">Same-day estimate <ArrowDownRight className="h-4 w-4" /></a>
                <a href={FINANCING_URL} target="_blank" rel="noopener noreferrer" className="text-link"><Landmark className="h-4 w-4" /> Financing available</a>
                <a href="#work" className="text-link">See our work <ArrowDownRight className="h-4 w-4" /></a>
              </div>
              <div className="hero__microproof">
                <span><ShieldCheck /> Licensed &amp; insured</span>
                <span><Sparkles /> Premium craftsmanship</span>
                <span><Clock3 /> On-time completion</span>
              </div>
            </div>
            <div className="hero__visual" aria-label="Kitchen, bath and interior renovation project showcase">
              <div className="haul-lines" aria-hidden="true"><i /><i /><i /></div>
              {prefersReducedMotion ? (
                <>
                  <div className="hero__image hero__image--main">
                    <img src={assets.heroMain} alt="Finished kitchen remodel with white shaker cabinets, quartz countertops and brass pendant lights by RDP Construction" onError={onImgError} decoding="async" />
                  </div>
                  <div className="hero__image hero__image--inset">
                    <img src={assets.heroInset} alt="Finished interior staircase with warm wood treads, white risers, and a painted shaker railing" onError={onImgError} decoding="async" />
                  </div>
                </>
              ) : (
                <AnimCardFanSpread spread={16} rotation={6}>
                  <div className="hero__image hero__image--main">
                    <img src={assets.heroMain} alt="Finished kitchen remodel with white shaker cabinets, quartz countertops and brass pendant lights by RDP Construction" onError={onImgError} decoding="async" />
                  </div>
                  <div className="hero__image hero__image--inset">
                    <img src={assets.heroInset} alt="Finished interior staircase with warm wood treads, white risers, and a painted shaker railing" onError={onImgError} decoding="async" />
                  </div>
                </AnimCardFanSpread>
              )}
            </div>
          </div>
        </section>

        <section className="promise-strip" aria-label="Service promises">
          <div className="container promise-strip__inner">
            <p>Fully licensed &amp; insured</p><span>&bull;</span>
            <p>Residential &amp; commercial</p><span>&bull;</span>
            <p>Premium craftsmanship</p><span>&bull;</span>
            <p>Free estimates</p>
          </div>
        </section>

        <section className="seasonal-note" aria-label="Seasonal note">
          <div className="container seasonal-note__inner">
            <span className="seasonal-note__tag"><Sparkles className="h-4 w-4" /> Winter project season</span>
            <p>Cold weather is interior season — kitchens, baths, basements, and millwork. <strong>Free estimates, same-day estimate requests.</strong></p>
            <a href="#quote">Get a free estimate <ArrowRight className="h-4 w-4" /></a>
          </div>
        </section>

        <section className="testimonial-note" aria-labelledby="customer-testimonial-title">
          <div className="container">
            <article className="testimonial-note__card">
              <div className="testimonial-note__intro">
                <SectionLabel>Client feedback</SectionLabel>
                <h2 id="customer-testimonial-title">What Our Customers Say</h2>
                <p className="testimonial-note__stars">
                  <span aria-hidden="true">★★★★★</span>
                  <span className="sr-only">5 out of 5 stars</span>
                </p>
              </div>
              <blockquote className="testimonial-note__quote">
                <p>
                  &ldquo;Pro responded quickly and with professionalism. He always showed up on time and
                  completed the job on time agreed. He did a great job and even helped us with extra stuff
                  with no extra cost. Thanks Raffaele.&rdquo;
                </p>
                <footer>
                  <cite>— Kossi Amlalo, Troy, NY</cite>
                </footer>
              </blockquote>
            </article>
          </div>
        </section>

        <section className="core-projects section" id="featured-projects">
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <SectionLabel>What we build most</SectionLabel>
                <h2>Home additions, kitchen remodels and bathroom remodels.</h2>
              </div>
              <p>
                These three scopes carry most of our work across Albany, Rensselaer, Saratoga and
                Schenectady counties. Each one has a sequence that matters more than the finishes — get it
                wrong and every trade after it is fixing someone else&apos;s work.
              </p>
            </div>
            <div className="core-project-stack">
              {coreProjects.map((project, index) => (
                <article
                  className={`core-project ${index % 2 ? "core-project--reverse" : ""}`}
                  key={project.ticket}
                >
                  <figure className="core-project__media">
                    <img src={project.image} alt={project.alt} onError={onImgError} decoding="async" />
                    <figcaption>{project.caption}</figcaption>
                  </figure>
                  <div className="core-project__copy">
                    <span className="work-ticket">{project.ticket}</span>
                    <h3>{project.title}</h3>
                    <p>{project.text}</p>
                    <ul className="core-project__list">
                      {project.points.map((point) => (
                        <li key={point}><Check /><span>{point}</span></li>
                      ))}
                    </ul>
                    <a href={project.href} className="core-project__link">
                      {project.linkLabel} <ArrowRight />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="trust-section section" id="trust">
          <div className="container">
            <div className="trust-section__heading">
              <SectionLabel>A Name You Can Trust</SectionLabel>
              <h2>Why homeowners across the Capital Region choose RDP.</h2>
            </div>
            <div className="trust-section__grid">
              <article className="trust-card">
                <div className="trust-card__icon"><Calendar /></div>
                <h3>27+ years combined experience</h3>
                <p>Decades of hands-on expertise in residential construction, kitchen and bath remodeling, and interior renovation projects across New York&apos;s Capital Region.</p>
              </article>
              <article className="trust-card">
                <div className="trust-card__icon"><CheckCircle /></div>
                <h3>100% satisfaction guarantee</h3>
                <p>We stand behind every project. If something is not right, we make it right — no excuses, no delays, no shortcuts.</p>
              </article>
              <article className="trust-card">
                <div className="trust-card__icon"><Shield /></div>
                <h3>Fully licensed &amp; insured</h3>
                <p>Complete protection for you and your property. RDP carries all required licenses and full insurance coverage for every job site.</p>
              </article>
              <article className="trust-card">
                <div className="trust-card__icon"><Star /></div>
                <h3>Premium materials only</h3>
                <p>We source top-grade lumber, cabinetry, tile, fixtures, and finishes so your build lasts longer and looks better.</p>
              </article>
              <article className="trust-card">
                <div className="trust-card__icon"><Award /></div>
                <h3>Expert craftsmanship</h3>
                <p>Every cut, joint, and finish is done with precision. Our crew treats your home like it is their own — because it is your biggest investment.</p>
              </article>
              <article className="trust-card">
                <div className="trust-card__icon"><Clock /></div>
                <h3>On-time completion</h3>
                <p>We set realistic schedules and stick to them. No ghosting, no endless delays — just reliable work delivered when promised.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="testimonial-note testimonial-note--compact" aria-label="Customer testimonial">
          <div className="container">
            <article className="testimonial-note__card">
              <div className="testimonial-note__intro">
                <SectionLabel>What our customers say</SectionLabel>
                <p className="testimonial-note__stars">
                  <span className="testimonial-note__star-icons" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-4 w-4" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
                    ))}
                  </span>
                  <span className="sr-only">5 out of 5 stars</span>
                </p>
              </div>
              <blockquote className="testimonial-note__quote">
                <p>&ldquo;He is honest and got the job done excellently.&rdquo;</p>
                <footer>
                  <cite>&mdash; Homeowner, Slingerlands, NY</cite>
                </footer>
              </blockquote>
            </article>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <SectionLabel>What we build</SectionLabel>
                <h2>One team for additions, kitchens and bathrooms.</h2>
              </div>
              <p>From home additions and kitchen remodels to full bathroom renovations, basement finishing and interior millwork, RDP Construction delivers expert planning, premium craftsmanship, and results that last.</p>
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
                    <a href="#quote" aria-label={`Get a quote for ${service.title}`}><ArrowDownRight /></a>
                  </article>
                );
              })}
            </div>
            <div className="service-cloud" aria-label="Additional services">
              {["Kitchen remodels","Bath renovations","Basement finishing","Interior finishes","Custom trim","Door installation","Window replacement","Whole-home renovations","Porch repairs","Deck building","Paver patios","Fencing"].map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
        </section>

        <section className="testimonial-note testimonial-note--compact" aria-label="Customer testimonial">
          <div className="container">
            <article className="testimonial-note__card">
              <div className="testimonial-note__intro">
                <SectionLabel>What our customers say</SectionLabel>
                <p className="testimonial-note__stars">
                  <span className="testimonial-note__star-icons" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-4 w-4" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
                    ))}
                  </span>
                  <span className="sr-only">5 out of 5 stars</span>
                </p>
              </div>
              <blockquote className="testimonial-note__quote">
                <p>
                  &ldquo;Raf responded to the referral request in hours and was at my house that day to
                  discuss the project. His crew was friendly and even did an extra job for us during the
                  original project. Project was a screened in porch with additional deck.&rdquo;
                </p>
                <footer>
                  <cite>&mdash; Adam Hamel, Halfmoon, NY</cite>
                </footer>
              </blockquote>
            </article>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="container">
            <div className="section-heading section-heading--work">
              <div>
                <SectionLabel>Real work. Real craftsmanship.</SectionLabel>
                <h2>See what quality construction looks like.</h2>
              </div>
              <p>Every project below is built by RDP Construction. This winter the focus is interiors — kitchens, baths, tile, and millwork — the work a Capital Region house needs whether it snows or not.</p>
            </div>
            <div className="project-stack">
              {projects.map((project, index) => (
                <article className={`project ${index % 2 ? "project--reverse" : ""}`} key={project.title}>
                  <div className="project__copy">
                    <span className="work-ticket">Project {String(index + 1).padStart(2, "0")}{project.eyebrow ? ` / ${project.eyebrow}` : ""}</span>
                    <h3>{project.title}</h3>
                    <p>{project.text}</p>
                    <div className="project__note"><Check /> Expert planning &amp; premium craftsmanship</div>
                  </div>
                  <ProjectShowcase image={project.image} alt={project.alt} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonial-note testimonial-note--compact" aria-label="Customer testimonial">
          <div className="container">
            <article className="testimonial-note__card">
              <div className="testimonial-note__intro">
                <SectionLabel>What our customers say</SectionLabel>
                <p className="testimonial-note__stars">
                  <span className="testimonial-note__star-icons" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-4 w-4" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
                    ))}
                  </span>
                  <span className="sr-only">5 out of 5 stars</span>
                </p>
              </div>
              <blockquote className="testimonial-note__quote">
                <p>
                  &ldquo;It was a pleasure to work with a professional who was willing to listen to my
                  concerns during the process and addressed these concerns without hesitation. I will
                  recommend this pro to family, friends and neighbors if they are looking for a pro to
                  tackle a project.&rdquo;
                </p>
                <footer>
                  <cite>&mdash; Homeowner, Newtonville, NY</cite>
                </footer>
              </blockquote>
            </article>
          </div>
        </section>

        <section className="process section" id="process">
          <div className="container process__grid">
            <div className="process__intro">
              <SectionLabel>Simple from first call to final walkthrough</SectionLabel>
              <h2>Less stress.<br />No surprises.</h2>
              <p>Tell us your vision. We&apos;ll handle the planning, materials, construction, and cleanup so you can enjoy the finished space.</p>
              <a href={PHONE_LINK} className="button button--yellow"><Phone /> Call {PHONE_DISPLAY}</a>
            </div>
            <ol className="process__steps">
              {[
                ["01","Consultation & planning","Share your ideas and budget. We’ll visit the site, take measurements, and put together a clear plan and estimate."],
                ["02","Design & material selection","Choose materials, finishes, and layouts with our guidance. We source quality products that fit your timeline."],
                ["03","Build & install","Our crew handles demolition, construction, and installation with care for your property and attention to every detail."],
                ["04","Final walkthrough & cleanup","We review the finished work together, address any final touches, and leave your space spotless and ready to enjoy."],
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
              <div className="quality-image" aria-hidden="true">
                <img src={assets.qualityImage} alt="Bathroom remodel with a wood vanity, marble countertop, and beadboard wainscoting by RDP Construction" onError={onImgError} decoding="async" />
              </div>
              <div className="quality-badge quality-badge--left"><strong>27+</strong><span>years exp</span></div>
              <div className="quality-badge quality-badge--right"><strong>100%</strong><span>satisfaction</span></div>
            </div>
            <div className="containers__copy">
              <SectionLabel>Built to last</SectionLabel>
              <h2>Quality you can see. Craftsmanship you can trust.</h2>
              <p>RDP Construction brings decades of combined experience to every kitchen, bath, and interior renovation. We use premium materials, proven techniques, and a meticulous eye for detail.</p>
              <div className="containers__features">
                <span><Check /> Fully licensed &amp; insured</span>
                <span><Check /> Premium materials only</span>
                <span><Check /> Expert craftsmanship</span>
                <span><Check /> Satisfaction guaranteed</span>
              </div>
              <a href="#quote" className="button button--dark">Contact us <ArrowRight /></a>
            </div>
          </div>
        </section>

        <section className="field-notes section">
          <div className="container field-notes__grid">
            <div className="field-notes__copy">
              <SectionLabel>From the community</SectionLabel>
              <h2>Local work. Trusted across the Capital Region.</h2>
              <p>Follow RDP Construction for project updates, finished builds, and behind-the-scenes work across Albany, Saratoga, and surrounding counties.</p>
              <div className="social-actions">
                <a href={socialLinks.instagram} target="_blank" rel="noreferrer"><Instagram /> Instagram</a>
              </div>
            </div>
            <div className="field-notes__gallery">
              <figure className="field-notes__flyer">
                <img src={assets.fieldNote1} alt="RDP Construction Company logo and branding" onError={onImgError} decoding="async" />
                <figcaption>Brand identity</figcaption>
              </figure>
              <figure className="field-notes__social">
                <img src={assets.fieldNote2} alt="RDP Construction social profile and project gallery" onError={onImgError} decoding="async" />
                <figcaption>Community profile</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="testimonial-note testimonial-note--compact" aria-label="Customer testimonial">
          <div className="container">
            <article className="testimonial-note__card">
              <div className="testimonial-note__intro">
                <SectionLabel>What our customers say</SectionLabel>
                <p className="testimonial-note__stars">
                  <span className="testimonial-note__star-icons" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-4 w-4" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
                    ))}
                  </span>
                  <span className="sr-only">5 out of 5 stars</span>
                </p>
              </div>
              <blockquote className="testimonial-note__quote">
                <p>
                  &ldquo;The company was great to do business with. Very professional, good communication and
                  the quality of work was excellent. I would highly recommend this company.&rdquo;
                </p>
                <footer>
                  <cite>&mdash; Joe Iannotti, Latham, NY</cite>
                  <span className="testimonial-note__source">Reviews from Home Depot Pro Referral customers.</span>
                </footer>
              </blockquote>
            </article>
          </div>
        </section>

        <HomeReviewsProof />

        <section className="service-area section" id="service-area">
          <div className="container service-area__grid">
            <div className="service-area__copy">
              <SectionLabel>Service area</SectionLabel>
              <h2>Capital Region.<br />One trusted call.</h2>
              <p>Our crew works across Albany, Rensselaer, Saratoga and Schenectady counties. Planning a kitchen in Clifton Park, a bath in Niskayuna or a store renovation in Albany? Send your town, a few project photos and what you want to change. We’ll use those details to plan the site visit.</p>
              <a href={PHONE_LINK} className="text-link text-link--dark">Check your location <ArrowRight /></a>
            </div>
            <div className="service-area__map" aria-label="Google Map showing Capital Region NY service area">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d188778.593026613!2d-73.9562!3d42.6526!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89de0a3d8e2f8f7f%3A0x3d6f2b6a6b8c0c5f!2sAlbany%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="RDP Construction Service Area - Capital Region NY"
              />
            </div>
          </div>
        </section>

        <HomeServiceSections />

        <HomeCostGuides />

        <HomeKitchenCostSection />

        <HomeFaq />

        <HomeAreasServed />

        <section className="same-day section" id="same-day">
          <div className="container same-day__grid">
            <div className="same-day__copy">
              <SectionLabel>Priority response</SectionLabel>
              <h2>Need a quote today?</h2>
              <p>Skip the line and get a same-day quote response from our team. Complete payment first to unlock priority scheduling.</p>
              <a href={PHONE_LINK} className="same-day__phone"><Phone /><span><small>Still have questions?</small>{PHONE_DISPLAY}</span></a>
              <div className="same-day__trust">
                <span><Clock3 /> Same-day response guaranteed</span>
                <span><ShieldCheck /> Fully licensed &amp; insured</span>
                <span><BadgeCheck /> Priority scheduling</span>
              </div>
              <a href={FINANCING_URL} target="_blank" rel="noopener noreferrer" className="same-day__financing"><Landmark className="h-5 w-5" /> Flexible financing available <ArrowRight className="h-4 w-4" /></a>
            </div>
            {!sameDaySubmitted ? (
              <form className="same-day-form" onSubmit={submitSameDay} data-readdy-form>
                {sameDayStep === 0 && (
                  <>
                    <div className="same-day-form__row">
                      <label>
                        <span>Your name</span>
                        <input name="name" required placeholder="First name" autoComplete="name" defaultValue={sameDayData?.name || ""} />
                      </label>
                      <label>
                        <span>Town / ZIP</span>
                        <input name="town" required placeholder="e.g. Albany" autoComplete="postal-code" defaultValue={sameDayData?.town || ""} />
                      </label>
                    </div>
                    <div className="same-day-form__row">
                      <label>
                        <span>Email</span>
                        <input name="email" type="email" required placeholder="you@example.com" autoComplete="email" defaultValue={sameDayData?.email || ""} />
                      </label>
                      <label>
                        <span>Phone</span>
                        <input name="phone" type="tel" required placeholder="(518) 555-0123" autoComplete="tel" defaultValue={sameDayData?.phone || ""} />
                      </label>
                    </div>
                    <fieldset>
                      <legend>What do you need?</legend>
                      <div className="choice-grid">
                        {["Kitchen & bath renovation","Doors & windows","Deck or patio","Fencing or railing","Other"].map((choice) => (
                          <button type="button" key={choice} className={selectedSameDayService === choice ? "is-selected" : ""} onClick={() => setSelectedSameDayService(choice)}>
                            <span>{selectedSameDayService === choice && <Check />}</span>{choice}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <div className="same-day-form__row">
                      <label>
                        <span>Timing</span>
                        <input name="timing" readOnly value="Today" className="same-day-form__readonly" />
                      </label>
                      <label>
                        <span>Job details</span>
                        <input name="details" required placeholder="Describe your project" defaultValue={sameDayData?.details || ""} />
                      </label>
                    </div>
                    <div className="same-day-form__honeypot" aria-hidden="true">
                      <label>
                        <span>Company</span>
                        <input name="company_alt" type="text" tabIndex={-1} autoComplete="off" readOnly aria-hidden="true" />
                      </label>
                    </div>
                    <div className="form-upload">
                      <label>
                        <span>Job photos (optional)</span>
                        <div className="form-upload__drop">
                          <input type="file" name="images" accept="image/*" multiple onChange={handleSameDayImages} />
                          <ImagePlus className="h-8 w-8" />
                          <span>Tap to add photos</span>
                          <small>Helps us give a more accurate quote</small>
                        </div>
                      </label>
                      {sameDayImages.length > 0 && (
                        <div className="form-upload__files">
                          {sameDayImages.map((file, i) => (
                            <div key={i} className="form-upload__file">
                              <span>{file.name}</span>
                              <button type="button" onClick={() => removeSameDayImage(i)} aria-label={`Remove ${file.name}`}><X className="h-4 w-4" /></button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <button className="button button--yellow same-day-form__submit" type="submit">
                      Continue to payment <ArrowRight />
                    </button>
                    <p className="same-day-form__note">You will be directed to Square to complete payment before your request is submitted.</p>
                  </>
                )}
                {sameDayStep === 1 && sameDayData && (
                  <>
                    <div className="same-day-form__step-badge">Step 2 of 2</div>
                    <div className="same-day-form__summary">
                      <div><strong>Name:</strong> {sameDayData.name}</div>
                      <div><strong>Town:</strong> {sameDayData.town}</div>
                      <div><strong>Email:</strong> {sameDayData.email}</div>
                      <div><strong>Phone:</strong> {sameDayData.phone}</div>
                      <div><strong>Service:</strong> {sameDayData.service}</div>
                      <div><strong>Timing:</strong> Today</div>
                      <div className="same-day-form__summary-details"><strong>Details:</strong> {sameDayData.details}</div>
                    {sameDayImages.length > 0 && (
                      <div className="same-day-form__summary-images"><strong>Photos attached:</strong> {sameDayImages.length} photo{sameDayImages.length > 1 ? "s" : ""}</div>
                    )}
                    </div>
                    <div className="same-day-form__payment-check">
                      <div className="same-day-form__check-row"><Check /><span>Payment window opened</span></div>
                      <p>A Square payment window was opened in a new tab. Once you have completed your payment, submit your request below.</p>
                    </div>
                    {sameDayFormError && (
                      <div className="same-day-form__error">
                        <span>{sameDayFormError}</span>
                      </div>
                    )}
                    <button className="button button--yellow same-day-form__submit" type="submit" disabled={sameDaySubmitting}>
                      {sameDaySubmitting ? "Submitting..." : "Submit your same-day request"} {!sameDaySubmitting && <ArrowRight />}
                    </button>
                    <div className="same-day-form__secondary-actions">
                      <a href="https://square.link/u/lyzjaOaZ" target="_blank" rel="noreferrer" className="same-day-form__reopen">
                        Re-open payment page <ArrowRight className="h-4 w-4" />
                      </a>
                      <button type="button" className="same-day-form__back" onClick={() => setSameDayStep(0)}>
                        Edit details
                      </button>
                    </div>
                  </>
                )}
              </form>
            ) : (
              <div className="same-day-form same-day-form--success">
                <div className="same-day-form__success-icon"><Check /></div>
                <h3>Request received!</h3>
                <p>Thanks{ sameDayName ? `, ${sameDayName.split(" ")[0]}` : "" } &mdash; we&apos;ve got your same-day request and payment confirmation. We&apos;ll be in touch shortly, usually within a few hours.</p>
                <button className="button button--dark" type="button" onClick={() => { setSameDaySubmitted(false); setSameDayStep(0); setSameDayData(null); setSameDayFormError(""); setSameDayImages([]); }}>
                  Submit another request
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="quote section" id="quote">
          <div className="container quote__grid">
            <div className="quote__copy">
              <SectionLabel>Ready when you are</SectionLabel>
              <h2>What are we building?</h2>
              <p>Share the basics and we&apos;ll get back to you to discuss your project or Call directly for a consultation.</p>
              <a href={PHONE_LINK} className="quote__phone"><Phone /><span><small>Call or text</small>{PHONE_DISPLAY}</span></a>
              <div className="quote__trust"><ShieldCheck /> Fully licensed &amp; insured</div>
              <a href={FINANCING_URL} target="_blank" rel="noopener noreferrer" className="quote__financing"><Landmark className="h-5 w-5" /> Flexible financing available <ArrowRight className="h-4 w-4" /></a>
            </div>
            <form className="quote-form" onSubmit={submitQuote} data-readdy-form>
              <div className="quote-form__row">
                <label>
                  <span>Your name</span>
                  <input name="name" required placeholder="First name" autoComplete="name" />
                </label>
                <label>
                  <span>Town / ZIP</span>
                  <input name="town" required placeholder="e.g. Albany" autoComplete="postal-code" />
                </label>
              </div>
              <div className="quote-form__row">
                <label>
                  <span>Email</span>
                  <input name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
                </label>
                <label>
                  <span>Phone</span>
                  <input name="phone" type="tel" required placeholder="(518) 555-0123" autoComplete="tel" />
                </label>
              </div>
              <fieldset>
                <legend>What can we help with?</legend>
                <div className="choice-grid">
                  {["Kitchen & bath renovation","Doors & windows","Deck or patio","Fencing or railing","Other"].map((choice) => (
                    <button type="button" key={choice} className={selectedService === choice ? "is-selected" : ""} onClick={() => setSelectedService(choice)}>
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
                  <input name="details" required placeholder="Describe your project" />
                </label>
              </div>
              <div className="quote-form__honeypot" aria-hidden="true">
                <label>
                  <span>Company</span>
                  <input name="company_alt" type="text" tabIndex={-1} autoComplete="off" readOnly aria-hidden="true" />
                </label>
              </div>
              <div className="form-upload">
                <label>
                  <span>Job photos (optional)</span>
                  <div className="form-upload__drop">
                    <input type="file" name="images" accept="image/*" multiple onChange={handleQuoteImages} />
                    <ImagePlus className="h-8 w-8" />
                    <span>Tap to add photos</span>
                    <small>Helps us give a more accurate quote</small>
                  </div>
                </label>
                {quoteImages.length > 0 && (
                  <div className="form-upload__files">
                    {quoteImages.map((file, i) => (
                      <div key={i} className="form-upload__file">
                        <span>{file.name}</span>
                        <button type="button" onClick={() => removeQuoteImage(i)} aria-label={`Remove ${file.name}`}><X className="h-4 w-4" /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button className="button button--yellow quote-form__submit" type="submit">
                Contact us <ArrowRight />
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
                    <p>Thanks{ submittedData.name ? `, ${submittedData.name.split(" ")[0]}` : "" } &mdash; we&apos;ve received your request. RDP Construction will review the details and get back to you shortly, usually within a few hours.</p>
                    <button className="button button--yellow" type="button" onClick={() => { setSubmittedData(null); setSubmitted(false); setQuoteImages([]); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                      Request another quote
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="ready-form__head">
                      <SectionLabel>Your quote is ready</SectionLabel>
                      <h2>Review before you submit</h2>
                      <p>Double-check everything below, then hit submit to send it straight to RDP&apos;s team.</p>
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
                      {quoteImages.length > 0 && (
                        <div>
                          <dt>Photos attached</dt>
                          <dd>{quoteImages.length} photo{quoteImages.length > 1 ? "s" : ""}</dd>
                        </div>
                      )}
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
            <img src={assets.logo} alt="RDP Construction Company" onError={onImgError} decoding="async" />
            <p>Expert kitchen and bath remodels, basement finishing, interior renovations, doors, windows, and trim across New York&apos;s Capital Region.</p>
            <div style={{ marginTop: "16px" }}>
              <a href="https://www.contractorsranked.com/contractors/rotterdam-ny" target="_blank" rel="noopener"><img src="https://www.contractorsranked.com/badges/contractors-ranked-listed.svg" alt="Listed on ContractorsRanked" width={240} height={80} loading="lazy" style={{ border: 0, maxWidth: "100%", height: "auto" }} /></a>
            </div>
          </div>
          <div>
            <h3>Services</h3>
            <a href="/kitchen-remodeling-rotterdam-ny">Kitchen remodeling Rotterdam</a>
            <a href="/bathroom-remodeling-schenectady-ny">Bathroom remodeling Schenectady</a>
            <a href="/residential-renovations-capital-region-ny">Residential renovations</a>
            <a href="/commercial-renovations-albany-ny">Commercial renovations Albany</a>
            <a href="/bathroom-remodeling-schenectady-ny">Bathroom remodeling Albany</a>
            <a href="/deck-building-albany-ny">Deck building Albany</a>
            <a href="/services">All services</a>
          </div>
          <div>
            <h3>Coverage</h3>
            <span>Albany County</span>
            <span>Rensselaer County</span>
            <span>Saratoga County</span>
            <span>Schenectady County</span>
          </div>
          <div>
            <h3>Get started</h3>
            <a href={PHONE_LINK} className="footer-phone">{PHONE_DISPLAY}</a>
            <a href="#same-day">Same-day quote <ArrowRight /></a>
            <a href="https://rdpconstructioncompany.simplywise.com" target="_blank" rel="noopener">Get a Fast Estimate <ArrowRight /></a>
            <a href="/blog">Blog <ArrowRight /></a>
            <a href="#quote">Contact us <ArrowRight /></a>
            <a href="https://app.nocoos.com/signin?redirect=/project" target="_blank" rel="noopener noreferrer nofollow">Admin log in <ArrowRight /></a>
            <p className="footer-hours"><Clock3 /> Mon–Fri 7am–6pm &middot; Sat 8am–4pm</p>
          </div>
        </div>
        <div className="container site-footer__bottom">
          <p>&copy; {new Date().getFullYear()} RDP Construction Company</p>
          <p>Fully licensed &amp; insured &middot; Residential &amp; commercial</p>
          <div>
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
          </div>
        </div>
        <div className="container site-footer__credit">
          <a href="https://nocoos.com/" target="_blank" rel="noopener noreferrer nofollow">Built by <strong>NOCO OS</strong></a>
        </div>
      </footer>

      <div className="mobile-call">
        <a href={PHONE_LINK} className="mobile-call__btn"><Phone /> <span><small>Talk to a PRO</small>Call now</span></a>
        <a href="https://rdpconstructioncompany.simplywise.com" target="_blank" rel="noopener" className="mobile-call__btn mobile-call__btn--alt"><span>Get a fast estimate</span><ArrowDownRight /></a>
      </div>
    </div>
  );
}