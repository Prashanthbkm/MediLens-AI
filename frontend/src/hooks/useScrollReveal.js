import { useEffect } from "react";

/**
 * Observes elements with `.scroll-reveal` inside the document (or given container)
 * and toggles `.is-visible` smoothly once they enter the viewport.
 */
export default function useScrollReveal(rootRef) {
  useEffect(() => {
    const scope = rootRef?.current || document;
    const elements = Array.from(scope.querySelectorAll(".scroll-reveal"));

    if (!elements.length) return undefined;

    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    ) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [rootRef]);
}
