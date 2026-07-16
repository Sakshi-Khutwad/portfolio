/**
 * SkillCard – A single glassmorphic skill card with serial number,
 * category title, and technology chips.
 *
 * Renders as a motion.div so it participates in the parent's
 * staggerChildren animation — no wrapper div needed.
 */
import { motion, useReducedMotion } from "framer-motion";
import { ease, staggerItem } from "../lib/motion";

export default function SkillCard({ category, index }) {
  const serial = String(index + 1).padStart(2, "0");
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="skill-card group"
      role="listitem"
      variants={staggerItem("up", reduceMotion ? 0 : 24)}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        ease: ease.soft,
      }}
    >
      {/* ── gradient glow layer (visible on hover) ── */}
      <div
        className="skill-card__glow"
        style={{ background: category.gradient }}
        aria-hidden="true"
      />

      {/* ── Large faded serial number ── */}
      <span className="skill-card__serial" aria-hidden="true">
        {serial}
      </span>

      {/* ── Category title ── */}
      <h3 className="skill-card__title">{category.title}</h3>

      {/* ── Tech chips ── */}
      <div className="skill-card__chips">
        {category.techs.map((tech) => (
          <span className="skill-chip" key={tech.name}>
            <img
              className="skill-chip__icon"
              src={tech.icon}
              alt=""
              width="16"
              height="16"
              loading="lazy"
            />
            <span className="skill-chip__label">{tech.name}</span>
          </span>
        ))}
      </div>
    </motion.div>
  );
}
