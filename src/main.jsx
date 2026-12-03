import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Trajectory from "./components/Trajectory.jsx";
import Certificates from "./components/Certificates.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ProjectModal from "./components/ProjectModal.jsx";
import { certificates, journey, profile, projects, skills } from "./data/portfolioData.js";
import "./index.css";

function getInitialTheme() {
  return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState("sobre");
  const [modalItem, setModalItem] = useState(null);
  const returnFocusRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openModal = useCallback((item, trigger) => {
    returnFocusRef.current = trigger;
    setModalItem(item);
  }, []);

  const closeModal = useCallback(() => setModalItem(null), []);

  return (
    <>
      <Navbar
        theme={theme}
        onThemeToggle={() => setTheme((current) => current === "dark" ? "light" : "dark")}
        activeSection={activeSection}
      />
      <main>
        <Hero profile={profile} />
        <Projects projects={projects} onOpenProject={openModal} />
        <Skills skills={skills} />
        <Trajectory items={journey} />
        <Certificates
          certificates={certificates}
          onOpenCertificate={(certificate, trigger) => openModal({ ...certificate, kind: "certificate" }, trigger)}
        />
        <Contact profile={profile} />
      </main>
      <Footer />
      <ProjectModal item={modalItem} onClose={closeModal} returnFocusRef={returnFocusRef} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
