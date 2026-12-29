"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useQuote } from "@/context/QuoteContext";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const { drawerService } = useQuote();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.5,
      infinite: false,
      prevent: (node) => Boolean(node.closest("[data-lenis-prevent]")),
    });

    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Trava a rolagem suave do fundo enquanto o drawer lateral de serviço estiver aberto
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (drawerService) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [drawerService]);

  return <>{children}</>;
}
