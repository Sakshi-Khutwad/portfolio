/**
 * Skills – Full skills section: heading, grid of cards, and tech marquee.
 * Uses Framer Motion stagger for cascading card entrance.
 */
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import SkillCard from "./SkillCard";
import Marquee from "./Marquee";
import { skillCategories, allTechs } from "../data/skillsData";
import FadeIn from "./motion/FadeIn";
import { staggerContainer } from "../lib/motion";

export default function Skills() {
  const gridRef = useRef(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.1 });
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="skills-section"
      aria-labelledby="skills-title"
    >
      {/* ── Background grid pattern ── */}
      <div className="skills-grid-bg" aria-hidden="true" />

      {/* ── Gradient glows ── */}
      <div className="skills-glow skills-glow--mint" aria-hidden="true" />
      <div className="skills-glow skills-glow--violet" aria-hidden="true" />

      {/* ── Section header ── */}
      <FadeIn className="skills-header">
        <div className="skills-header__label">
          <span className="skills-heading-mark" aria-hidden="true" />
          <span className="skills-eyebrow">Learnings</span>
        </div>
        <h2 id="skills-title" className="skills-heading">
          Skills
        </h2>
      </FadeIn>

      {/* ── Staggered card grid ── */}
      <motion.div
        ref={gridRef}
        className="skills-grid"
        role="list"
        initial="hidden"
        animate={gridInView ? "visible" : "hidden"}
        variants={staggerContainer(reduceMotion ? 0 : 0.08)}
      >
        {skillCategories.map((category, i) => (
          <SkillCard key={category.id} category={category} index={i} />
        ))}
      </motion.div>

      {/* ── Marquee ── */}
      <FadeIn delay={0.15} distance={20}>
        <Marquee techs={allTechs} />
      </FadeIn>
    </section>
  );
}
