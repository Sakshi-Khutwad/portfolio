import { motion } from "framer-motion";
import { navLinks } from "../data/portfolio";
import { ease } from "../lib/motion";

const navContainer = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: ease.soft,
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const navItem = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: ease.soft },
  },
};

export default function Header() {
  return (
    <header className="nav-wrap">
      <motion.nav
        className="glass-nav"
        aria-label="Main navigation"
        variants={navContainer}
        initial="hidden"
        animate="visible"
      >
        {navLinks.map(([label, href]) => (
          <motion.a key={label} href={href} variants={navItem}>
            {label}
          </motion.a>
        ))}
      </motion.nav>
    </header>
  );
}
