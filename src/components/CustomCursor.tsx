"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || "");
        setActive(true);
      } else if (target?.closest("a, button")) {
        setLabel("");
        setActive(true);
      } else {
        setLabel("");
        setActive(false);
      }
    };

    const onLeave = () => {
      mouseX.set(-100);
      mouseY.set(-100);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Núcleo preciso */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="pointer-events-none fixed left-0 top-0 z-[95] -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#FFD600] mix-blend-difference"
      />
      {/* Anel contextual magnético */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: label ? 104 : active ? 44 : 26,
          height: label ? 32 : active ? 44 : 26,
          marginLeft: label ? -52 : active ? -22 : -13,
          marginTop: label ? -16 : active ? -22 : -13,
          backgroundColor: label ? "#FFD600" : active ? "rgba(255,214,0,0.12)" : "transparent",
          borderColor: label ? "#FFD600" : active ? "rgba(255,214,0,0.85)" : "rgba(255,214,0,0.4)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="pointer-events-none fixed left-0 top-0 z-[94] flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {label && (
          <span className="whitespace-nowrap font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#09090B]">
            {label}
          </span>
        )}
      </motion.div>
    </>
  );
}
