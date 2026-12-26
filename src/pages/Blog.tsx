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

const posts = [
  {
    slug: "/blog/living-through-a-kitchen-remodel-capital-region",
    title: "Living Through a Kitchen Remodel in the Capital Region",
    excerpt:
      "What a kitchen remodel is really like to live through — where the temporary kitchen goes, how dust and the path through the house are handled, and how to plan around the stretch with cabinets in but no countertop.",
    category: "Kitchen & Bath",
    date: "December 25, 2026",
    readTime: "8 min read",
    datePublished: "2026-12-25",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp",
  },
  {
    slug: "/blog/bump-out-vs-addition-capital-region",
    title: "Bump-Out vs. Addition: Which One Adds the Space You Need?",
    excerpt:
      "A bump-out extends an existing room a few feet; an addition adds a new room with its own foundation and roofline tie-in. How Capital Region homeowners choose between them, and when a bump-out is the wrong answer.",
    category: "Additions & Remodels",
    date: "December 17, 2026",
    readTime: "8 min read",
    datePublished: "2026-12-17",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/27051f3b-b50d-4437-9bfe-a758d3421c14_compressed_a0d1e73e-0fff-4448-8014-2124134cb466_compressed_image000009-2-opt.webp",
  },
  {
    slug: "/blog/winter-remodeling-capital-region",
    title: "Winter Remodeling in the Capital Region: Why It's Interior Season",
    excerpt:
      "Winter is a practical season for kitchens, baths, basements and millwork in the Capital Region. What to plan now, how the kitchen and bath sequences run, and which projects wait for the season that suits them.",
    category: "Home Improvement",
    date: "December 10, 2026",
    readTime: "7 min read",
    datePublished: "2026-12-10",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp",
  },
  {
    slug: "/blog/removing-wall-open-kitchen-capital-region",
    title: "Can You Remove a Wall to Open Up Your Kitchen? What to Know First",
    excerpt:
      "Often yes — but only after an engineer confirms whether the wall carries load and a look inside it shows what runs through the cavity. What to check, how the work is sequenced, and when to leave the wall alone.",
    category: "Kitchen & Bath",
    date: "December 3, 2026",
    readTime: "8 min read",
    datePublished: "2026-12-03",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp",
  },
  {
    slug: "/blog/tub-to-shower-conversion-albany-ny",
    title: "Tub-to-Shower Conversion in Albany, NY: What to Expect",
    excerpt:
      "What changes behind the wall in a tub-to-shower conversion, when the plumbing can stay, and how curbless entries, niches and glass get decided.",
    category: "Kitchen & Bath",
    date: "November 26, 2026",
    readTime: "9 min read",
    datePublished: "2026-11-26",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/a16cd9fb-a49b-457e-aa8a-c5b3ced24053_compressed_3c3d0c54-c976-4abc-a656-33487ae9b393_compressed_image000003-3-opt.webp",
  },
  {
    slug: "/blog/deck-vs-patio-capital-region",
    title: "Deck or Patio? Choosing the Right Outdoor Living Space in the Capital Region",
    excerpt:
      "Decks and patios solve different problems on Capital Region lots. Compare elevation, grade, drainage, winter wear and maintenance before you build.",
    category: "Decks & Patios",
    date: "November 18, 2026",
    readTime: "7 min read",
    datePublished: "2026-11-18",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/544246c4-3df0-45ff-87ff-6eb5114bbf4d_compressed_IMG_9841.webp",
  },
  {
    slug: "/blog/how-to-choose-a-contractor-capital-region",
    title: "How to Choose a Contractor in the Capital Region",
    excerpt:
      "Licensing, insurance, written scopes, schedules and red flags — what to ask before hiring a contractor in New York's Capital Region.",
    category: "Home Improvement",
    date: "November 11, 2026",
    readTime: "8 min read",
    datePublished: "2026-11-11",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp",
  },
  {
    slug: "/blog/composite-vs-wood-decking-capital-region",
    title: "Composite vs. Wood Decking in the Capital Region",
    excerpt:
      "Compare composite and wood decking for Capital Region homes — winter performance, maintenance, and what to know before you build.",
    category: "Decks & Patios",
    date: "November 4, 2026",
    readTime: "7 min read",
    datePublished: "2026-11-04",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/4ef17d30-3a19-4c21-b666-a0d9f128fcd5_compressed_IMG_9840.webp",
  },

  {
    slug: "/blog/basement-finishing-capital-region",
    title: "Basement Finishing in the Capital Region: Is It Worth It?",
    excerpt:
      "Wondering if finishing your basement is worth it in the Capital Region? RDP Construction explains what the work involves and how to decide.",
    category: "Interior",
    date: "October 28, 2026",
    readTime: "7 min read",
    datePublished: "2026-10-28",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/f36929a3-10e5-4c0f-bcd7-d3e0149f12dd_compressed_07d466b4-2971-4153-b1e6-2e8b3093e8a8_compressed_image000003-2-opt.webp",
  },
  {
    slug: "/blog/signs-you-need-new-siding-capital-region",
    title: "Signs It's Time to Replace Siding in the Capital Region",
    excerpt:
      "Drafts, warping, fading and peeling paint — the warning signs your Capital Region home needs new siding, and what to do about it.",
    category: "Exterior",
    date: "October 20, 2026",
    readTime: "6 min read",
    datePublished: "2026-10-20",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/27051f3b-b50d-4437-9bfe-a758d3421c14_compressed_a0d1e73e-0fff-4448-8014-2124134cb466_compressed_image000009-2-opt.webp",
  },
  {
    slug: "/blog/patio-installation-cost",
    title: "How Much Does a Patio Cost in the Capital Region?",
    excerpt:
      "How much does a patio cost in the Capital Region? See paver, concrete and stone pricing plus what shapes your quote.",
    category: "Decks & Patios",
    date: "October 13, 2026",
    readTime: "7 min read",
    datePublished: "2026-10-13",
    image:
      "https://readdy.ai/api/search-image?query=Beautifully%20finished%20backyard%20paver%20patio%20with%20a%20natural%20stone%20retaining%20wall%20a%20built-in%20fire%20pit%20and%20comfortable%20outdoor%20seating%20chairs%20surrounded%20by%20lush%20green%20landscaping%20in%20a%20Capital%20Region%20New%20York%20backyard%20warm%20late%20afternoon%20light%20editorial%20architectural%20photography%20clean%20composition%20high%20detail&width=1600&height=1000&seq=patio-installation-cost-1&orientation=landscape",
  },
  {
    slug: "/blog/home-addition-cost-capital-region",
    title: "How Much Does a Home Addition Cost in the Capital Region?",
    excerpt:
      "See 2026 home addition costs in the Capital Region — per square foot and by room type, plus what drives the price and how to budget.",
    category: "Additions & Remodels",
    date: "October 6, 2026",
    readTime: "8 min read",
    datePublished: "2026-10-06",
    image:
      "https://readdy.ai/api/search-image?query=New%20single%20story%20home%20addition%20under%20construction%20attached%20to%20an%20existing%20Capital%20Region%20house%20with%20matching%20siding%20and%20roofline%20open%20framing%20visible%20warm%20afternoon%20light%20clean%20organized%20job%20site%20editorial%20architectural%20photography%20crisp%20composition%20high%20detail&width=1600&height=1000&seq=home-addition-capital-region-1&orientation=landscape",
  },
  {
    slug: "/blog/kitchen-remodel-cost-capital-region-ny",
    title: "How Much Does a Kitchen Remodel Cost in the Capital Region?",
    excerpt:
      "What does a kitchen remodel cost in the Capital Region? Real 2026 price ranges, what drives the cost, and how to budget a kitchen renovation in Albany and Saratoga.",
    category: "Kitchen & Bath",
    date: "September 28, 2026",
    readTime: "8 min read",
    datePublished: "2026-09-28",
    image:
      "https://readdy.ai/api/search-image?query=Bright%20modern%20kitchen%20renovation%20with%20custom%20white%20shaker%20cabinetry%20quartz%20waterfall%20island%20countertop%20and%20stainless%20steel%20appliances%20large%20window%20with%20natural%20light%20warm%20neutral%20tones%20editorial%20architectural%20photography%20crisp%20composition%20high%20detail&width=1600&height=1000&seq=kitchen-remodel-capital-region-1&orientation=landscape",
  },
  {
    slug: "/blog/bathroom-remodel-cost-albany-ny",
    title: "How Much Does a Bathroom Remodel Cost in the Capital Region?",
    excerpt:
      "Planning a bathroom remodel in the Capital Region? Get realistic 2026 costs, what drives the price, and where to save vs. splurge on your bath renovation.",
    category: "Kitchen & Bath",
    date: "September 21, 2026",
    readTime: "7 min read",
    datePublished: "2026-09-21",
    image:
      "https://readdy.ai/api/search-image?query=Modern%20renovated%20bathroom%20with%20white%20freestanding%20soaking%20tub%20marble-look%20porcelain%20tile%20walls%20brushed%20gold%20fixtures%20and%20frameless%20glass%20walk-in%20shower%20warm%20natural%20light%20editorial%20interior%20photography%20clean%20bright%20neutral%20tones%20high%20detail&width=1600&height=1000&seq=bath-remodel-capital-region-1&orientation=landscape",
  },
  {
    slug: "/blog/signs-you-need-new-windows-doors-capital-region",
    title: "Signs It's Time to Replace Your Windows and Doors in the Capital Region",
    excerpt:
      "Drafts, condensation, sticking sashes, and rising energy bills — the warning signs it is time to replace your windows and doors before an Upstate NY winter.",
    category: "Doors & Windows",
    date: "September 14, 2026",
    readTime: "7 min read",
    datePublished: "2026-09-14",
    image:
      "https://readdy.ai/api/search-image?query=Cozy%20upstate%20New%20York%20home%20interior%20with%20a%20drafty%20older%20double%20hung%20window%20showing%20light%20condensation%20and%20frost%20along%20the%20lower%20glass%20edge%20on%20a%20cold%20winter%20morning%20warm%20interior%20lamp%20light%20contrasting%20with%20the%20icy%20window%20exterior%20editorial%20architectural%20photography%20crisp%20detail%20moody%20yet%20inviting&width=1600&height=1000&seq=windows-doors-signs-1&orientation=landscape",
  },
  {
    slug: "/blog/custom-deck-cost-capital-region",
    title: "How Much Does a Custom Deck Cost in the Capital Region? A 2026 Guide",
    excerpt:
      "What does a custom deck cost in the Capital Region? See 2026 per-square-foot pricing by material and what affects your quote.",
    category: "Decks & Patios",
    date: "September 7, 2026",
    readTime: "7 min read",
    datePublished: "2026-09-07",
    image:
      "https://readdy.ai/api/search-image?query=Custom%20elevated%20cedar%20deck%20with%20modern%20black%20aluminum%20railing%20built-in%20bench%20seating%20and%20wide%20stairs%20overlooking%20a%20wooded%20Capital%20Region%20backyard%20on%20a%20warm%20summer%20evening%20warm%20natural%20light%20clean%20architectural%20photography%20crisp%20composition%20high%20detail&width=1600&height=1000&seq=custom-deck-capital-region-1&orientation=landscape",
  },
  {
    slug: "/blog/commercial-construction-cost-saving-tips",
    title: "Commercial Construction Cost Saving Tips That Actually Work",
    excerpt:
      "Proven commercial construction cost saving tips from RDP Construction Company. Learn how to cut waste, manage materials, and stay on budget without sacrificing quality.",
    category: "Commercial",
    date: "August 31, 2026",
    readTime: "7 min read",
    datePublished: "2026-08-31",
    image:
      "https://readdy.ai/api/search-image?query=Modern%20commercial%20construction%20site%20with%20steel%20framing%20and%20concrete%20foundation%20mid%20build%20clean%20organized%20job%20site%20with%20stacked%20lumber%20and%20materials%20neatly%20arranged%20warm%20afternoon%20light%20professional%20architectural%20photography%20crisp%20composition%20high%20detail&width=1600&height=1000&seq=commercial-construction-cost-1&orientation=landscape",
  },
  {
    slug: "/blog/fall-home-renovations-capital-region-ny",
    title: "How to Prepare Your Home for Fall Renovations in the Capital Region",
    excerpt:
      "Get your Albany-area home ready for fall with our contractor guide to kitchen remodels, deck sealing, window upgrades, and outdoor living projects before winter.",
    category: "Home Improvement",
    date: "August 31, 2026",
    readTime: "7 min read",
    datePublished: "2026-08-31",
    image:
      "https://readdy.ai/api/search-image?query=Cozy%20upstate%20New%20York%20home%20exterior%20in%20early%20autumn%20with%20warm%20golden%20orange%20and%20red%20maple%20leaves%20scattered%20on%20a%20wooden%20deck%20and%20stone%20patio%20warm%20afternoon%20light%20soft%20shadows%20editorial%20architectural%20photography%20crisp%20fall%20colors%20clean%20composition%20high%20detail&width=1600&height=1000&seq=fall-renovations-capital-region-1&orientation=landscape",
  },
  {
    slug: "/blog/deck-building-cost-albany-ny",
    title: "Deck Building Cost in Albany, NY: What to Expect in 2026",
    excerpt:
      "How much does a new deck cost in Albany? RDP Construction breaks down 2026 deck pricing by size, material, and design across the Capital Region.",
    category: "Decks & Patios",
    date: "August 21, 2026",
    readTime: "7 min read",
    datePublished: "2026-08-21",
    image:
      "https://readdy.ai/api/search-image?query=Newly%20built%20wooden%20deck%20with%20modern%20composite%20railing%20and%20wide%20steps%20overlooking%20a%20lush%20green%20backyard%20on%20a%20sunny%20afternoon%20fresh%20pressure%20treated%20boards%20warm%20natural%20wood%20tone%20clean%20architectural%20photography%20bright%20natural%20light%20high%20detail&width=1600&height=1000&seq=deck-building-albany-1&orientation=landscape",
  },
  {
    slug: "/blog/kitchen-remodel-cost-albany-ny",
    title: "Kitchen Remodel Cost in Albany, NY: A 2026 Homeowner's Guide",
    excerpt:
      "Planning a kitchen remodel in Albany? We break down 2026 costs for cabinets, countertops, labor, and what affects your total budget in the Capital Region.",
    category: "Kitchen & Bath",
    date: "August 14, 2026",
    readTime: "8 min read",
    datePublished: "2026-08-14",
    image:
      "https://readdy.ai/api/search-image?query=Modern%20renovated%20kitchen%20with%20white%20shaker%20cabinets%20quartz%20countertops%20and%20a%20warm%20wood%20center%20island%20stainless%20steel%20appliances%20bright%20natural%20light%20from%20a%20large%20window%20editorial%20real%20estate%20photography%20clean%20warm%20neutral%20tones%20high%20detail&width=1600&height=1000&seq=kitchen-remodel-albany-1&orientation=landscape",
  },
  {
    slug: "/blog/deck-cost-albany-ny",
    title: "How Much Does It Cost to Build a Deck in Albany, NY?",
    excerpt:
      "Planning a deck in the Capital Region? We break down 2026 wood and composite deck costs, what affects pricing, and what's included in a professional build.",
    category: "Decks & Patios",
    date: "August 13, 2026",
    readTime: "7 min read",
    datePublished: "2026-08-13",
    image:
      "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/d48eb0ec-0b17-462d-94d6-229e9d23e359_compressed_1000029559.webp",
  },
];

