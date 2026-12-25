import { motion } from "framer-motion";
import { MARQUEE_ITEMS, STATEMENT } from "../../data/portfolio";
import { EDITORIAL_EASE } from "./Reveal";

const LINE_ONE = ["BUILT", "WITH", "SIGNALS."];
const LINE_TWO = ["SHIPPED", "FOR", "REAL."];

const Statement = () => {
  const loopItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Design and engineering statement"
      className="relative overflow-hidden border-b border-line bg-surface"
    >
      {/* Accent top hairline */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-accent to-transparent opacity-60"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="font-mono text-xs uppercase tracking-[0.24em] text-accent mb-5"
        >
          {STATEMENT.eyebrow}
        </motion.p>

        {/* Word-by-word scroll reveal with subtle orange highlight sweep */}
        <h2 className="display-tight text-cream text-[clamp(2.8rem,8.5vw,7.2rem)] max-w-5xl mx-auto">
          <span className="inline-flex flex-wrap justify-center gap-x-[0.22em]">
            {LINE_ONE.map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className={word === "SIGNALS." ? "relative inline-block text-accent" : "inline-block"}
              >
                {word}
                {word === "SIGNALS." && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.65, delay: 0.35, ease: EDITORIAL_EASE }}
                    className="absolute left-0 right-0 -bottom-1 h-[4px] origin-left bg-accent/80 rounded-full"
                  />
                )}
              </motion.span>
            ))}
          </span>
          <br />
          <span className="inline-flex flex-wrap justify-center gap-x-[0.22em] mt-1">
            {LINE_TWO.map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: 0.32 + idx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className={word === "REAL." ? "relative inline-block text-teal" : "inline-block"}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h2>
      </div>

      {/* Infinite CSS skills marquee — seamless loop, pauses on hover */}
      <div
        className="marquee-wrap border-t border-line bg-bg py-4 sm:py-5 overflow-hidden"
        aria-hidden="true"
      >
        <div className="marquee-track flex items-center gap-8 sm:gap-10 pr-8 sm:pr-10">
          {loopItems.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 sm:gap-10 font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-cream-muted whitespace-nowrap"
            >
              <span>{item}</span>
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  idx % 3 === 0 ? "bg-accent" : idx % 3 === 1 ? "bg-teal" : "bg-cream/40"
                }`}
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statement;
