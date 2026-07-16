/**
 * ParallaxGlow — Mouse-follow parallax effect for background elements.
 * Uses useMotionValue + useSpring + useTransform for smooth cursor tracking.
 */
import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

/**
 * Hook that provides mouse-tracking spring values for parallax effects.
 * Returns { x, y } normalized to roughly [-1, 1] range with spring smoothing.
 */
export function useMouseParallax(intensity = 1) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const reduceMotion = useReducedMotion();

  const springConfig = { stiffness: 50, damping: 30, mass: 1 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (reduceMotion) return;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      // Normalize to [-1, 1] then scale by intensity
      mouseX.set(((clientX / innerWidth) - 0.5) * 2 * intensity);
      mouseY.set(((clientY / innerHeight) - 0.5) * 2 * intensity);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, intensity, reduceMotion]);

  return { x, y };
}

/**
 * ParallaxGlow — A div that offsets by cursor position × factor.
 * @param {number} factor - Multiplier for parallax intensity (px of travel)
 * @param {MotionValue} mouseX - x spring from useMouseParallax
 * @param {MotionValue} mouseY - y spring from useMouseParallax
 */
export default function ParallaxGlow({
  factor = 30,
  className = "",
  style,
  children,
  mouseX,
  mouseY,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  const translateX = useTransform(mouseX, (v) =>
    reduceMotion ? 0 : v * factor,
  );
  const translateY = useTransform(mouseY, (v) =>
    reduceMotion ? 0 : v * factor,
  );

  return (
    <motion.div
      className={className}
      style={{
        ...style,
        x: translateX,
        y: translateY,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
