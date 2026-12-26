import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  DEFAULT_OG_IMAGE,
  canonicalForPath,
  normalizeRoutePath,
  seoForPath,
} from "@/seo/routeMeta";

/**
 * One route-aware head manager for the whole site.
 *
 * It owns the document title, keywords, canonical, Open Graph and Twitter Card
 * values for every route, and reflects the single page description that the
 * current route supplies. It only creates/removes tags it created itself, so it
 * never interferes with tags React renders for a page. Every managed value is
 * replaced on each route change, so nothing leaks between routes.
 */

const MANAGED_ATTR = "data-seo-managed";
const NOT_FOUND_TITLE = "Page not found | RDP Construction Company";
const SITE_NAME = "RDP Construction Company";

/**
 * Explicit crawler directives.
 *
 * Indexable pages state index/follow outright instead of relying on the default,
 * so a page that previously carried a noindex (a 404 the visitor navigated away
 * from) can never keep suppressing the page it lands on. max-image-preview is
 * raised to large so article and project photos are eligible for richer results.
 */
const INDEX_DIRECTIVE =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const NOINDEX_DIRECTIVE = "noindex, nofollow";

function head(): HTMLElement {
  return document.head;
}

function setContent(tag: Element | null, value: string): void {
  if (!tag) return;
  if (tag.getAttribute("content") !== value) tag.setAttribute("content", value);
}

/** Finds (or creates) the single tag for a name/property key. */
function metaFor(attr: "name" | "property", key: string): HTMLMetaElement {
  const existing = head().querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (existing) return existing;
  const tag = document.createElement("meta");
  tag.setAttribute(attr, key);
  tag.setAttribute(MANAGED_ATTR, "true");
  head().appendChild(tag);
  return tag;
}

function managedMeta(attr: "name" | "property", key: string): HTMLMetaElement | null {
  return head().querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"][${MANAGED_ATTR}="true"]`,
  );
}

/**
 * Keeps exactly one title element, carrying the current route title.
 *
 * Three kinds of title can exist at once: the static shell title shipped in
 * index.html, the title the route component renders, and one created here. When
 * a route renders its own title that one wins and the shell title plus ours are
 * dropped, so a page never advertises the home title alongside its own. Nodes
 * belonging to a React component are only ever re-texted, never removed, since
 * removing them would break their owner on unmount.
 */
function syncTitle(title: string): void {
  const all = Array.from(head().querySelectorAll("title"));
  const shell = head().querySelector<HTMLTitleElement>('title[data-seo-static="home"]');
  const ours = all.filter((tag) => tag.getAttribute(MANAGED_ATTR) === "true");
  const pageOwned = all.filter(
    (tag) => tag !== shell && tag.getAttribute(MANAGED_ATTR) !== "true",
  );

  if (pageOwned.length > 0) {
    pageOwned.forEach((tag) => {
      if (tag.textContent !== title) tag.textContent = title;
    });
    ours.forEach((tag) => tag.remove());
    shell?.remove();
  } else if (shell) {
    if (shell.textContent !== title) shell.textContent = title;
    ours.forEach((tag) => tag.remove());
  } else if (ours.length > 0) {
    if (ours[0].textContent !== title) ours[0].textContent = title;
    ours.slice(1).forEach((tag) => tag.remove());
  } else {
    const tag = document.createElement("title");
    tag.setAttribute(MANAGED_ATTR, "true");
    tag.textContent = title;
    head().appendChild(tag);
  }

  if (document.title !== title) document.title = title;
}

/** Description metas supplied by the current page (not ours). */
function pageDescription(): string | null {
  const tags = Array.from(head().querySelectorAll<HTMLMetaElement>('meta[name="description"]'));
  const own = tags.filter(
    (tag) =>
      tag.getAttribute(MANAGED_ATTR) !== "true" && (tag.getAttribute("content") ?? "").trim() !== "",
  );
  return own.length > 0 ? (own[own.length - 1].getAttribute("content") ?? "").trim() : null;
}

function syncDescription(fallback: string | null): string | null {
  const managed = managedMeta("name", "description");
  const fromPage = pageDescription();

  if (fromPage) {
    // The page owns its description; drop ours so exactly one tag remains.
    if (managed) managed.remove();
    return fromPage;
  }

  if (!fallback) {
    if (managed) managed.remove();
    return null;
  }

  const tag = managed ?? metaFor("name", "description");
  setContent(tag, fallback);
  return fallback;
}

