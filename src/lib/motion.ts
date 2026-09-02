/**
 * Shared Motion Design System
 * Central animation variants and viewport config for consistent motion across the site.
 * Design philosophy: subtle, restrained, human-crafted — never template-like.
 */

// --- EASING CURVES ---
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT_QUART = [0.76, 0, 0.24, 1] as const;
export const EASE_OUT_QUART = [0.25, 1, 0.5, 1] as const;

// --- VIEWPORT CONFIG ---
export const VIEWPORT_ONCE = { once: true, margin: "-60px" } as const;
export const VIEWPORT_ONCE_TIGHT = { once: true, margin: "-30px" } as const;

// --- FADE UP (primary reveal) ---
export const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
  },
};

// --- FADE IN (no movement) ---
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: EASE_OUT_QUART },
  },
};

// --- FADE UP SMALL (subtle, for dense content) ---
export const fadeUpSm = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_OUT_EXPO },
  },
};

// --- SLIDE FROM LEFT ---
export const slideLeft = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
  },
};

// --- SLIDE FROM RIGHT ---
export const slideRight = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
  },
};

// --- SCALE UP (for images, cards that scale in) ---
export const scaleUp = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO },
  },
};

// --- STAGGER CONTAINER (wraps lists/grids) ---
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

// --- STAGGER CONTAINER (faster, tight stagger for small items) ---
export const staggerContainerFast = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.0,
    },
  },
};

// --- STAGGER CONTAINER (slower, for prominent sections) ---
export const staggerContainerSlow = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

// --- CARD HOVER (micro-interaction for cards) ---
export const cardHoverProps = {
  whileHover: { y: -4, transition: { duration: 0.25, ease: EASE_OUT_QUART } },
};

// --- BUTTON HOVER ---
export const buttonHoverProps = {
  whileHover: { scale: 1.025, y: -1, transition: { duration: 0.2, ease: EASE_OUT_QUART } },
  whileTap: { scale: 0.975, transition: { duration: 0.1 } },
};
