"use client";
import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Respect the OS "reduce motion" setting: keep native scrolling.
    if (reduceMotion) return;

    const lenis = new Lenis({
      // Continuous interpolation: stays fluid with wheel / trackpad bursts
      // (a fixed-duration tween restarts on every wheel tick and feels steppy).
      lerp: 0.1,
      smoothWheel: true,
      // Touch devices keep their native, compositor-driven momentum scrolling.
      syncTouch: false,
    });

    // Exposed so modals can pause page scrolling while they are open
    window.lenisInstance = lenis;

    // Single rAF loop, cancelled on cleanup (previously it kept running forever)
    let rafId = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    });

    // Keep Lenis' scroll limit correct when the page height changes
    // (images/videos loading, fonts, font-size setting, accordions...).
    let resizeRaf = 0;
    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => lenis.resize?.());
    });
    resizeObserver.observe(document.body);

    // In-page anchor links (#section): glide with Lenis instead of the
    // native `scroll-behavior: smooth`, which fights Lenis and causes jank.
    const onAnchorClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const link = e.target.closest?.("a[href^='#']");
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      let id = hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {}

      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target, {
        duration: 1.2,
        easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      });
      history.pushState(null, "", hash);
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      resizeObserver.disconnect();
      cancelAnimationFrame(resizeRaf);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (window.lenisInstance === lenis) delete window.lenisInstance;
    };
  }, []);

  return null;
}
