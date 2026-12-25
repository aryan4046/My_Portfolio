import { ABOUT } from "../../data/portfolio";
import Reveal from "./Reveal";
import SignalLine from "./SignalLine";

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SignalLine label="03 / ABOUT &amp; JOURNEY" phase="accent" className="mb-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left column: Heading, bio, education stack */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent mb-3">
                Background
              </p>
              <h2
                id="about-heading"
                className="display-tight text-cream text-[clamp(2.5rem,5.8vw,4.2rem)] leading-[0.95]"
              >
                {ABOUT.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="font-sans text-base text-cream-muted leading-relaxed">
                {ABOUT.bio}
              </p>
            </Reveal>

            {/* Education card */}
            <Reveal
              delay={0.14}
              className="rounded-2xl border border-line bg-surface p-6 mt-2 transition-colors duration-300 hover:border-teal/50"
            >
              <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-line/70">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal">
                  Education
                </span>
                <span className="h-2 w-2 rounded-full bg-teal node-pulse-teal" aria-hidden="true" />
              </div>

              <div className="flex flex-col divide-y divide-line/60">
                {ABOUT.education.map((edu, idx) => (
                  <div
                    key={edu.degree}
                    className={`${idx === 0 ? "pb-4" : idx === ABOUT.education.length - 1 ? "pt-4" : "py-4"}`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide text-cream leading-snug">
                        {edu.degree}
                      </h3>
                    </div>
                    <p className="font-sans text-sm text-cream-muted mt-1">
                      {edu.institution}
                    </p>
                    <p className="font-mono text-xs text-cream-subtle mt-1">
                      {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right column: Highlights timeline */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <Reveal className="flex items-center gap-3 mb-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Highlights
              </span>
              <div className="h-px flex-1 bg-line" aria-hidden="true" />
            </Reveal>

            {ABOUT.highlights.map((item, idx) => (
              <Reveal
                key={item.index}
                delay={idx * 0.09}
                y={18}
                className="group rounded-2xl border border-line bg-surface/80 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 hover:border-accent/55 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="font-mono text-sm font-semibold text-accent shrink-0 pt-0.5">
                  {item.index}
                </span>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="font-display text-2xl uppercase tracking-wide text-cream group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <span className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream-muted">
                      {item.tag}
                    </span>
                  </div>
                  <p className="font-sans text-sm sm:text-[15px] text-cream-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Certifications block */}
        <div
          id="certifications"
          className="mt-16 pt-12 border-t border-line"
        >
          <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal mb-2">
                Verified Learning · 01—05
              </p>
              <h3 className="display-tight text-cream text-[clamp(2rem,4.8vw,3.4rem)]">
                CERTIFICATIONS
              </h3>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {ABOUT.certifications.map((cert, idx) => (
              <Reveal
                key={`${cert.title}-${cert.year}`}
                delay={idx * 0.08}
                y={18}
                className="group rounded-2xl border border-line bg-surface p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-teal/55 hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-semibold text-teal">
                      {cert.index}
                    </span>
                    <span className="rounded-full border border-line bg-bg px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cream-subtle">
                      {cert.year}
                    </span>
                  </div>

                  <h4 className="font-sans text-base sm:text-[17px] font-semibold text-cream leading-snug group-hover:text-accent transition-colors">
                    {cert.title}
                  </h4>
                  <p className="font-mono text-xs text-cream-muted mt-1.5">
                    {cert.issuer}
                  </p>
                </div>

                {cert.detail && (
                  <div className="pt-3 border-t border-line/60">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {cert.detail}
                    </span>
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
