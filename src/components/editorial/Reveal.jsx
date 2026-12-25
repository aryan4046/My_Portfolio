import { motion } from "framer-motion";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Reusable scroll-reveal wrapper using transform, opacity, and subtle blur-to-sharp.
 * Animates once when entering viewport.
 */
const Reveal = ({
  children,
  delay = 0,
  y = 22,
  duration = 0.6,
  className = "",
  as = "div",
}) => {
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
};

export { EDITORIAL_EASE };
export default Reveal;
