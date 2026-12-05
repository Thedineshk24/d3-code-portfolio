"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);

    const handleMotion = () => {
      if (mediaQuery.matches) {
        lenis.destroy();
        window.cancelAnimationFrame(raf);
      }
    };
    mediaQuery.addEventListener("change", handleMotion);

    return () => {
      mediaQuery.removeEventListener("change", handleMotion);
      window.cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
