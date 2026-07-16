import AboutSection from "./components/AboutSection";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import Skills from "./components/Skills";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import useClickSound from "./hooks/useClickSound";

export default function App() {
  useClickSound();

  return (
    <main className="page-shell">
      <div className="mint-glow" aria-hidden="true" />
      <div className="blue-glow" aria-hidden="true" />

      <Header />
      <HeroSection />
      <AboutSection />
      <Skills />
      <ProjectsSection />
      <ContactSection />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
