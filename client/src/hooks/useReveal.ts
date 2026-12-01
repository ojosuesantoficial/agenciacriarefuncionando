import { useCallback, useRef } from "react";

/**
 * Adds the `is-visible` class the first time the element enters the viewport.
 * Returns a callback ref, so it can be attached to any element (including lists).
 */
export function useReveal<T extends HTMLElement>() {
  const seen = useRef<WeakSet<Element>>(new WeakSet());

  return useCallback((element: T | null) => {
    if (!element || seen.current.has(element)) return;
    seen.current.add(element);

    if (typeof IntersectionObserver === "undefined") {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(element);
  }, []);
}
