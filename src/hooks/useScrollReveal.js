import { useEffect } from "react";

/**
 * useScrollReveal – Observes all `.reveal` elements and adds `.is-visible`
 * when they scroll into view. Each element reveals only once.
 *
 * Respects `prefers-reduced-motion` by making all reveals instant.
 */
export default function useScrollReveal() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const targets = document.querySelectorAll(".reveal");

    // If reduced motion is preferred, reveal everything immediately
    if (prefersReducedMotion) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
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
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
