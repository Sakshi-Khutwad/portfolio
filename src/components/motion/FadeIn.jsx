/**
 * FadeIn — Reusable scroll-triggered reveal component.
 * Uses Framer Motion's useInView for performant intersection detection.
 *
 * Props:
 *   as        — HTML tag to render (default "div")
 *   direction — "up" | "down" | "left" | "right"
 *   delay     — seconds before animation starts
 *   duration  — animation length in seconds
 *   distance  — pixels to travel
 *   scale     — include subtle scale animation
 *   once      — reveal only once (true) or on every scroll (false)
 *   threshold — how much element must be visible (0–1)
 */
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ease, duration as dur, fadeInVariants } from "../../lib/motion";

export default function FadeIn({
  children,
  as = "div",
  direction = "up",
  delay = 0,
  duration = dur.slow,
  distance = 30,
  scale = false,
  once = true,
  threshold = 0.15,
  className = "",
  style,
  ...props
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: threshold });
  const reduceMotion = useReducedMotion();

  const variants = fadeInVariants(
    direction,
    reduceMotion ? 0 : distance,
    scale && !reduceMotion,
  );

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: ease.soft,
      }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