const TITLE = "Blog | RDP Construction Company";
const DESCRIPTION =
  "Construction insights, pricing guides, and home improvement tips from RDP Construction Company — serving the Capital Region of New York.";

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function Blog() {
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
          "@type": "Blog",
          "name": "RDP Construction Company Blog",
          "description": DESCRIPTION,
          "url": absoluteUrl("/blog"),
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "blogPost": posts.map((post) => ({
            "@type": "BlogPosting",
            "headline": post.title,
            "url": absoluteUrl(post.slug),
            "datePublished": post.datePublished,
            "author": { "@type": "Organization", "name": "RDP Construction Company" }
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
              <a
                key={href}
                href={href}
                className={label === "Blog" ? "desktop-nav__active" : ""}
              >
                {label}
              </a>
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
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={label === "Blog" ? "mobile-nav__active" : ""}
              >
                {label} <ArrowRight className="h-5 w-5" />
              </a>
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
              <span>Blog</span>
            </nav>
            <h1 className="blog-hero__title">Construction Insights</h1>
            <p className="blog-hero__lede">
              Pricing guides, project ideas, and honest advice for homeowners across the Capital
              Region — from deck costs to full-home renovations, written by the team that builds them.
            </p>
            <div className="blog-meta">
              <span><Calendar className="h-4 w-4" /> Updated December 25, 2026</span>
              <span><Clock3 className="h-4 w-4" /> {posts.length} article{posts.length !== 1 ? "s" : ""}</span>
            </div>
          </div>
        </section>

        <section className="blog-index section">
          <div className="container">
            <div className="blog-index__heading">
              <div className="section-label">
                <span className="section-label__line" /> Latest articles
              </div>
              <h2>Fresh from the field.</h2>
            </div>

            <div className="blog-index__list">
              {posts.map((post) => (
                <article className="blog-featured-card" key={post.slug}>
                  <a
                    className="blog-featured-card__image"
                    href={post.slug}
                    aria-label={post.title}
                  >
                    <img src={post.image} alt={post.title} onError={onImgError} decoding="async" />
                  </a>
                  <div className="blog-featured-card__body">
                    <span className="blog-featured-card__tag">{post.category}</span>
                    <h3 className="blog-featured-card__title">
                      <a href={post.slug}>{post.title}</a>
                    </h3>
                    <p className="blog-featured-card__excerpt">{post.excerpt}</p>
                    <div className="blog-featured-card__meta">
                      <span><Calendar className="h-4 w-4" /> {post.date}</span>
                      <span><Clock3 className="h-4 w-4" /> {post.readTime}</span>
                    </div>
                    <a href={post.slug} className="blog-featured-card__cta">
                      Read article <ArrowRight className="h-5 w-5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="blog-index__soon">
              <p>More articles are on the way — check back soon for fresh project ideas and pricing guides.</p>
            </div>
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Have a project in mind?</h2>
            <p>Get a free, no-pressure estimate and expert guidance from our Capital Region team.</p>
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