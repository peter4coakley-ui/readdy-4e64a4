/**
 * Single source of truth for route-level SEO.
 *
 * Titles and descriptions mirror the copy each page already renders, so the
 * route-aware head manager always writes the same values the pages intend.
 * Every entry is public and indexable unless stated otherwise.
 */

/**
 * Canonical production origin.
 *
 * The canonical domain is rdpcc.org, so it is pinned here as a constant instead
 * of being derived from window.location.origin. Deriving it meant every canonical
 * silently followed whatever host served the page (e.g. rdpconstruction.com or a
 * preview URL), which splits search signals across domains. Because every
 * canonical tag, JSON-LD @id/url and cross-page absolute link is built from this
 * single value, the whole site now advertises one canonical host.
 */
export const SITE_ORIGIN = "https://rdpcc.org";

/** Existing absolute OG image already shipped with the project. */
export const DEFAULT_OG_IMAGE =
  "https://static.readdy.ai/image/633ccc535a6901131efc564705fde891/0f8306f67cd4dddafaee70d736a5c0e8.jpeg?ogv=1jympgp";

/** Real project photography already used on the site. */
const IMG_KITCHEN =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp";
const IMG_BATH_TILE =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/a16cd9fb-a49b-457e-aa8a-c5b3ced24053_compressed_3c3d0c54-c976-4abc-a656-33487ae9b393_compressed_image000003-3-opt.webp";
const IMG_ADDITION =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/27051f3b-b50d-4437-9bfe-a758d3421c14_compressed_a0d1e73e-0fff-4448-8014-2124134cb466_compressed_image000009-2-opt.webp";
const IMG_COMMERCIAL =
  "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/55bb5c5a-7ed0-4810-94a1-ccf15b4d36df_compressed_image000000.webp";

export type RouteSeo = {
  /** Route path exactly as registered in the router. */
  path: string;
  title: string;
  description: string;
  keywords: string;
  /** Absolute image URL traced to an existing project asset. */
  image: string;
  ogType: "website" | "article";
  /** Indexable pages are the only ones allowed in the sitemap. */
  indexable: boolean;
  sitemapInclude: boolean;
};

export const HOME_DESCRIPTION =
  "RDP Construction remodels kitchens and bathrooms and builds home additions in Rotterdam, Schenectady, Albany and the Capital Region. Request a free estimate.";

const site = (seo: Partial<RouteSeo> & Pick<RouteSeo, "path" | "title" | "description" | "keywords">): RouteSeo => ({
  image: DEFAULT_OG_IMAGE,
  ogType: "website",
  indexable: true,
  sitemapInclude: true,
  ...seo,
});

