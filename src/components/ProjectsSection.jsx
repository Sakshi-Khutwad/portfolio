import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "../data/portfolio";
import FadeIn from "./motion/FadeIn";

/* ─── Direction helpers ─────────────────────────────────── */
// direction: 1 = next (rise from below), -1 = previous (drop from above)
const makeVariants = (direction, reduceMotion) => ({
  enter: {
    y: reduceMotion ? 0 : direction > 0 ? "104%" : "-104%",
    opacity: 0,
    scale: reduceMotion ? 1 : 0.985,
  },
  center: {
    y: 0,
    opacity: 1,
    scale: 1,
  },
  exit: {
    y: reduceMotion ? 0 : direction > 0 ? "-104%" : "104%",
    opacity: 0,
    scale: reduceMotion ? 1 : 0.985,
  },
});

const springTransition = {
  type: "spring",
  stiffness: 150,
  damping: 28,
  mass: 1.05,
};

/* ─── Single project card ───────────────────────────────── */
function ProjectCard({ project, index }) {
  // Odd index (0-based) → content on right, visual on left (swapped)
  const isSwapped = index % 2 === 1;

  return (
    <article
      className={`project-card project-card--carousel revealed ${
        isSwapped ? "project-card--swapped" : ""
      }`}
    >
      <div className="project-card__content">
        <span className="project-card__accent" aria-hidden="true" />
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span className="project-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <a
          className="project-card__github"
          href={project.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Visit ${project.title} on GitHub`}
        >
          View on GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="project-card__visual">
        <img
          className="project-card__image"
          src={project.image}
          alt={`${project.title} project preview`}
        />
        <span className="project-card__arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </article>
  );
}

/* ─── Main carousel ─────────────────────────────────────── */
export default function ProjectsSection() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1=next, -1=prev
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);
  const dragStartY = useRef(null);
  const total = projects.length;

  /* Navigate to a specific index */
  const goTo = useCallback(
    (nextIndex, dir) => {
      setDirection(dir ?? (nextIndex > activeIndex ? 1 : -1));
      setActiveIndex((nextIndex + total) % total);
    },
    [activeIndex, total]
  );

  const next = useCallback(() => goTo(activeIndex + 1, 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1, -1), [activeIndex, goTo]);

  /* Autoplay */
  const startAutoplay = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setActiveIndex((i) => (i + 1) % total);
    }, 3500);
  }, [total]);

  const stopAutoplay = useCallback(() => {
    clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (!isPaused) startAutoplay();
    else stopAutoplay();
    return stopAutoplay;
  }, [isPaused, startAutoplay, stopAutoplay]);

  /* Touch / swipe */
  const handlePointerDown = (e) => {
    dragStartY.current = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const handlePointerUp = (e) => {
    if (dragStartY.current === null) return;
    const delta = dragStartY.current - e.clientY;
    if (Math.abs(delta) > 50) {
      delta > 0 ? next() : prev();
    }
    dragStartY.current = null;
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      next();
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      prev();
    }
  };

  const variants = makeVariants(direction, reduceMotion);

  return (
    <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-title"
    >
      <div className="projects-checks" aria-hidden="true" />

      {/* ── Header ── */}
      <FadeIn className="projects-header">
        <span className="projects-heading-mark" aria-hidden="true" />
        <h2 id="projects-title">Projects</h2>
      </FadeIn>

      {/* ── Carousel stage ── */}
      <FadeIn scale delay={0.15} className="projects-carousel-wrap">
      <div
        className="projects-carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartY.current = null;
        }}
        onKeyDown={handleKeyDown}
        tabIndex="0"
        aria-roledescription="carousel"
        aria-label="Project cards"
      >
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.div
            key={activeIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={reduceMotion ? { duration: 0.01 } : springTransition}
            className="projects-carousel__slide"
            aria-roledescription="slide"
            aria-label={`Project ${activeIndex + 1} of ${total}`}
            style={{
              position: "absolute",
              inset: 0,
              willChange: "transform, opacity",
              borderRadius: "22px",
              overflow: "hidden",
            }}
          >
            <ProjectCard
              project={projects[activeIndex]}
              index={activeIndex}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      </FadeIn>

      {/* ── Navigation ── */}
      <div className="projects-nav" role="group" aria-label="Carousel navigation">
        {/* Dot indicators */}
        <div className="projects-nav__dots" role="tablist" aria-label="Select project">
          {projects.map((p, i) => (
            <button
              key={p.title}
              className={`projects-nav__dot ${i === activeIndex ? "active" : ""}`}
              onClick={() => goTo(i, i > activeIndex ? 1 : -1)}
              aria-label={`Go to project ${i + 1}: ${p.title}`}
              aria-selected={i === activeIndex}
              role="tab"
            />
          ))}
        </div>

        {/* Prev / Next arrows */}
        <div className="projects-nav__arrows">
          <button
            className="projects-nav__arrow"
            onClick={prev}
            aria-label="Previous project"
          >
            ↑
          </button>
          <button
            className="projects-nav__arrow"
            onClick={next}
            aria-label="Next project"
          >
            ↓
          </button>
        </div>
      </div>
    </section>
  );
}
