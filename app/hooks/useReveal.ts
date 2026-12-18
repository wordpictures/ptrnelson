import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Fade-and-rise for every [data-reveal] element on the current page.
 * Elements already on screen when the page mounts stay put (no flash);
 * the rest are hidden and revealed once as they scroll into view.
 */
export function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "shown";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );

    const fold = window.innerHeight;
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.dataset.reveal === "shown") return;
      if (el.getBoundingClientRect().top < fold) return;
      el.dataset.reveal = "pending";
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);
}