export const ROUTE_SEO: RouteSeo[] = [
  site({
    path: "/",
    title: "Kitchen & Bath Remodeling in Rotterdam, NY | RDP Construction",
    description: HOME_DESCRIPTION,
    keywords:
      "kitchen remodel Albany, bathroom remodeling Capital Region, home additions, interior renovation, construction company Albany",
    image: DEFAULT_OG_IMAGE,
  }),
  site({
    path: "/services",
    title: "Our Services | RDP Construction Company | Albany & Capital Region NY",
    description:
      "Explore RDP Construction Company's full range of services — residential construction, commercial construction, home renovations, remodeling, and construction project management across New York's Capital Region. Licensed and insured.",
    keywords:
      "construction services Albany NY, remodeling contractor Capital Region, home additions, kitchen and bath remodeling",
  }),
  site({
    path: "/gallery",
    title: "Project Gallery | RDP Construction Company",
    description:
      "Browse RDP Construction Company's project gallery — kitchens, bathrooms, decks, patios, exterior and interior renovations across New York's Capital Region. Licensed and insured.",
    keywords: "project gallery, kitchen and bath photos, deck projects, Capital Region contractor work",
  }),
  site({
    path: "/bathroom-remodeling-schenectady-ny",
    title: "Bathroom Remodeling in Schenectady, NY | RDP Construction",
    description:
      "Bathroom remodeling in Schenectady, NY. Full bath renovations, tub-to-shower conversions and focused updates by a licensed, insured Capital Region contractor. Free estimates — (518) 461-3771.",
    keywords:
      "bathroom remodeling Schenectady NY, full bath renovation, shower conversion, Schenectady contractor",
    image: IMG_BATH_TILE,
  }),
  site({
    path: "/kitchen-remodeling-rotterdam-ny",
    title: "Kitchen Remodeling in Rotterdam, NY | RDP Construction",
    description:
      "Kitchen remodeling in Rotterdam, NY by RDP Construction Company. Cabinetry, countertops, tile and lighting planned, built and finished by a licensed, insured Capital Region crew. Free estimates — (518) 461-3771.",
    keywords:
      "kitchen remodeling Rotterdam NY, kitchen renovation, cabinets and countertops, Schenectady County kitchen",
    image: IMG_KITCHEN,
  }),
  site({
    path: "/kitchen-remodeling-info",
    title: "Kitchen Remodeling in Albany & Rotterdam, NY | RDP Construction Company",
    description:
      "RDP Construction Company provides kitchen remodeling across Albany, Rensselaer, Saratoga and Schenectady counties in New York's Capital Region. Call (518) 461-3771.",
    keywords:
      "kitchen remodeling Albany NY, kitchen remodeling Rotterdam NY, Capital Region kitchen contractor, RDP Construction Company",
    image: IMG_KITCHEN,
  }),
  site({
    path: "/residential-renovations-capital-region-ny",
    title:
      "Home Additions in Rotterdam, NY | Residential Renovations | RDP Construction Company",
    description:
      "RDP Construction Company builds home additions in Rotterdam, NY and residential renovations across Albany, Rensselaer, Saratoga and Schenectady counties. Call (518) 461-3771 for a free estimate.",
    keywords:
      "residential renovations Capital Region, home additions, whole home remodel, basement finishing",
    image: IMG_ADDITION,
  }),
  site({
    path: "/home-additions-capital-region-ny",
    title: "Home Additions Capital Region NY | RDP Construction",
    description:
      "RDP Construction builds home additions, bump-outs and sunrooms across the Capital Region. Licensed and insured, free estimates. Call (518) 461-3771.",
    keywords:
      "home additions, room addition, home addition contractor, bump-out, sunroom addition, window-wall addition, Capital Region NY",
    image: IMG_ADDITION,
  }),
  site({
    path: "/commercial-renovations-albany-ny",
    title: "Commercial Renovations in Albany, NY | RDP Construction",
    description:
      "Commercial renovations in Albany, NY — tenant fit-outs, office and retail remodeling, and facility upgrades by a licensed, insured Capital Region contractor. Free estimates — (518) 461-3771.",
    keywords:
      "commercial renovations Albany NY, tenant fit-out, office remodeling, retail construction Albany",
    image: IMG_COMMERCIAL,
  }),
  site({
    path: "/deck-building-albany-ny",
    title: "Deck Building in Albany, NY | RDP Construction",
    description:
      "Custom composite and pressure-treated wood decks, railings, stairs and porch rebuilds built by RDP Construction across Albany, Rensselaer, Saratoga and Schenectady counties. Free estimates.",
    keywords: "deck building Albany NY, composite deck, deck railings, Capital Region deck builder",
  }),
  site({
    path: "/blog",
    title: "Blog | RDP Construction Company",
    description:
      "Construction insights, pricing guides, and home improvement tips from RDP Construction Company — serving the Capital Region of New York.",
    keywords: "construction blog, remodeling cost guide, home improvement tips Capital Region",
  }),
  site({
    path: "/blog/deck-cost-albany-ny",
    title: "Deck Cost Albany NY | 2026 Pricing Guide for Composite & Wood",
    description:
      "How much does a deck cost in Albany, NY? Compare composite and wood deck prices, size factors, and railing costs. Free estimates from RDP Construction.",
    keywords: "deck cost Albany NY, composite deck pricing, wood deck cost, deck builder",
    ogType: "article",
  }),
  site({
    path: "/blog/deck-building-cost-albany-ny",
    title: "Deck Building Cost in Albany, NY | 2026 Pricing Guide",
    description:
      "How much does a new deck cost in Albany? RDP Construction breaks down 2026 deck pricing by size, material, and design across the Capital Region.",
    keywords: "deck building cost, Albany deck pricing, deck materials cost, 2026 deck budget",
    ogType: "article",
  }),
  site({
    path: "/blog/kitchen-remodel-cost-albany-ny",
    title: "Kitchen Remodel Cost in Albany, NY: A 2026 Homeowner's Guide",
    description:
      "Planning a kitchen remodel in Albany? We break down 2026 costs for cabinets, countertops, labor, and what affects your total budget in the Capital Region.",
    keywords: "kitchen remodel cost Albany, kitchen renovation budget, cabinet cost, Capital Region kitchen",
    ogType: "article",
  }),
  site({
    path: "/blog/kitchen-remodel-cost-capital-region-ny",
    title: "Kitchen Remodel Cost in the Capital Region: 2026 Guide",
    description:
      "What does a kitchen remodel cost in the Capital Region? Real 2026 price ranges, what drives the cost, and how to budget a kitchen renovation in Albany and Saratoga.",
    keywords: "kitchen remodel cost Capital Region, kitchen renovation pricing, Albany kitchen budget",
    ogType: "article",
  }),
  site({
    path: "/blog/bathroom-remodel-cost-albany-ny",
    title: "How Much Does a Bathroom Remodel Cost in the Capital Region?",
    description:
      "Planning a bathroom remodel in the Capital Region? Get realistic 2026 costs, what drives the price, and where to save vs. splurge on your bath renovation.",
    keywords:
      "bathroom remodel cost Capital Region, bath renovation budget, Albany bathroom pricing",
    ogType: "article",
  }),
  site({
    path: "/blog/fall-home-renovations-capital-region-ny",
    title: "Fall Renovation Guide for Capital Region Homeowners | RDP",
    description:
      "Get your Albany-area home ready for fall with our contractor guide to kitchen remodels, deck sealing, window upgrades, and outdoor living projects before winter.",
    keywords:
      "fall home renovations, Capital Region renovation guide, pre-winter home projects",
    ogType: "article",
  }),
  site({
    path: "/blog/commercial-construction-cost-saving-tips",
    title: "Commercial Construction Cost Saving Tips | RDP Construction Company",
    description:
      "Proven commercial construction cost saving tips from RDP Construction Company. Learn how to cut waste, manage materials, and stay on budget without sacrificing quality.",
    keywords:
      "commercial construction cost savings, tenant fit-out budget, commercial renovation tips",
    ogType: "article",
  }),
  site({
    path: "/blog/custom-deck-cost-capital-region",
    title: "How Much Does a Custom Deck Cost in the Capital Region?",
    description:
      "What does a custom deck cost in the Capital Region? See 2026 per-square-foot pricing by material and what affects your quote.",
    keywords: "custom deck cost, Capital Region deck pricing, per square foot deck cost",
    ogType: "article",
  }),
  site({
    path: "/blog/signs-you-need-new-windows-doors-capital-region",
    title: "Signs You Need New Windows Before a Capital Region Winter",
    description:
      "Drafts, condensation, sticking sashes, and rising energy bills — the warning signs it is time to replace your windows and doors before an Upstate NY winter.",
    keywords:
      "replace windows Capital Region, window replacement signs, door replacement, energy efficiency",
    ogType: "article",
  }),
  site({
    path: "/blog/home-addition-cost-capital-region",
    title: "Home Addition Cost in the Capital Region: 2026 Guide",
    description:
      "See 2026 home addition costs in the Capital Region — per square foot and by room type, plus what drives the price and how to budget.",
    keywords: "home addition cost, Capital Region addition pricing, room addition budget",
    image: IMG_ADDITION,
    ogType: "article",
  }),
  site({
    path: "/blog/patio-installation-cost",
    title: "How Much Does a Patio Cost in the Capital Region?",
    description:
      "How much does a patio cost in the Capital Region? See paver, concrete and stone pricing plus what shapes your quote.",
    keywords: "patio cost Capital Region, paver patio pricing, concrete patio cost",
    ogType: "article",
  }),
  site({
    path: "/blog/signs-you-need-new-siding-capital-region",
    title: "Signs It's Time to Replace Siding in the Capital Region",
    description:
      "Drafts, warping, fading and peeling paint — the warning signs your Capital Region home needs new siding, and what to do about it.",
    keywords: "replace siding Capital Region, siding warning signs, siding contractor",
    ogType: "article",
  }),
  site({
    path: "/blog/basement-finishing-capital-region",
    title: "Basement Finishing in the Capital Region: Is It Worth It?",
    description:
      "Wondering if finishing your basement is worth it in the Capital Region? RDP Construction explains what the work involves and how to decide.",
    keywords: "basement finishing, finished basement cost, Capital Region basement remodel",
    ogType: "article",
  }),
  site({
    path: "/blog/composite-vs-wood-decking-capital-region",
    title: "Composite vs. Wood Decking in the Capital Region",
    description:
      "Compare composite and wood decking for Capital Region homes — winter performance, maintenance, and what to know before you build.",
    keywords: "composite vs wood decking, deck material comparison, Capital Region decking",
    ogType: "article",
  }),
  site({
    path: "/blog/how-to-choose-a-contractor-capital-region",
    title: "How to Choose a Contractor in the Capital Region",
    description:
      "What to ask before hiring a contractor in New York's Capital Region — licensing, insurance, written scopes, schedules and red flags, from RDP Construction.",
    keywords: "how to choose a contractor, licensed contractor Capital Region, hiring a remodeler",
    ogType: "article",
  }),
  site({
    path: "/blog/deck-vs-patio-capital-region",
    title: "Deck vs. Patio: Which Is Right for Your Capital Region Home?",
    description:
      "Decks and patios solve different problems on Capital Region lots. Compare elevation, grade, drainage, winter wear and maintenance before you build.",
    keywords: "deck vs patio, outdoor living Capital Region, patio or deck cost",
    ogType: "article",
  }),
  site({
    path: "/blog/removing-wall-open-kitchen-capital-region",
    title: "Removing a Wall to Open Your Kitchen | RDP Construction",
    description:
      "Thinking about removing a wall to open up your kitchen in the Capital Region? Learn what to check first, how the work is sequenced, and when not to do it.",
    keywords:
      "remove a wall to open kitchen, load-bearing wall Capital Region, open concept kitchen Albany, kitchen wall removal Schenectady",
    image: IMG_KITCHEN,
    ogType: "article",
  }),
  site({
    path: "/blog/winter-remodeling-capital-region",
    title: "Winter Remodeling in the Capital Region: Interior Season",
    description:
      "Winter is a practical season for kitchen, bath and basement remodeling in New York's Capital Region. Here is what to plan, and which projects wait for spring.",
    keywords:
      "winter remodeling Capital Region, winter kitchen remodel Albany, bathroom remodel Schenectady, basement finishing winter",
    image: IMG_KITCHEN,
    ogType: "article",
  }),
  site({
    path: "/blog/living-through-a-kitchen-remodel-capital-region",
    title: "Living Through a Kitchen Remodel | Capital Region",
    description:
      "What a kitchen remodel is really like to live through in the Capital Region — temporary kitchen setup, dust control, and the no-counter stretch.",
    keywords:
      "living through a kitchen remodel, kitchen remodel Capital Region, temporary kitchen during remodel, kitchen renovation Albany",
    image: IMG_KITCHEN,
    ogType: "article",
  }),
  site({
    path: "/blog/bump-out-vs-addition-capital-region",
    title: "Bump-Out vs. Addition: Which Adds the Space You Need?",
    description:
      "A bump-out extends a room a few feet; an addition adds a new room. How Capital Region homeowners choose, and what each involves.",
    keywords:
      "bump-out vs addition, bump-out addition Capital Region, home addition contractor, room addition Albany, sunroom addition Schenectady",
    image: IMG_ADDITION,
    ogType: "article",
  }),
  site({
    path: "/blog/tub-to-shower-conversion-albany-ny",
    title: "Tub-to-Shower Conversion in Albany, NY: What to Expect",
    description:
      "Converting a tub to a shower in Albany or Schenectady? What changes behind the wall, what to plan for, and how RDP handles the work.",
    keywords:
      "tub to shower conversion, tub to shower Albany NY, bathroom conversion Schenectady, shower remodeling Capital Region",
    image: IMG_BATH_TILE,
    ogType: "article",
  }),
];

