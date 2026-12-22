import { useEffect } from "react";

/**
 * Reveals every element marked with `data-reveal` as it scrolls into view.
 * Mounted once in the root layout; picks up elements added by later navigations.
 *
 * Elements are only touched at the moment they are revealed (never at scan time), and the first
 * scan waits briefly, so lazily hydrated route content is not mutated before React hydrates it.
 */
export function ScrollReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new WeakSet<Element>();
    // A fully clipped image never counts as intersecting, so it is revealed when its parent is seen.
    const proxied = new Map<Element, HTMLElement[]>();
    const timers = new Set<number>();

    const show = (el: HTMLElement) => {
      const delay = reduce ? 0 : Number(el.dataset["revealDelay"] ?? 0);
      if (delay <= 0) {
        el.classList.add("is-visible");
        return;
      }
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        el.classList.add("is-visible");
      }, delay);
      timers.add(timer);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target as HTMLElement);
          io.unobserve(entry.target);
        }
      },
      // Tall equipment sections must reveal even when they exceed the viewport height.
      { threshold: 0.01, rootMargin: "0px 0px -5% 0px" },
    );

    const imageIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          proxied.get(entry.target)?.forEach(show);
          proxied.delete(entry.target);
          imageIo.unobserve(entry.target);
        }
      },
      { threshold: 0.2 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const parent = el.dataset["reveal"] === "image" ? el.parentElement : null;
        if (parent) {
          proxied.set(parent, [...(proxied.get(parent) ?? []), el]);
          imageIo.observe(parent);
        } else {
          io.observe(el);
        }
      });
    };

    let frame = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    const start = window.setTimeout(() => {
      scan();
      mo.observe(document.body, { childList: true, subtree: true });
    }, 250);

    return () => {
      window.clearTimeout(start);
      timers.forEach((timer) => window.clearTimeout(timer));
      cancelAnimationFrame(frame);
      mo.disconnect();
      io.disconnect();
      imageIo.disconnect();
    };
  }, []);

  return null;
}