function syncCanonical(url: string | null): void {
  const links = Array.from(head().querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'));

  if (!url) {
    // Non-indexable route: no self-referencing canonical should be advertised.
    links.forEach((link) => link.remove());
    return;
  }

  links.slice(1).forEach((link) => link.remove());

  let link = links[0];
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    link.setAttribute(MANAGED_ATTR, "true");
    head().appendChild(link);
  }
  if (link.getAttribute("href") !== url) link.setAttribute("href", url);
}

function syncRobots(indexable: boolean): void {
  const tag = managedMeta("name", "robots") ?? metaFor("name", "robots");
  setContent(tag, indexable ? INDEX_DIRECTIVE : NOINDEX_DIRECTIVE);
}

function applySeo(pathname: string): void {
  const clean = normalizeRoutePath(pathname);
  const seo = seoForPath(clean);
  const title = seo?.title ?? NOT_FOUND_TITLE;
  const url = seo ? canonicalForPath(clean) : null;

  syncTitle(title);
  syncRobots(Boolean(seo?.indexable));

  // The static fallback description in the HTML shell belongs to the home route
  // only; it is removed as soon as the visitor is on any other route.
  const staticHomeDescription = head().querySelector<HTMLMetaElement>(
    'meta[name="description"][data-seo-static="home"]',
  );
  if (staticHomeDescription) {
    if (clean === "/") {
      if (seo) setContent(staticHomeDescription, seo.description);
    } else {
      staticHomeDescription.remove();
    }
  }

  const resolvedDescription = syncDescription(seo?.description ?? null);
  const image = seo?.image ?? DEFAULT_OG_IMAGE;
  const imageAlt = seo?.title ?? NOT_FOUND_TITLE;

  syncCanonical(url);

  setContent(metaFor("property", "og:title"), title);
  setContent(metaFor("name", "twitter:title"), title);
  setContent(metaFor("property", "og:type"), seo?.ogType ?? "website");
  setContent(metaFor("property", "og:site_name"), SITE_NAME);
  setContent(metaFor("property", "og:locale"), "en_US");
  setContent(metaFor("name", "twitter:card"), "summary_large_image");
  setContent(metaFor("property", "og:image"), image);
  setContent(metaFor("property", "og:image:alt"), imageAlt);
  setContent(metaFor("name", "twitter:image"), image);
  setContent(metaFor("name", "twitter:image:alt"), imageAlt);
  if (url) setContent(metaFor("property", "og:url"), url);

  if (resolvedDescription) {
    setContent(metaFor("property", "og:description"), resolvedDescription);
    setContent(metaFor("name", "twitter:description"), resolvedDescription);
  }

  // A route without its own SEO record (404) must not inherit the previous
  // page's og:url, or the address would point at a different page.
  if (!url) managedMeta("property", "og:url")?.remove();

  // Keywords are site-owned, so the single existing tag is updated in place.
  const keywordsTag = head().querySelector<HTMLMetaElement>('meta[name="keywords"]');
  if (keywordsTag) setContent(keywordsTag, seo?.keywords ?? "");
}

export default function RouteSeo() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  /**
   * Consolidates URL variants onto the one real address.
   *
   * React Router matches `/Blog`, `/blog/` and `/blog//` to the same page, so all
   * three would otherwise be reachable, crawlable duplicates of one article.
   * Whenever the address bar spelling differs from the canonical path, the
   * visitor is moved to the canonical spelling with history replaced, so only
   * one URL per page is ever advertised or linked.
   */
  useEffect(() => {
    const canonicalPath = normalizeRoutePath(pathname);
    const current = pathname.replace(/\/+$/, "") || "/";
    if (current !== canonicalPath) {
      navigate({ pathname: canonicalPath, search, hash }, { replace: true });
    }
  }, [pathname, search, hash, navigate]);

  useEffect(() => {
    applySeo(pathname);

    // Page-level tags can land in the head in the same commit or a frame later,
    // so re-apply after they do and keep a single description tag.
    const raf = window.requestAnimationFrame(() => applySeo(pathname));
    const timer = window.setTimeout(() => applySeo(pathname), 300);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}