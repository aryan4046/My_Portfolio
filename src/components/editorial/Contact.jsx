import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACT, LINKEDIN_URL } from "../../data/portfolio";
import Reveal from "./Reveal";
import SignalLine from "./SignalLine";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative editorial-grid py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SignalLine label="04 / SIGNAL ENDPOINT" phase="teal" className="mb-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left: Big CTA heading */}
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4">
              {CONTACT.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="display-tight text-cream text-[clamp(3rem,8vw,6.2rem)]"
            >
              LET&apos;S BUILD
              <br />
              SOMETHING <span className="text-accent">REAL.</span>
            </h2>
            <p className="mt-5 font-sans text-base sm:text-lg text-cream-muted max-w-xl leading-relaxed">
              {CONTACT.description}
            </p>

            {/* Primary Email + animated Copy Email button */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${CONTACT.email}`}
                className="btn-sweep inline-flex items-center gap-2 rounded-full bg-cream text-bg px-5 py-3 font-mono text-xs sm:text-sm font-semibold transition-all duration-200 hover:scale-[1.03] hover:text-bg break-all sm:break-normal"
              >
                <span>{CONTACT.email}</span>
              </a>

              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.03 }}
                aria-live="polite"
                className={`inline-flex items-center justify-center gap-2 min-w-[148px] rounded-full border px-5 py-3 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ${
                  copied
                    ? "border-teal bg-teal text-bg shadow-[0_0_24px_-6px_rgba(0,168,150,0.75)]"
                    : "border-cream/35 bg-surface text-cream hover:border-accent hover:text-accent"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 6, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.9 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <span>Copied</span>
                      <span aria-hidden="true">✓</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-2"
                    >
                      <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                      <span>Copy Email</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </Reveal>

          {/* Right: Social & Location Card */}
          <Reveal
            delay={0.12}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7 flex flex-col divide-y divide-line/70 transition-colors duration-300 hover:border-accent/45">
              <div className="flex items-center justify-between py-4 first:pt-0">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-cream-subtle">
                  Location
                </span>
                <span className="font-sans text-sm sm:text-base text-cream font-medium">
                  {CONTACT.location}
                </span>
              </div>

              <a
                href={CONTACT.phoneHref}
                className="flex items-center justify-between py-4 group"
              >
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-cream-subtle">
                  Phone
                </span>
                <span className="font-sans text-sm sm:text-base text-cream group-hover:text-teal transition-colors inline-flex items-center gap-1.5 whitespace-nowrap">
                  {CONTACT.phone}
                  <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">↗</span>
                </span>
              </a>

              <a
                href={CONTACT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 group"
              >
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-cream-subtle">
                  GitHub
                </span>
                <span className="font-sans text-sm sm:text-base text-cream group-hover:text-accent transition-colors inline-flex items-center gap-1.5">
                  @aryan4046
                  <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">↗</span>
                </span>
              </a>

              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 group"
              >
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-cream-subtle">
                  Instagram
                </span>
                <span className="font-sans text-sm sm:text-base text-cream group-hover:text-accent transition-colors inline-flex items-center gap-1.5">
                  @aryan_ptl_03
                  <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">↗</span>
                </span>
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 group"
              >
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-cream-subtle">
                  LinkedIn
                </span>
                <span className="font-sans text-sm sm:text-base text-cream group-hover:text-teal transition-colors inline-flex items-center gap-1.5">
                  in/aryansamani
                  <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">↗</span>
                </span>
              </a>

              <a
                href={CONTACT.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 last:pb-0 group"
              >
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-cream-subtle">
                  Resume
                </span>
                <span className="font-sans text-sm sm:text-base text-cream group-hover:text-accent transition-colors inline-flex items-center gap-1.5">
                  View PDF
                  <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">↗</span>
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
