import { FOOTER, PROFILE } from "../../data/portfolio";

const Footer = () => {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs tracking-[0.12em] text-cream-muted">
          {FOOTER.copyright}
        </p>

        <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-cream-subtle">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
            {PROFILE.location}
          </span>
          <a
            href="#top"
            className="text-cream-muted hover:text-accent transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
