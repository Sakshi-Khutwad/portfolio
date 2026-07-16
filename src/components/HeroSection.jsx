import { motion, useReducedMotion } from "framer-motion";
import { socialCards } from "../data/portfolio";
import SocialCard from "./SocialCard";
import TypingRoles from "./TypingRoles";
import ParallaxGlow, { useMouseParallax } from "./motion/ParallaxGlow";
import { ease } from "../lib/motion";

/* ── Hero entrance choreography ── */
const heroContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: ease.slow },
  },
};

const lineReveal = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 0.7, ease: ease.slow },
  },
};

export default function HeroSection() {
  const { x: mouseX, y: mouseY } = useMouseParallax(1);
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />

      {/* ── Parallax background checks ── */}
      <ParallaxGlow
        factor={reduceMotion ? 0 : -15}
        className="hero-checks hero-checks--left"
        mouseX={mouseX}
        mouseY={mouseY}
        aria-hidden="true"
      />
      <ParallaxGlow
        factor={reduceMotion ? 0 : 12}
        className="hero-checks hero-checks--right"
        mouseX={mouseX}
        mouseY={mouseY}
        aria-hidden="true"
      />

      {/* ── Staggered hero entrance ── */}
      <motion.div
        className="hero-copy"
        variants={heroContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 id="hero-title" variants={heroItem}>
          Hello, I&apos;m <span>Sakshi</span>
        </motion.h1>

        <motion.div variants={heroItem}>
          <TypingRoles />
        </motion.div>

        <motion.div
          className="title-line"
          variants={lineReveal}
          style={{ transformOrigin: "left" }}
          aria-hidden="true"
        />

        <motion.div className="actions" variants={heroItem}>
          <a
            className="button button-primary"
            href="https://drive.google.com/file/d/1_3CtOPylx0Gdisd_yQ0t433DJXUzSpx7/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
          <a className="button button-secondary" href="#projects">
            Explore Projects
          </a>
        </motion.div>
      </motion.div>

      {/* ── Social cards entrance ── */}
      <motion.div
        className="card-stage"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 0.85,
          delay: reduceMotion ? 0 : 0.7,
          ease: ease.soft,
        }}
        aria-label="Profile links"
      >
        {socialCards.map((card, index) => (
          <SocialCard card={card} index={index} key={card.title} />
        ))}
      </motion.div>
    </section>
  );
}
