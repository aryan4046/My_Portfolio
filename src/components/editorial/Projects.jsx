import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECT_FILTERS, PROJECTS } from "../../data/portfolio";
import ProjectVisual from "./ProjectVisual";
import Reveal, { EDITORIAL_EASE } from "./Reveal";
import SignalLine from "./SignalLine";

const CATEGORY_STYLES = {
  sense: "border-teal/50 text-teal bg-teal/10",
  think: "border-accent/50 text-accent bg-accent/10",
  ship: "border-cream/35 text-cream bg-cream/10",
};

const ProjectCard = ({ project, featuredWide = false, index = 0 }) => {
  const isProjexly = project.id === "projexly" && Boolean(project.githubUrl);

  const handleCardClick = (e) => {
    if (!isProjexly) return;
    if (e.target.closest("a, button")) return;
    window.open(project.githubUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96, filter: "blur(5px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.94, filter: "blur(4px)" }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.08, 0.32),
        ease: EDITORIAL_EASE,
        layout: { type: "spring", stiffness: 280, damping: 30 },
      }}
      whileHover={{ y: -6 }}
      onClick={isProjexly ? handleCardClick : undefined}
      className={`group flex flex-col ${
        featuredWide ? "md:col-span-2 md:grid md:grid-cols-12" : ""
      } ${
        isProjexly ? "cursor-pointer" : ""
      } rounded-2xl border border-line bg-surface overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-accent/70 hover:shadow-[0_18px_46px_-22px_rgba(255,90,31,0.5)]`}
    >
      {/* Visual container — consistent 16:10 live animated preview inside mini window chrome */}
      <div
        className={`relative w-full aspect-[16/10] overflow-hidden bg-[#111111] border-b border-line ${
          featuredWide ? "md:col-span-6 md:border-b-0 md:border-r" : ""
        }`}
      >
        <ProjectVisual
          id={project.id}
          number={project.number}
          title={project.title}
          categoryLabel={project.categoryLabel}
          href={isProjexly ? project.githubUrl : project.liveUrl || project.githubUrl}
        />
      </div>

      {/* Content */}
      <div
        className={`flex flex-col flex-1 p-6 sm:p-7 gap-4 ${
          featuredWide ? "md:col-span-6 md:justify-between md:p-8" : ""
        }`}
      >
        <div className="flex flex-col gap-3">
          {/* Pinned on GitHub + Category pill */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {project.pinnedLabel && (
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cream-subtle">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>{project.pinnedLabel}</span>
              </div>
            )}
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                CATEGORY_STYLES[project.category]
              }`}
            >
              {project.categoryLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-cream group-hover:text-accent transition-colors leading-tight">
              {isProjexly ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-visible:outline-none focus-visible:underline"
                >
                  {project.title}
                </a>
              ) : (
                project.title
              )}
            </h3>
            {project.badge && (
              <motion.span
                initial={{ scale: 0.92 }}
                whileInView={{ scale: [0.96, 1.07, 1] }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.75, delay: 0.25, ease: EDITORIAL_EASE }}
                className="badge-pulse-once inline-flex items-center gap-1.5 rounded-full border border-teal/50 bg-teal/15 px-3 py-1 font-mono text-[11px] font-medium text-teal whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
                {project.badge}
              </motion.span>
            )}
          </div>

          <p className="font-sans text-sm sm:text-[15px] text-cream-muted leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="flex flex-col gap-4 mt-auto">
          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line bg-bg/70 px-3 py-1 font-mono text-[11px] text-cream/85 transition-colors duration-200 group-hover:border-cream/25"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action — always visible on mobile, slides subtly on desktop hover */}
          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-line/70 md:transition-transform md:duration-300 md:group-hover:translate-x-1">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sweep group/btn inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-cream transition-all duration-200 hover:border-accent hover:text-bg hover:scale-[1.03]"
                >
                  <span>GitHub</span>
                  <span
                    className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="group/btn inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-bg transition-all duration-200 hover:bg-cream hover:scale-[1.03]"
                >
                  <span>Live Demo</span>
                  <span
                    className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="work"
      aria-labelledby="projects-heading"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SignalLine label="01 / SELECTED WORK" phase="accent" className="mb-10" />

        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent mb-3">
              Pinned on GitHub · {PROJECTS.length} Projects (01—05)
            </p>
            <h2
              id="projects-heading"
              className="display-tight text-cream text-[clamp(2.8rem,7.5vw,5.8rem)]"
            >
              SYSTEMS THAT WORK
            </h2>
          </div>

          {/* Sliding filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? "border-accent text-bg font-semibold"
                      : "bg-surface border-line text-cream-muted hover:border-cream/40 hover:text-cream"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent -z-0"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Animated Projects Grid — keyed per filter so single-card views sit directly under filters with zero gap */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
            aria-live="polite"
          >
            {visibleProjects.map((project, idx) => {
              const isOddLast =
                visibleProjects.length % 2 === 1 &&
                idx === visibleProjects.length - 1;
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  featuredWide={isOddLast}
                  index={idx}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
