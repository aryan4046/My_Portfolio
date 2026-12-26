import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, PROFILE } from "../../data/portfolio";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const firstSection = document.getElementById(NAV_LINKS[0]?.id);
      if (firstSection && firstSection.getBoundingClientRect().top > window.innerHeight * 0.45) {
        setActiveId("");
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        const lastId = NAV_LINKS[NAV_LINKS.length - 1]?.id;
        if (lastId) setActiveId(lastId);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy to highlight active section link in orange
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const visibleIds = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        });

        if (visibleIds.size > 0) {
          const active = sectionIds.find((id) => visibleIds.has(id));
          if (active) setActiveId(active);
          return;
        }

        const firstEl = elements[0];
        if (firstEl && firstEl.getBoundingClientRect().top > window.innerHeight * 0.45) {
          setActiveId("");
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-xl border-b border-line shadow-[0_10px_30px_-20px_rgba(0,0,0,0.8)]"
          : "bg-bg/65 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4"
      >
        {/* Brand */}
        <a
          href="#top"
          onClick={() => setActiveId("")}
          className="inline-flex items-center gap-2.5 group whitespace-nowrap shrink-0"
          aria-label={`${PROFILE.name} — Back to top`}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-accent node-pulse-orange transition-transform duration-300 group-hover:scale-125" />
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-[0.16em] text-cream uppercase">
            {PROFILE.shortName}
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative py-1.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                  isActive ? "text-accent" : "text-cream-muted hover:text-cream"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-accent rounded-full"
                  />
                )}
              </a>
            );
          })}

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sweep group inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream text-bg px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-200 hover:border-accent hover:text-bg hover:scale-[1.02] whitespace-nowrap"
          >
            <span>Resume</span>
            <span
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex items-center justify-center rounded-full border border-line bg-surface px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cream hover:border-accent/60 transition-colors"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Animated mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-line bg-bg/98 backdrop-blur-lg"
          >
            <div className="px-5 py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between py-3 border-b border-line/60 font-mono text-sm uppercase tracking-[0.14em] transition-colors ${
                    activeId === link.id ? "text-accent" : "text-cream hover:text-accent"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-cream-subtle text-xs">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-accent text-bg px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] hover:bg-cream transition-colors"
              >
                <span>Download Resume</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
