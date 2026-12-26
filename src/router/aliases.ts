/**
 * Alternate and legacy URL paths.
 *
 * Every real page on the site is registered in `config.tsx`. Anything else used
 * to fall straight through to the "page not found" view, which is why an old or
 * slightly different address (a previous site's /about, a shorthand /decks, a
 * directory-style /index.html) looked broken to both visitors and crawlers.
 *
 * These entries keep those addresses working: the visitor lands on the matching
 * real page instead of a dead end, and the canonical URL for that page is what
 * gets advertised from then on. Keys are lowercase, trailing-slash-free paths
 * exactly as they appear in the address bar.
 */
export const ROUTE_ALIASES: Record<string, string> = {
  // Home
  "/index.html": "/",
  "/home": "/",
  "/about": "/",
  "/about-us": "/",
  "/our-story": "/",
  "/company": "/",
  "/contact": "/",
  "/contact-us": "/",
  "/estimate": "/",
  "/free-estimate": "/",
  "/quote": "/",
  "/get-a-quote": "/",
  "/reviews": "/",
  "/testimonials": "/",

  // Work and gallery
  "/work": "/gallery",
  "/projects": "/gallery",
  "/portfolio": "/gallery",
  "/our-work": "/gallery",
  "/photos": "/gallery",
  "/project-gallery": "/gallery",

  // Services hub
  "/service": "/services",
  "/our-services": "/services",
  "/what-we-do": "/services",
  "/services-all": "/services",

  // Individual scopes
  "/kitchen": "/kitchen-remodeling-rotterdam-ny",
  "/kitchens": "/kitchen-remodeling-rotterdam-ny",
  "/kitchen-remodeling": "/kitchen-remodeling-rotterdam-ny",
  "/kitchen-remodeling-albany": "/kitchen-remodeling-rotterdam-ny",
  "/kitchen-renovations": "/kitchen-remodeling-rotterdam-ny",
  "/bathroom": "/bathroom-remodeling-schenectady-ny",
  "/bathrooms": "/bathroom-remodeling-schenectady-ny",
  "/bathroom-remodeling": "/bathroom-remodeling-schenectady-ny",
  "/bath-remodeling": "/bathroom-remodeling-schenectady-ny",
  "/bathroom-renovations": "/bathroom-remodeling-schenectady-ny",
  "/additions": "/residential-renovations-capital-region-ny",
  "/home-additions": "/residential-renovations-capital-region-ny",
  "/residential-renovations": "/residential-renovations-capital-region-ny",
  "/residential": "/residential-renovations-capital-region-ny",
  "/commercial": "/commercial-renovations-albany-ny",
  "/commercial-renovations": "/commercial-renovations-albany-ny",
  "/deck": "/deck-building-albany-ny",
  "/decks": "/deck-building-albany-ny",
  "/deck-building": "/deck-building-albany-ny",
  "/patios": "/deck-building-albany-ny",

  // Blog
  "/news": "/blog",
  "/articles": "/blog",
  "/blog/posts": "/blog",
  "/posts": "/blog",
};

/** Alias target for a pathname, or null when the path is not an alias. */
export function aliasTargetFor(pathname: string): string | null {
  const clean = (pathname || "/").split("?")[0].split("#")[0].replace(/\/+$/, "").toLowerCase();
  return ROUTE_ALIASES[clean || "/"] ?? null;
}