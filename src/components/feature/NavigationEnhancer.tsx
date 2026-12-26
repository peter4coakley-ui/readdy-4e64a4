import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { normalizeRoutePath } from "@/seo/routeMeta";

/**
 * Keeps in-site navigation inside the running app.
 *
 * Every internal link on this site is a plain anchor (`<a href="/services">`).
 * In a single-page app that means the browser asks the web server for a brand
 * new document on every click. That full request is what turns a perfectly good
 * page into a 404 when the host does not answer unknown paths with the app
 * shell, and it also throws away the loaded app on every click.
 *
 * This handler intercepts ordinary left-clicks on same-origin links and hands
 * them to the router instead, so a click on "Services" becomes an in-app route
 * change: instant, no document request, and impossible to 404. Only plain clicks
 * are intercepted — modified clicks (new tab, new window, download) and links
 * that leave the site keep their normal browser behaviour.
 *
 * It also repairs two things the browser used to handle implicitly:
 *
 * 1. Section links. "Get a free estimate" points at `/#quote`, which the browser
 *    cannot scroll to, because the homepage is rendered after the document
 *    loads. The target section is scrolled to once it exists.
 * 2. Scroll position. Without a document reload nothing would reset the view, so
 *    each page change starts at the top, or at the requested section.
 */
export default function NavigationEnhancer() {
  const navigate = useNavigate();
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target;
      const anchor = target instanceof Element ? target.closest("a") : null;
      if (!anchor) return;

      // Links that deliberately open elsewhere, or download a file, are not ours.
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      if ((anchor.getAttribute("rel") ?? "").includes("external")) return;

      const href = anchor.getAttribute("href");
      // Only root-relative paths belong to this site. `//host` is another site,
      // and `#section` is handled natively by the browser.
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;

      let url: URL;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      event.preventDefault();

      // Replacing the history entry when only the section changes keeps the back
      // button on the previous page instead of walking through section anchors.
      const samePathname =
        normalizeRoutePath(url.pathname) === normalizeRoutePath(window.location.pathname);

      navigate(`${url.pathname}${url.search}${url.hash}`, { replace: samePathname });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [navigate]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return undefined;
    }

    const id = decodeURIComponent(hash.replace(/^#/, ""));
    let attempts = 0;
    let timer = 0;

    // The section may still be rendering when the route changes, so look for it
    // over a short window rather than giving up on the first frame.
    const scroll = () => {
      const element = id ? document.getElementById(id) : null;
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      attempts += 1;
      if (attempts < 25) timer = window.setTimeout(scroll, 80);
    };

    timer = window.setTimeout(scroll, 60);
    return () => window.clearTimeout(timer);
  }, [pathname, hash, key]);

  return null;
}