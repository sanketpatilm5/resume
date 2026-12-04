import { useEffect } from "react";
import Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function getLenis() {
  return lenisInstance;
}

export function scrollToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate: true });
    return;
  }
  window.scrollTo(0, 0);
}

export function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  if (!id) {
    scrollToTop();
    return;
  }

  const el = document.getElementById(id);
  if (!el) {
    scrollToTop();
    return;
  }

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: -12 });
    return;
  }
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function useLenis() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Lenis + fixed bottom UI fights mobile browser chrome / visualViewport
    const mobile = window.matchMedia("(max-width: 720px), (hover: none)").matches;
    if (reduce || mobile) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisInstance = lenis;
    document.documentElement.classList.add("lenis");

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisInstance = null;
      document.documentElement.classList.remove("lenis");
    };
  }, []);
}
