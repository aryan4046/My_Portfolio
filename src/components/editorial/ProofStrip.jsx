import { PROOF_STRIP } from "../../data/portfolio";
import Reveal from "./Reveal";

const ProofStrip = () => {
  return (
    <section
      aria-label="Credentials and focus areas"
      className="border-b border-line bg-surface/60"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 sm:py-6">
        <ul className="flex flex-wrap items-center justify-center md:justify-between gap-x-8 gap-y-3 font-mono text-xs sm:text-[13px] uppercase tracking-[0.14em] text-cream">
          {PROOF_STRIP.map((item, idx) => (
            <Reveal
              as="li"
              key={item}
              delay={idx * 0.09}
              y={10}
              duration={0.45}
              className="inline-flex items-center gap-3"
            >
              <span
                className={`h-2 w-2 rounded-full shrink-0 ${
                  idx === 1 ? "bg-teal" : "bg-accent"
                }`}
                aria-hidden="true"
              />
              <span>{item}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProofStrip;
