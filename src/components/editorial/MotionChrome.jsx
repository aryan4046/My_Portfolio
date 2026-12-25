import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
} from "framer-motion";

/**
 * Global scroll progress bar (top 2.5px bar),
 * vertical Sense -> Think -> Ship signal line with scrolling glowing node (desktop),
 * and soft cursor spotlight (desktop pointer:fine only).
 */
const MotionChrome = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Reactive traveling dot position along the 192px (h-48) signal line
  const dotY = useTransform(smoothProgress, [0, 1], [0, 192]);

  const [isFinePointer, setIsFinePointer] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const smoothX = useSpring(cursorX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(cursorY, { stiffness: 180, damping: 28 });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setIsFinePointer(pointerQuery.matches);
      setPrefersReduced(motionQuery.matches);
    };
    sync();

    pointerQuery.addEventListener?.("change", sync);
    motionQuery.addEventListener?.("change", sync);
    return () => {
      pointerQuery.removeEventListener?.("change", sync);
      motionQuery.removeEventListener?.("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!isFinePointer || prefersReduced) return;
    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isFinePointer, prefersReduced, cursorX, cursorY]);

  return (
    <>
      {/* Top scroll progress bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-teal via-accent to-accent origin-left z-[70] pointer-events-none"
        style={{ scaleX: smoothProgress }}
      />

      {/* Desktop-only subtle cursor glow */}
      {isFinePointer && !prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="fixed top-0 left-0 z-[5] pointer-events-none h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.09]"
          style={{
            x: smoothX,
            y: smoothY,
            background:
              "radial-gradient(circle, rgba(255,90,31,0.75) 0%, rgba(0,168,150,0.25) 45%, transparent 72%)",
          }}
        />
      )}

      {/* Subtle vertical Sense -> Think -> Ship signal line (wide desktop only) */}
      <div
        aria-hidden="true"
        className="hidden 2xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-none select-none"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal [writing-mode:vertical-rl] rotate-180">
          Sense
        </span>
        <div className="relative w-px h-48 bg-cream/15">
          {/* Active filled track */}
          <motion.div
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-teal via-accent to-accent origin-top"
            style={{ scaleY: smoothProgress }}
          />
          {/* Traveling glowing dot */}
          <motion.span
            className="absolute top-0 left-1/2 -ml-[5px] -mt-[5px] h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(255,90,31,0.95)]"
            style={{ y: dotY }}
          />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent [writing-mode:vertical-rl] rotate-180">
          Ship
        </span>
      </div>
    </>
  );
};

export default MotionChrome;