/**
 * Normalized, query/hash-free, trailing-slash-free, lowercase pathname.
 *
 * Crawlers reach the same page through several spellings — `/Blog`,
 * `/blog/`, `/blog//` — and React Router matches all of them, so without this
 * normalization each spelling would advertise itself as its own canonical and
 * split ranking signals across duplicate URLs. Collapsing to one lowercase,
 * slash-free path means every variant points at the single real address.
 */
export function normalizeRoutePath(pathname: string): string {
  const clean = (pathname || "/")
    .split("?")[0]
    .split("#")[0]
    .replace(/\/{2,}/g, "/")
    .replace(/\/+$/, "")
    .toLowerCase();
  return clean || "/";
}

/**
 * Absolute URL for a site-relative path, built from the configured origin.
 * Used by structured data so no page hardcodes a domain of its own.
 */
export function absoluteUrl(pathname: string): string {
  const clean = normalizeRoutePath(pathname);
  return clean === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${clean}`;
}

const BY_PATH = new Map(ROUTE_SEO.map((entry) => [entry.path, entry]));

/** SEO record for a pathname, or null when the route is unknown (404). */
export function seoForPath(pathname: string): RouteSeo | null {
  return BY_PATH.get(normalizeRoutePath(pathname)) ?? null;
}

/** Absolute self-referencing canonical URL for a pathname. */
export function canonicalForPath(pathname: string): string {
  return absoluteUrl(pathname);
}

/** Route paths that are public, indexable and eligible for the sitemap. */
export const SITEMAP_PATHS = ROUTE_SEO.filter(
  (entry) => entry.indexable && entry.sitemapInclude,
).map((entry) => entry.path);