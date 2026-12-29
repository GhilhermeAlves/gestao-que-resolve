"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandEmblem } from "./BrandLogo";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";
    const start = performance.now();
    const duration = 1150;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = "";
        }, 220);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  const dismiss = () => {
    setVisible(false);
    document.body.style.overflow = "";
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          onClick={dismiss}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#070709] px-6"
          aria-label="Carregando Gestão que Resolve Facilities"
        >
          <div className="bg-arch-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#FFD600]/10 blur-[110px]" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <BrandEmblem
              className="h-24 w-24 sm:h-28 sm:w-28"
              rotation={progress * 1.8}
              variant="yellow-on-dark"
              drawCheck
            />

            <div className="mt-6 text-center">
              <p className="font-display text-xl font-black tracking-tight text-[#FAFAFA] sm:text-2xl">
                GESTÃO QUE RESOLVE
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-[0.42em] text-[#FFD600]">
                FACILITIES
              </p>
            </div>

            <div className="mt-8 w-56">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-[#FFD600]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                <span>Engrenando soluções</span>
                <span className="tabular-nums text-[#FFD600]">{progress}%</span>
              </div>
            </div>
          </motion.div>

          <span className="absolute bottom-7 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
            Clique para pular
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
