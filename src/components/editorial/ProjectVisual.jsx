import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CheckIcon = ({ className = "h-3.5 w-3.5" }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path
      d="M3.5 8.5L6.5 11.5L12.5 4.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Shared viewport-aware loop controller.
 * Pauses when off-screen, speeds up slightly on hover,
 * and locks on the final static frame when prefers-reduced-motion is enabled.
 */
function useLoopPhase(totalSteps = 6, stepMs = 850, isHovered = false) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setPhase(totalSteps - 1);
      return;
    }
    if (!inView) return;

    const interval = isHovered ? Math.round(stepMs * 0.72) : stepMs;
    const id = window.setInterval(() => {
      setPhase((prev) => (prev + 1) % totalSteps);
    }, interval);
    return () => window.clearInterval(id);
  }, [inView, reducedMotion, isHovered, totalSteps, stepMs]);

  return { ref, phase: reducedMotion ? totalSteps - 1 : phase, inView, reducedMotion };
}

/* ---------------- 01 MACTEND ---------------- */
const MacTendLive = ({ isHovered }) => {
  const { ref, phase, reducedMotion } = useLoopPhase(6, 900, isHovered);

  const devices = [
    { cx: 52, cy: 48, step: 1 },
    { cx: 208, cy: 46, step: 2 },
    { cx: 48, cy: 138, step: 3 },
    { cx: 210, cy: 140, step: 4 },
  ];

  const verifiedCount = Math.min(phase, 4);
  const statusText =
    phase <= 1
      ? "Scanning devices…"
      : phase <= 3
        ? "Verifying presence…"
        : "Attendance marked ✓";

  return (
    <div
      ref={ref}
      className="relative h-full w-full p-3 sm:p-4 flex flex-col justify-between gap-2"
      role="img"
      aria-label="MACTend live attendance preview: central Raspberry Pi node emitting signal rings to student devices lighting up with checkmarks and confirming Present 91.85% accuracy"
    >
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-2.5 sm:gap-3 items-center">
        {/* Signal map */}
        <div className="col-span-7 h-full flex items-center justify-center">
          <svg viewBox="0 0 260 185" className="h-full w-full max-h-[195px]" fill="none" aria-hidden="true">
            {/* Expanding radar rings */}
            {!reducedMotion && (
              <>
                <motion.circle
                  cx="130"
                  cy="93"
                  r="24"
                  stroke="#FF5A1F"
                  strokeWidth="1.5"
                  initial={{ scale: 0.9, opacity: 0.7 }}
                  animate={{ scale: 3.1, opacity: 0 }}
                  transition={{ duration: isHovered ? 1.8 : 2.5, repeat: Infinity, ease: "easeOut" }}
                  style={{ originX: "130px", originY: "93px" }}
                />
                <motion.circle
                  cx="130"
                  cy="93"
                  r="24"
                  stroke="#00A896"
                  strokeWidth="1.2"
                  initial={{ scale: 0.9, opacity: 0.55 }}
                  animate={{ scale: 3.1, opacity: 0 }}
                  transition={{ duration: isHovered ? 1.8 : 2.5, delay: 1.1, repeat: Infinity, ease: "easeOut" }}
                  style={{ originX: "130px", originY: "93px" }}
                />
              </>
            )}

            <circle cx="130" cy="93" r="74" stroke="#00A896" strokeOpacity="0.16" strokeDasharray="4 4" />
            <circle cx="130" cy="93" r="48" stroke="#00A896" strokeOpacity="0.28" />

            {/* Links & student device nodes */}
            {devices.map((d, i) => {
              const active = phase >= d.step;
              return (
                <g key={i}>
                  <line
                    x1="130"
                    y1="93"
                    x2={d.cx}
                    y2={d.cy}
                    stroke={active ? "#00A896" : "#F5EFE3"}
                    strokeOpacity={active ? 0.75 : 0.14}
                    strokeWidth={active ? 1.6 : 1}
                    style={{ transition: "all 0.35s ease" }}
                  />
                  <circle
                    cx={d.cx}
                    cy={d.cy}
                    r="13"
                    fill={active ? "#0D2B27" : "#181818"}
                    stroke={active ? "#00A896" : "rgba(245,239,227,0.22)"}
                    strokeWidth="1.6"
                    style={{ transition: "all 0.35s ease" }}
                  />
                  {active && (
                    <path
                      d={`M${d.cx - 4.5} ${d.cy + 0.5} L${d.cx - 1} ${d.cy + 4} L${d.cx + 5} ${d.cy - 3.5}`}
                      stroke="#4AF2D8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </g>
              );
            })}

            {/* Central Raspberry Pi node */}
            <circle cx="130" cy="93" r="22" fill="#1C120E" stroke="#FF5A1F" strokeWidth="2.2" />
            <text x="130" y="90" textAnchor="middle" fill="#F5EFE3" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              RPi 4
            </text>
            <text x="130" y="102" textAnchor="middle" fill="#FF5A1F" fontSize="8" fontFamily="IBM Plex Mono, monospace">
              NODE
            </text>
          </svg>
        </div>

        {/* Live Attendance panel */}
        <div className="col-span-5 rounded-xl border border-line bg-[#161616] p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-1 font-mono text-[10px] uppercase tracking-[0.12em]">
            <span className="text-teal font-medium">Present</span>
            <span className="text-cream-muted">{verifiedCount}/4</span>
          </div>
          <div className="font-display text-2xl sm:text-[26px] leading-none text-cream">
            91.85%
          </div>
          <div className="text-[10px] font-mono text-cream-subtle uppercase tracking-[0.1em]">
            accuracy
          </div>
          <div className="h-1.5 w-full rounded-full bg-bg overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-teal to-accent"
              animate={{ width: `${Math.max(12, (verifiedCount / 4) * 92)}%` }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Status cycling bar */}
      <div className="rounded-lg border border-line/80 bg-[#151515] px-3 py-1.5 flex items-center justify-between font-mono text-[10px] sm:text-[11px]">
        <span className={phase >= 4 ? "text-teal" : "text-cream-muted"}>
          {statusText}
        </span>
        <span className="text-accent">Wi-Fi</span>
      </div>
    </div>
  );
};

/* ---------------- 02 AI TRIAGE AGENT ---------------- */
const AiTriageLive = ({ isHovered }) => {
  const { ref, phase } = useLoopPhase(6, 900, isHovered);
  const chips = [
    { label: "Fever", step: 0 },
    { label: "Cough", step: 1 },
    { label: "Headache", step: 2 },
  ];
  const showResult = phase >= 4;

  return (
    <div
      ref={ref}
      className="relative h-full w-full p-3.5 sm:p-4 flex flex-col justify-between gap-2.5"
      role="img"
      aria-label="AI Triage Agent live preview: Fever, Cough, and Headache chips selecting sequentially, pulse line drawing across, and result card showing Priority Moderate — Doctor consultation recommended"
    >
      {/* Symptom chips */}
      <div className="flex flex-wrap items-center gap-2">
        {chips.map((chip) => {
          const selected = phase >= chip.step;
          return (
            <motion.span
              key={chip.label}
              animate={{ scale: selected ? [1, 1.07, 1] : 1 }}
              transition={{ duration: 0.3 }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs transition-colors duration-300 ${
                selected
                  ? "border-accent/70 bg-accent/18 text-cream"
                  : "border-line bg-[#181818] text-cream-subtle"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${selected ? "bg-accent" : "bg-cream/25"}`} />
              {chip.label}
            </motion.span>
          );
        })}
      </div>

      {/* Animated ECG / pulse line */}
      <div className="relative h-10 w-full flex items-center">
        <svg viewBox="0 0 360 40" className="w-full h-full" fill="none" aria-hidden="true">
          <line x1="0" y1="20" x2="360" y2="20" stroke="#F5EFE3" strokeOpacity="0.1" />
          <motion.path
            d="M0 20 H85 L102 20 L118 6 L134 34 L150 10 L166 26 L182 20 H244 L260 11 L274 27 L288 20 H360"
            stroke="#00A896"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0.15, opacity: 0.5 }}
            animate={{ pathLength: phase >= 2 ? 1 : 0.45, opacity: 1 }}
            transition={{ duration: 0.75, ease: "easeInOut" }}
          />
        </svg>
      </div>

      {/* Status or sliding result card */}
      <div className="min-h-[68px] flex items-end">
        <AnimatePresence mode="wait">
          {showResult ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="w-full rounded-xl border border-accent/55 bg-[#171717] px-3.5 py-2.5 flex items-center justify-between gap-2"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  Priority: Moderate
                </div>
                <div className="font-sans text-xs sm:text-sm font-semibold text-cream mt-0.5">
                  Doctor consultation recommended
                </div>
              </div>
              <span className="h-7 w-7 rounded-full bg-teal/20 border border-teal/50 text-teal flex items-center justify-center shrink-0">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full rounded-xl border border-line bg-[#151515] px-3.5 py-3 flex items-center justify-between font-mono text-xs text-cream-muted"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                Analyzing symptoms…
              </span>
              <span className="text-teal">AI</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ---------------- 03 GEOVISION ---------------- */
const GeovisionLive = ({ isHovered }) => {
  const { ref, phase, reducedMotion } = useLoopPhase(6, 900, isHovered);

  const pins = [
    { cx: 74, cy: 62, color: "#FF5A1F", step: 1 },
    { cx: 132, cy: 88, color: "#FFC93C", step: 1 },
    { cx: 186, cy: 112, color: "#00A896", step: 2 },
    { cx: 158, cy: 42, color: "#F5EFE3", step: 3 },
    { cx: 52, cy: 122, color: "#00C2A8", step: 3 },
  ];

  const bars = [
    { label: "Population", pct: 84, color: "bg-accent", step: 1 },
    { label: "Roads", pct: 72, color: "bg-teal", step: 2 },
    { label: "Competition", pct: 58, color: "bg-cream/80", step: 3 },
  ];

  return (
    <div
      ref={ref}
      className="relative h-full w-full p-3 sm:p-4 grid grid-cols-12 gap-2.5 sm:gap-3 items-center"
      role="img"
      aria-label="Geovision live map preview with location pins dropping in, orange and teal heat zones pulsing, a scanning sweep, and animated site-scoring bars for Population, Roads, and Competition"
    >
      {/* Map canvas */}
      <div className="col-span-7 relative h-full rounded-xl border border-line/80 bg-[#0E0E0E] overflow-hidden">
        <svg viewBox="0 0 240 160" className="h-full w-full" fill="none" aria-hidden="true">
          {/* Subtle city block rectangles */}
          <rect x="16" y="18" width="38" height="26" rx="3" fill="#F5EFE3" fillOpacity="0.045" />
          <rect x="64" y="20" width="44" height="24" rx="3" fill="#F5EFE3" fillOpacity="0.04" />
          <rect x="168" y="16" width="52" height="30" rx="3" fill="#F5EFE3" fillOpacity="0.045" />
          <rect x="18" y="88" width="36" height="48" rx="3" fill="#F5EFE3" fillOpacity="0.04" />
          <rect x="116" y="122" width="46" height="26" rx="3" fill="#F5EFE3" fillOpacity="0.045" />

          {/* Heat zones — filling left, center, and right */}
          <motion.circle
            cx="74"
            cy="62"
            r="44"
            fill="#FF5A1F"
            animate={{ fillOpacity: phase >= 1 ? [0.16, 0.28, 0.18] : 0.08 }}
            transition={{ duration: 2.2, repeat: reducedMotion ? 0 : Infinity }}
          />
          <motion.circle
            cx="132"
            cy="88"
            r="40"
            fill="#FFC93C"
            animate={{ fillOpacity: phase >= 1 ? [0.1, 0.2, 0.12] : 0.05 }}
            transition={{ duration: 2.6, repeat: reducedMotion ? 0 : Infinity }}
          />
          <motion.circle
            cx="186"
            cy="112"
            r="46"
            fill="#00A896"
            animate={{ fillOpacity: phase >= 2 ? [0.16, 0.28, 0.18] : 0.08 }}
            transition={{ duration: 2.4, repeat: reducedMotion ? 0 : Infinity }}
          />

          {/* Dense road network */}
          <path d="M0 118 Q75 90 145 104 T240 60" stroke="#F5EFE3" strokeOpacity="0.32" strokeWidth="2" />
          <path d="M0 44 Q80 62 155 46 T240 34" stroke="#F5EFE3" strokeOpacity="0.22" strokeWidth="1.4" />
          <path d="M36 0 L108 160" stroke="#F5EFE3" strokeOpacity="0.2" strokeWidth="1.5" />
          <path d="M104 0 L86 160" stroke="#F5EFE3" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="4 4" />
          <path d="M168 0 L144 160" stroke="#F5EFE3" strokeOpacity="0.22" strokeWidth="1.6" />
          <path d="M214 0 L194 160" stroke="#F5EFE3" strokeOpacity="0.15" strokeWidth="1.2" />
          <path d="M0 84 H240" stroke="#F5EFE3" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="3 5" />

          {/* Dropping location pins with ripples */}
          {pins.map((pin, idx) => {
            const visible = phase >= pin.step;
            return (
              <g key={idx}>
                {visible && (
                  <>
                    <motion.circle
                      cx={pin.cx}
                      cy={pin.cy}
                      r="7"
                      stroke={pin.color}
                      strokeWidth="1.4"
                      initial={{ scale: 0.8, opacity: 0.9 }}
                      animate={{ scale: 2.4, opacity: 0 }}
                      transition={{ duration: 1.5, repeat: reducedMotion ? 0 : Infinity }}
                      style={{ originX: `${pin.cx}px`, originY: `${pin.cy}px` }}
                    />
                    <circle cx={pin.cx} cy={pin.cy} r="6.5" fill={pin.color} stroke="#0A0A0A" strokeWidth="1.8" />
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* Scanning sweep */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-teal/25 to-transparent"
            animate={{ x: ["-40px", "260px"] }}
            transition={{ duration: isHovered ? 2.4 : 3.4, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>

      {/* Site scoring bars panel (no fake numeric score) */}
      <div className="col-span-5 rounded-xl border border-line bg-[#161616] p-3 flex flex-col gap-2.5">
        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal">
          Site Scoring
        </div>
        {bars.map((bar) => (
          <div key={bar.label} className="flex flex-col gap-1">
            <span className="font-mono text-[10px] text-cream-muted">{bar.label}</span>
            <div className="h-1.5 w-full rounded-full bg-bg overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${bar.color}`}
                animate={{ width: phase >= bar.step ? `${bar.pct}%` : "10%" }}
                transition={{ duration: 0.55, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 04 PROJEXLY ---------------- */
const ProjexlyLive = ({ isHovered }) => {
  const { ref, phase } = useLoopPhase(6, 900, isHovered);
  const showProposal = phase >= 2;
  const hired = phase >= 4;

  return (
    <div
      ref={ref}
      className="relative h-full w-full p-3.5 sm:p-4 flex flex-col justify-between gap-2.5"
      role="img"
      aria-label="Projexly live marketplace preview showing a project brief card, freelancer cards sliding in, a New proposal received notification, pulsing Hire button, and Freelancer hired confirmation toast"
    >
      {/* Top Brief Card + Notification pill */}
      <div className="rounded-xl border border-line bg-[#181818] px-3 py-2 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-teal">
            Project Brief
          </div>
          <div className="font-display text-base sm:text-lg uppercase tracking-wide text-cream truncate leading-tight">
            Web App MVP Build
          </div>
        </div>
        <AnimatePresence>
          {showProposal && !hired && (
            <motion.span
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="shrink-0 rounded-full border border-accent/55 bg-accent/18 px-2.5 py-0.5 font-mono text-[9px] text-accent whitespace-nowrap"
            >
              New proposal received
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Freelancer Cards */}
      <div className="grid grid-cols-2 gap-2.5">
        {[
          { initials: "AS", name: "Dev Lead", tag: "React · TS", color: "bg-accent", step: 1 },
          { initials: "RK", name: "UI Builder", tag: "Node · UI", color: "bg-teal", step: 2 },
        ].map((f, idx) => (
          <motion.div
            key={f.initials}
            animate={{
              opacity: phase >= f.step ? 1 : 0.35,
              y: phase >= f.step ? 0 : 8,
            }}
            transition={{ duration: 0.35 }}
            className="rounded-xl border border-line bg-[#161616] p-2.5 flex flex-col gap-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className={`h-6 w-6 rounded-full ${f.color} text-bg font-mono text-[10px] font-bold flex items-center justify-center shrink-0`}>
                {f.initials}
              </span>
              <div className="min-w-0">
                <div className="font-sans text-xs font-semibold text-cream truncate leading-tight">
                  {f.name}
                </div>
                <div className="font-mono text-[10px] text-cream-muted truncate">
                  {f.tag}
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <motion.span
                animate={
                  idx === 0 && phase === 3
                    ? { scale: [1, 1.12, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.55, repeat: idx === 0 && phase === 3 ? Infinity : 0 }}
                className={`rounded-full px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${
                  idx === 0 && hired
                    ? "bg-teal text-bg"
                    : "bg-accent text-bg"
                }`}
              >
                {idx === 0 && hired ? "Hired ✓" : "Hire"}
              </motion.span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Confirmation Toast */}
      <div className="h-6 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {hired ? (
            <motion.div
              key="toast"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="rounded-full border border-teal/55 bg-teal/15 px-3.5 py-0.5 font-mono text-[10px] text-teal"
            >
              Freelancer hired ✓
            </motion.div>
          ) : (
            <motion.span
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream-subtle"
            >
              Matching proposals…
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ---------------- 05 SMARTCARD AI OCR ---------------- */
const SmartCardOcrLive = ({ isHovered }) => {
  const { ref, phase, reducedMotion } = useLoopPhase(6, 900, isHovered);

  const fields = [
    { label: "Name", step: 1 },
    { label: "ID", step: 2 },
    { label: "Valid", step: 3 },
  ];
  const complete = phase >= 4;

  return (
    <div
      ref={ref}
      className="relative h-full w-full p-3.5 sm:p-4 flex flex-col justify-between gap-2"
      role="img"
      aria-label="SmartCard AI OCR live scan preview with glowing scan line sweeping over a smart card and extracted Name, ID, and Valid rows completing with Extraction complete"
    >
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-3.5 items-center">
        {/* Card inside orange scan corners — brighter & fuller */}
        <div className="col-span-6 relative p-2">
          <span className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-accent" aria-hidden="true" />
          <span className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-accent" aria-hidden="true" />
          <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-accent" aria-hidden="true" />
          <span className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-accent" aria-hidden="true" />

          <div className="relative w-full aspect-[1.52/1] rounded-lg border border-cream/45 bg-gradient-to-br from-[#232323] to-[#1A1A1A] p-3 flex flex-col justify-between overflow-hidden shadow-[0_8px_24px_-12px_rgba(255,90,31,0.35)]">
            <div className="flex items-center justify-between">
              <span className="h-4 w-6 rounded-sm border border-teal bg-teal/30" />
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-cream/85">
                ID CARD
              </span>
            </div>

            <div className="space-y-2">
              <div className={`h-2 w-4/5 rounded-full transition-colors duration-300 ${phase >= 1 ? "bg-teal" : "bg-cream/55"}`} />
              <div className={`h-2 w-3/5 rounded-full transition-colors duration-300 ${phase >= 2 ? "bg-accent" : "bg-cream/40"}`} />
              <div className={`h-2 w-3/4 rounded-full transition-colors duration-300 ${phase >= 3 ? "bg-teal/90" : "bg-cream/35"}`} />
            </div>

            {/* Repeated glowing scan line */}
            {!reducedMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 h-[2.5px] bg-accent shadow-[0_0_14px_rgba(255,90,31,0.95)]"
                animate={{ top: ["6%", "92%", "6%"] }}
                transition={{ duration: isHovered ? 1.8 : 2.6, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </div>
        </div>

        {/* Extracted field rows — brighter & higher contrast */}
        <div className="col-span-6 flex flex-col gap-2">
          {fields.map((field) => {
            const done = phase >= field.step;
            return (
              <motion.div
                key={field.label}
                animate={{
                  opacity: done ? 1 : 0.65,
                  x: done ? 0 : 4,
                }}
                transition={{ duration: 0.3 }}
                className={`rounded-lg border px-3 py-2 flex items-center justify-between ${
                  done
                    ? "border-teal/65 bg-[#192927]"
                    : "border-cream/25 bg-[#1D1D1D]"
                }`}
              >
                <span className="font-mono text-xs font-semibold text-cream">
                  {field.label}
                </span>
                {done ? (
                  <span className="text-[#4AF2D8] font-mono text-xs font-bold">✓</span>
                ) : (
                  <span className="text-cream-muted font-mono text-[10px]">…</span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom completion status */}
      <div className="rounded-lg border border-line/80 bg-[#151515] px-3 py-1.5 flex items-center justify-between font-mono text-[10px] sm:text-[11px]">
        <span className={complete ? "text-teal" : "text-cream-muted"}>
          {complete ? "Extraction complete" : "Scanning smart card…"}
        </span>
        <span className="text-accent">OCR</span>
      </div>
    </div>
  );
};

/* ---------------- SHARED MINI BROWSER FRAME ---------------- */
const ProjectVisual = ({ id, number, title, categoryLabel, href }) => {
  const [isHovered, setIsHovered] = useState(false);

  const renderContent = () => {
    switch (id) {
      case "mactend":
        return <MacTendLive isHovered={isHovered} />;
      case "ai-triage":
        return <AiTriageLive isHovered={isHovered} />;
      case "geovision":
        return <GeovisionLive isHovered={isHovered} />;
      case "projexly":
        return <ProjexlyLive isHovered={isHovered} />;
      case "smartcard-ai-ocr":
        return <SmartCardOcrLive isHovered={isHovered} />;
      default:
        return null;
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${title} project`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex flex-col h-full w-full bg-[#111111] editorial-grid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
    >
      {/* Mini browser / app window top bar */}
      <div className="relative z-10 h-8 shrink-0 px-3 border-b border-line bg-[#151515]/95 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-accent/90" />
            <span className="h-2 w-2 rounded-full bg-cream/30" />
            <span className="h-2 w-2 rounded-full bg-teal/90" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream-muted truncate">
            {number} // {title}
          </span>
        </div>

        <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
          LIVE PREVIEW
        </span>
      </div>

      {/* Animated live preview viewport */}
      <div className="relative flex-1 min-h-0 overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        {renderContent()}

        {/* Subtle category pill in bottom-right only on desktop corner? Keep top bar clean */}
        <span className="sr-only">{categoryLabel}</span>
      </div>

      {/* Desktop hover overlay pill: "View Project ↗" */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:flex items-center justify-center absolute inset-0 top-8 bg-bg/40 backdrop-blur-[1.5px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-accent text-bg px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] shadow-lg translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
          <span>View Project</span>
          <span>↗</span>
        </span>
      </div>
    </a>
  );
};

export default ProjectVisual;
