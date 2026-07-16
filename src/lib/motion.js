/**
 * motion.js — Centralized motion configuration for the portfolio.
 * All easing curves, durations, spring configs, and variant factories.
 * Every component imports from here to ensure a cohesive feel.
 */

/* ── Easing curves (matching CSS custom properties) ── */
export const ease = {
  soft: [0.2, 0.8, 0.2, 1],
  slow: [0.16, 1, 0.3, 1],
};

/* ── Spring presets ── */
export const spring = {
  gentle: { type: "spring", stiffness: 100, damping: 22, mass: 0.8 },
  snappy: { type: "spring", stiffness: 300, damping: 25 },
  float: { type: "spring", stiffness: 80, damping: 20 },
  parallax: { type: "spring", stiffness: 50, damping: 30 },
};

/* ── Duration presets (seconds) ── */
export const duration = {
  fast: 0.4,
  normal: 0.65,
  slow: 0.85,
};

/* ── Variant factories ── */

/**
 * Fade-in with directional movement.
 * @param {"up"|"down"|"left"|"right"} direction
 * @param {number} distance - pixels to travel
 * @param {boolean} scale - include scale animation
 */
export const fadeInVariants = (
  direction = "up",
  distance = 30,
  scale = false,
) => ({
  hidden: {
    opacity: 0,
    y: direction === "up" ? distance : direction === "down" ? -distance : 0,
    x: direction === "left" ? -distance : direction === "right" ? distance : 0,
    ...(scale && { scale: 0.96 }),
  },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    ...(scale && { scale: 1 }),
  },
});

/**
 * Container variants for staggered children.
 * Children must use matching "hidden"/"visible" variant names.
 */
export const staggerContainer = (staggerAmount = 0.1, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerAmount,
      delayChildren,
    },
  },
});

/**
 * Child item variants for stagger containers.
 */
export const staggerItem = (direction = "up", distance = 24) => ({
  hidden: {
    opacity: 0,
    y: direction === "up" ? distance : 0,
    x:
      direction === "left" ? -distance : direction === "right" ? distance : 0,
  },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
  },
});
