import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import portrait from "../assets/about/me.png";
import { milestones } from "../data/portfolio";
import MilestoneIcon from "./MilestoneIcon";
import FadeIn from "./motion/FadeIn";
import { ease, staggerContainer, staggerItem } from "../lib/motion";

/* ── Floating glow animation configs ── */
const floatPurple = {
  y: [0, -30, 0],
  x: [0, 15, 0],
  transition: { duration: 10, repeat: Infinity, ease: "easeInOut" },
};

const floatPink = {
  y: [0, 25, 0],
  x: [0, -20, 0],
  transition: { duration: 12, repeat: Infinity, ease: "easeInOut" },
};

const floatMint = {
  y: [0, -20, 0],
  x: [0, 18, 0],
  transition: { duration: 8, repeat: Infinity, ease: "easeInOut" },
};

export default function AboutSection() {
  const milestonesRef = useRef(null);
  const milestonesInView = useInView(milestonesRef, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      {/* ── Floating background glows ── */}
      <div className="about-glow" aria-hidden="true">
        <motion.div
          className="about-glow--purple"
          animate={reduceMotion ? {} : floatPurple}
        />
        <motion.div
          className="about-glow--pink"
          animate={reduceMotion ? {} : floatPink}
        />
        <motion.div
          className="about-glow--mint"
          animate={reduceMotion ? {} : floatMint}
        />
      </div>

      {/* ── Checks background pattern ── */}
      <div className="about-checks" aria-hidden="true" />

      <FadeIn as="h2" id="about-title">About Me</FadeIn>
      <FadeIn as="span" className="about-heading-mark" delay={0.1} distance={10} aria-hidden="true" />

      <div className="about-layout">
        <FadeIn as="figure" direction="left" delay={0.1} className="portrait-block">
          <div>
            <img src={portrait} alt="Sakshi Khutwad" />
          </div>
          <span className="portrait-line" aria-hidden="true" />
          <figcaption className="text-3xl font-bold bg-[linear-gradient(100deg,#7c5cbf_8%,#c9a0dc_48%,#6a9dba_100%)] bg-clip-text text-transparent">
            <span className="bg-[linear-gradient(100deg,#7c5cbf_8%,#b88dd4_45%,#9b7dd4_60%,#6a9dba_100%)] bg-clip-text text-transparent">
              Sakshi Khutwad
            </span>
          </figcaption>
        </FadeIn>

        <FadeIn direction="right" delay={0.2}>
          <div className="about-card">
            <div className="about-intro">
              <h3>
                Building
                <br />
                Tech.
                <br />
                <span>With Purpose.</span>
              </h3>
              <p>
                Computer Science student passionate about building
                intelligent applications, conducting research, and solving
                real-world problems through technology.
              </p>
              <a
                className="about-resume"
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Resume
              </a>
            </div>

            {/* ── Staggered milestones ── */}
            <motion.div
              ref={milestonesRef}
              className="milestones"
              initial="hidden"
              animate={milestonesInView ? "visible" : "hidden"}
              variants={staggerContainer(reduceMotion ? 0 : 0.1, reduceMotion ? 0 : 0.15)}
            >
              {milestones.map((milestone) => (
                <motion.article
                  className="milestone"
                  key={milestone.title}
                  variants={staggerItem("up", reduceMotion ? 0 : 20)}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    ease: ease.soft,
                  }}
                >
                  <span className="milestone-icon">
                    <MilestoneIcon type={milestone.type} />
                  </span>
                  <div>
                    <h4>{milestone.title}</h4>
                    <p>{milestone.description}</p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
