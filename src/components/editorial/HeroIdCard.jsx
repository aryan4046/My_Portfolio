import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PROFILE } from "../../data/portfolio";
import { EDITORIAL_EASE } from "./Reveal";

const ORBIT_TAGS = [
  {
    label: "Python",
    bg: "#FFC93C",
    posClass: "top-[10%] left-[6%] sm:left-[8%]",
    baseRotate: -6,
    floatClass: "orbit-float-1",
    depth: 18,
    delay: 0.32,
  },
  {
    label: "React",
    bg: "#7EC8F7",
    posClass: "top-[11%] right-[6%] sm:right-[8%]",
    baseRotate: 4,
    floatClass: "orbit-float-2",
    depth: 16,
    delay: 0.4,
  },
  {
    label: "AI / ML",
    bg: "#FF5A1F",
    posClass: "top-[48%] left-[4%] sm:left-[5%]",
    baseRotate: 3,
    floatClass: "orbit-float-3",
    depth: 20,
    delay: 0.48,
  },
  {
    label: "GCP",
    bg: "#F5EFE3",
    posClass: "top-[47%] right-[4%] sm:right-[5%]",
    baseRotate: -3,
    floatClass: "orbit-float-4",
    depth: 19,
    delay: 0.56,
  },
  {
    label: "IoT",
    bg: "#00C2A8",
    posClass: "bottom-[10%] left-[8%] sm:left-[11%]",
    baseRotate: -4,
    floatClass: "orbit-float-5",
    depth: 17,
    delay: 0.64,
  },
];

const OrbitTag = ({ tag, smoothX, smoothY, parallaxEnabled }) => {
  const px = useTransform(smoothX, [-1, 1], [-tag.depth, tag.depth]);
  const py = useTransform(smoothY, [-1, 1], [-tag.depth * 0.8, tag.depth * 0.8]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4, rotate: tag.baseRotate }}
      animate={{ opacity: 1, scale: 1, rotate: tag.baseRotate }}
      transition={{
        type: "spring",
        stiffness: 340,
        damping: 16,
        delay: tag.delay,
      }}
      style={parallaxEnabled ? { x: px, y: py } : undefined}
      className={`absolute z-20 ${tag.posClass}`}
    >
      <span
        className={`orbit-tag-pill ${tag.floatClass} inline-flex items-center rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5 font-mono text-[10px] sm:text-xs font-bold tracking-[0.04em] text-[#0A0A0A] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.7)] cursor-pointer select-none whitespace-nowrap`}
        style={{
          backgroundColor: tag.bg,
          "--base-rot": `${tag.baseRotate}deg`,
        }}
      >
        {tag.label}
      </span>
    </motion.div>
  );
};

