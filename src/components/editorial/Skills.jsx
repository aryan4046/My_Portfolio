import { SKILLS_GROUPS } from "../../data/portfolio";
import Reveal from "./Reveal";
import SignalLine from "./SignalLine";

const ACCENT_MAP = {
  teal: {
    dot: "bg-teal",
    text: "text-teal",
    border: "hover:border-teal/60",
    pillHover: "hover:border-teal/60 hover:text-teal",
  },
  accent: {
    dot: "bg-accent",
    text: "text-accent",
    border: "hover:border-accent/60",
    pillHover: "hover:border-accent/60 hover:text-accent",
  },
  cream: {
    dot: "bg-cream",
    text: "text-cream",
    border: "hover:border-cream/40",
    pillHover: "hover:border-cream/50 hover:text-cream",
  },
};

const Skills = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SignalLine label="02 / CAPABILITIES" phase="teal" className="mb-10" />

        <Reveal className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal mb-3">
            Sense → Think → Ship
          </p>
          <h2
            id="skills-heading"
            className="display-tight text-cream text-[clamp(2.8rem,7vw,5.4rem)]"
          >
            STACK &amp; SKILLS
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {SKILLS_GROUPS.map((group, idx) => {
            const style = ACCENT_MAP[group.accent];
            const spanClass =
              group.id === "ship" ? "lg:col-span-6" : "lg:col-span-3";

            return (
              <Reveal
                key={group.id}
                delay={idx * 0.1}
                y={22}
                className={`${spanClass} h-full rounded-2xl border border-line bg-surface p-6 sm:p-7 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 ${style.border}`}
              >
                <div className="flex items-start justify-between gap-4 border-b border-line/70 pb-5">
                  <div>
                    <span
                      className={`font-mono text-xs uppercase tracking-[0.18em] ${style.text}`}
                    >
                      {group.index} // {group.title}
                    </span>
                    <h3 className="font-display text-3xl uppercase tracking-wide text-cream mt-1">
                      {group.title}
                    </h3>
                    <p className="font-sans text-sm text-cream-muted mt-1">
                      {group.subtitle}
                    </p>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 rounded-full shrink-0 mt-1.5 ${style.dot}`}
                    aria-hidden="true"
                  />
                </div>

                <ul
                  className="flex flex-wrap content-start gap-2.5 flex-1"
                  aria-label={`${group.title} skills`}
                >
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-full border border-line bg-bg px-4 py-2 font-mono text-xs sm:text-[13px] text-cream transition-all duration-200 hover:-translate-y-0.5 ${style.pillHover}`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-line/60 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-cream-subtle">
                  <span>{group.skills.length} Skills</span>
                  <span className={style.text}>{group.title} Layer</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
