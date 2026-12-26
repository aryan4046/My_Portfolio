import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { HERO_TAGS, PROFILE, SIGNAL_PHASES } from "../../data/portfolio";
import HeroIdCard from "./HeroIdCard";
import { EDITORIAL_EASE } from "./Reveal";

const PHASE_DOT_COLORS = {
  sense: "bg-teal",
  think: "bg-accent",
  ship: "bg-cream",
};

const TAG_DEPTHS = [10, 16, 12, 18, 14];

const ParallaxTag = ({ tag, depth, smoothX, smoothY, enabled }) => {
  const x = useTransform(smoothX, [-1, 1], [-depth, depth]);
  const y = useTransform(smoothY, [-1, 1], [-depth * 0.7, depth * 0.7]);

  return (
    <motion.span
      style={enabled ? { x, y } : undefined}
      className="inline-flex"
    >
      <span
        className={`float-pill ${tag.delayClass} inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-cream cursor-default`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${PHASE_DOT_COLORS[tag.phase]}`}
          aria-hidden="true"
        />
        {tag.label}
      </span>
    </motion.span>
  );
};

const Hero = () => {
  const [parallaxEnabled, setParallaxEnabled] = useState(false);
  const [isPlayingIntro, setIsPlayingIntro] = useState(false);
  const audioRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const pointerMq = window.matchMedia("(pointer: fine)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setParallaxEnabled(pointerMq.matches && !motionMq.matches);
    sync();
    pointerMq.addEventListener?.("change", sync);
    motionMq.addEventListener?.("change", sync);
    return () => {
      pointerMq.removeEventListener?.("change", sync);
      motionMq.removeEventListener?.("change", sync);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  const handleToggleIntro = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlayingIntro) {
      audio.pause();
      audio.currentTime = 0;
      setIsPlayingIntro(false);
      return;
    }

    try {
      audio.currentTime = 0;
      await audio.play();
      setIsPlayingIntro(true);
    } catch {
      setIsPlayingIntro(false);
    }
  };

  const handleIntroEnded = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
    setIsPlayingIntro(false);
  };

  const handleHeroMouseMove = (e) => {
    if (!parallaxEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleHeroMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative editorial-grid border-b border-line overflow-x-clip"
    >
      {/* Slowly drifting ambient radial glows */}
      <div
        className="pointer-events-none ambient-orange absolute -top-24 right-0 h-[440px] w-[440px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, #FF5A1F 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none ambient-teal absolute bottom-0 left-0 h-[340px] w-[340px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, #00A896 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        {/* Top editorial meta bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.04, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/90 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-teal node-pulse-teal" aria-hidden="true" />
            <span className="font-mono text-[10px] xs:text-[11px] uppercase tracking-[0.18em] text-cream">
              {PROFILE.status}
            </span>
          </div>

          <div
            className="hidden sm:inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cream-subtle"
            aria-label="Concept: Sense to Think to Ship"
          >
            {SIGNAL_PHASES.map((phase, idx) => (
              <span key={phase.id} className="inline-flex items-center gap-2.5">
                <span className="text-cream-muted">{phase.label}</span>
                {idx < SIGNAL_PHASES.length - 1 && (
                  <span className="text-accent" aria-hidden="true">→</span>
                )}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Main display heading */}
        <div className="overflow-hidden mb-5 sm:mb-7">
          <motion.h1
            initial={{ y: "28%", opacity: 0.15, clipPath: "inset(0 0 100% 0)" }}
            animate={{ y: "0%", opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
            className="display-tight text-cream text-[clamp(4.1rem,16vw,12.5rem)] tracking-[-0.02em] select-none"
          >
            PORTFOLIO<span className="text-accent">.</span>
            <span className="sr-only"> — Aryan Samani</span>
          </motion.h1>
        </div>

        {/* Content grid: Intro + CTAs + Animated Hero ID Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left column */}
          <div className="lg:col-span-7 flex flex-col gap-6 sm:gap-7">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.24, ease: EDITORIAL_EASE }}
                className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-cream-muted mb-2"
              >
                Hello, I&apos;m
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.32, ease: EDITORIAL_EASE }}
                className="font-display text-3xl xs:text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-cream leading-none"
              >
                {PROFILE.shortName}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.4, ease: EDITORIAL_EASE }}
                className="mt-3 font-sans text-lg sm:text-xl font-medium text-accent"
              >
                {PROFILE.role}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.48, ease: EDITORIAL_EASE }}
                className="mt-3 font-sans text-base sm:text-lg md:text-xl text-cream-muted max-w-xl leading-relaxed"
              >
                {PROFILE.tagline}
              </motion.p>
            </div>

            {/* Floating skill tags with desktop mouse parallax */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.56, ease: EDITORIAL_EASE }}
              className="flex flex-wrap gap-2.5 pt-1"
              aria-label="Core technologies"
            >
              {HERO_TAGS.map((tag, idx) => (
                <ParallaxTag
                  key={tag.label}
                  tag={tag}
                  depth={TAG_DEPTHS[idx % TAG_DEPTHS.length]}
                  smoothX={smoothX}
                  smoothY={smoothY}
                  enabled={parallaxEnabled}
                />
              ))}
            </motion.div>

            {/* Primary buttons */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.66, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-accent text-bg px-6 py-3.5 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-all duration-200 hover:bg-cream hover:scale-[1.03] hover:-translate-y-0.5"
              >
                <span>View Work</span>
                <span
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                >
                  ↓
                </span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sweep group inline-flex items-center justify-center gap-2.5 rounded-full border border-cream/30 bg-transparent text-cream px-6 py-3.5 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-all duration-200 hover:border-accent hover:text-bg hover:scale-[1.03] hover:-translate-y-0.5"
              >
                <span>Resume</span>
                <span
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
              <button
                type="button"
                onClick={handleToggleIntro}
                aria-pressed={isPlayingIntro}
                aria-label={isPlayingIntro ? "Stop voice intro" : "Hear my voice intro"}
                className={`group inline-flex items-center justify-center gap-2.5 rounded-full border px-6 py-3.5 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-all duration-200 hover:scale-[1.03] hover:-translate-y-0.5 whitespace-nowrap ${
                  isPlayingIntro
                    ? "border-accent bg-accent/15 text-cream shadow-[0_0_24px_-8px_rgba(255,90,31,0.7)]"
                    : "border-cream/30 bg-surface text-cream hover:border-accent hover:text-accent"
                }`}
              >
                {isPlayingIntro ? (
                  <>
                    <span
                      className="inline-flex items-end gap-[3px] h-3.5"
                      aria-hidden="true"
                    >
                      <span className="voice-bar voice-bar-1" />
                      <span className="voice-bar voice-bar-2" />
                      <span className="voice-bar voice-bar-3" />
                      <span className="voice-bar voice-bar-4" />
                    </span>
                    <span>■ Stop intro</span>
                  </>
                ) : (
                  <>
                    <span className="text-accent" aria-hidden="true">▶</span>
                    <span>Hear my intro</span>
                  </>
                )}
              </button>
              <audio
                ref={audioRef}
                src="/voice-intro.mp3"
                preload="metadata"
                onEnded={handleIntroEnded}
                onPause={() => {
                  if (audioRef.current && audioRef.current.ended) {
                    setIsPlayingIntro(false);
                  }
                }}
              />
            </motion.div>
          </div>

          {/* Right column: Animated Hero ID Card */}
          <HeroIdCard />
        </div>
      </div>
    </section>
  );
};

export default Hero;