const HeroIdCard = () => {
  const cardRef = useRef(null);
  const [parallaxEnabled, setParallaxEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 22 });

  const asX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const asY = useTransform(smoothY, [-1, 1], [-4, 4]);
  const ringX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const ringY = useTransform(smoothY, [-1, 1], [-8, 8]);

  useEffect(() => {
    const pointerMq = window.matchMedia("(pointer: fine)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReducedMotion(motionMq.matches);
      setParallaxEnabled(pointerMq.matches && !motionMq.matches);
    };
    sync();
    pointerMq.addEventListener?.("change", sync);
    motionMq.addEventListener?.("change", sync);
    return () => {
      pointerMq.removeEventListener?.("change", sync);
      motionMq.removeEventListener?.("change", sync);
    };
  }, []);

  const handlePointerMove = (e) => {
    if (!parallaxEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.72, delay: 0.1, ease: EDITORIAL_EASE }}
      className="lg:col-span-5 flex lg:justify-end lg:-mt-16"
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group relative flex flex-col w-full max-w-[390px] rounded-2xl border border-line bg-[#101010] editorial-grid overflow-hidden shadow-[0_28px_70px_-30px_rgba(0,0,0,0.9)]"
      >
        {/* Subtle slow-moving corner glows */}
        <div
          aria-hidden="true"
          className="orbit-glow-orange pointer-events-none absolute -top-14 -right-14 h-52 w-52 rounded-full blur-[65px]"
          style={{ background: "radial-gradient(circle, rgba(255,90,31,0.36) 0%, transparent 72%)" }}
        />
        <div
          aria-hidden="true"
          className="orbit-glow-teal pointer-events-none absolute bottom-10 -left-14 h-48 w-48 rounded-full blur-[65px]"
          style={{ background: "radial-gradient(circle, rgba(0,194,168,0.3) 0%, transparent 72%)" }}
        />

        {/* Orbit Visual Arena — compact balanced height, shifted slightly lower */}
        <div className="relative h-[305px] xs:h-[325px] sm:h-[345px] w-full flex items-center justify-center pt-3 pb-1">
          {/* Soft orange ambient halo directly behind the portrait circle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[60%] max-h-[220px] aspect-square rounded-full blur-[42px] opacity-60"
            style={{
              background:
                "radial-gradient(circle, rgba(255,90,31,0.5) 0%, rgba(0,194,168,0.22) 55%, transparent 75%)",
            }}
          />

          {/* Orbit Rings Layer (medium parallax depth) */}
          <motion.div
            style={parallaxEnabled ? { x: ringX, y: ringY } : undefined}
            className="absolute inset-0 flex items-center justify-center pt-2 pointer-events-none"
            aria-hidden="true"
          >
            {/* Outer brighter teal ring — 40s clockwise + orange top dot & teal right dot */}
            <svg
              viewBox="0 0 320 320"
              className="orbit-spin-cw absolute w-[80%] max-w-[296px] aspect-square"
              fill="none"
            >
              <circle
                cx="160"
                cy="160"
                r="142"
                stroke="#00C2A8"
                strokeOpacity="0.72"
                strokeWidth="1.6"
              />
              <circle cx="160" cy="18" r="6" fill="#FF5A1F" />
              <circle cx="302" cy="160" r="5.5" fill="#00C2A8" />
            </svg>

            {/* Inner dashed cream ring — 30s anti-clockwise + yellow left dot */}
            <svg
              viewBox="0 0 320 320"
              className="orbit-spin-ccw absolute w-[66%] max-w-[244px] aspect-square"
              fill="none"
            >
              <circle
                cx="160"
                cy="160"
                r="138"
                stroke="#F5EFE3"
                strokeOpacity="0.4"
                strokeWidth="1.3"
                strokeDasharray="6 8"
              />
              <circle cx="22" cy="160" r="6" fill="#FFC93C" />
            </svg>

            {/* Small orange arc behind photo — 18s rotation */}
            <svg
              viewBox="0 0 320 320"
              className="orbit-spin-arc absolute w-[59%] max-w-[218px] aspect-square"
              fill="none"
            >
              <path
                d="M 160 22 A 138 138 0 0 1 286 104"
                stroke="#FF5A1F"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeOpacity="0.92"
              />
            </svg>
          </motion.div>

          {/* Center Circular Portrait Photo — ~20% larger & zoomed slightly for clear face/shoulders */}
          <motion.div
            style={parallaxEnabled ? { x: asX, y: asY } : undefined}
            className="relative z-10 flex items-center justify-center w-[56%] max-w-[202px] aspect-square"
          >
            {PROFILE.hasPortrait && !imgFailed ? (
              <motion.div
                initial={{ scale: reducedMotion ? 1 : 0.88, opacity: reducedMotion ? 1 : 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.68, delay: 0.16, ease: EDITORIAL_EASE }}
                className="portrait-glow relative h-full w-full rounded-full overflow-hidden border-2 border-cream/35 bg-[#161616] transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              >
                <img
                  src={PROFILE.portraitUrl}
                  alt={`Portrait of ${PROFILE.name}`}
                  onError={() => setImgFailed(true)}
                  className="portrait-breathe h-full w-full object-cover object-[center_15%]"
                />
              </motion.div>
            ) : (
              <div className="as-breathe display-tight text-[clamp(4.4rem,18vw,6.2rem)] leading-none tracking-[-0.02em] inline-flex items-center select-none">
                <span className="text-cream">A</span>
                <span className="as-glow-s text-accent">S</span>
              </div>
            )}
          </motion.div>

          {/* 5 Floating Pill Tags hugging the orbit ring */}
          {ORBIT_TAGS.map((tag) => (
            <OrbitTag
              key={tag.label}
              tag={tag}
              smoothX={smoothX}
              smoothY={smoothY}
              parallaxEnabled={parallaxEnabled}
            />
          ))}
        </div>

        {/* Clearly visible dual flowing signal waves (3px orange w/ glow + 3px teal below) */}
        <div
          className="relative z-10 w-full h-14 overflow-hidden -mt-2"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 800 64"
            preserveAspectRatio="none"
            className="wave-flow-orange absolute inset-0 w-[200%] h-full"
            style={{ filter: "drop-shadow(0 0 6px rgba(255, 90, 31, 0.75))" }}
            fill="none"
          >
            <path
              d="M0 24 Q50 6 100 24 T200 24 T300 24 T400 24 T500 24 T600 24 T700 24 T800 24"
              stroke="#FF5A1F"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 800 64"
            preserveAspectRatio="none"
            className="wave-flow-teal absolute inset-0 w-[200%] h-full"
            style={{ filter: "drop-shadow(0 0 5px rgba(0, 194, 168, 0.65))" }}
            fill="none"
          >
            <path
              d="M0 42 Q50 58 100 42 T200 42 T300 42 T400 42 T500 42 T600 42 T700 42 T800 42"
              stroke="#00C2A8"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Compact, bolder footer */}
        <div className="relative z-10 px-5 sm:px-6 pt-3 pb-4 border-t border-line/70 bg-[#0D0D0D]/90 backdrop-blur-sm">
          <div className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-cream leading-tight">
            {PROFILE.name}
          </div>
          <div className="mt-1 flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-cream-muted">
            <span>AI • IoT • FULL-STACK</span>
            <span className="text-cream-subtle">EST. AHMEDABAD</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroIdCard;
