const SignalLine = ({ label = "", phase = "accent", className = "" }) => {
  const isTeal = phase === "teal";
  const dotClass = isTeal
    ? "bg-teal node-pulse-teal"
    : "bg-accent node-pulse-orange";
  const textClass = isTeal ? "text-teal" : "text-accent";

  return (
    <div
      className={`relative flex items-center gap-3 w-full select-none ${className}`}
      aria-hidden="true"
    >
      <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${dotClass}`} />
      <div className="h-px flex-1 bg-gradient-to-r from-cream/30 via-cream/10 to-transparent" />
      {label && (
        <span
          className={`font-mono text-[11px] tracking-[0.2em] uppercase shrink-0 ${textClass}`}
        >
          {label}
        </span>
      )}
      <div className="h-px w-10 sm:w-20 bg-cream/15" />
      <span className="h-1.5 w-1.5 rounded-full border border-cream/35 shrink-0" />
    </div>
  );
};

export default SignalLine;
