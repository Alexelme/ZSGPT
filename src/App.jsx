import React, { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import FeaturedProjects from "./components/FeaturedProjects.jsx";
import ProjectCategories from "./components/ProjectCategories.jsx";
import ContactSection from "./components/ContactSection.jsx";
import DeferredAntigravity from "./components/DeferredAntigravity.jsx";
import BackgroundBoundary from "./components/BackgroundBoundary.jsx";
import { projects } from "./data/projects.js";
import { featuredProjects } from "./data/featuredProjects.js";
import { contact } from "./data/contact.js";

export default function App() {
  useEffect(() => {
    const blockImageActions = (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      if (target.closest("img, .protected-media")) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", blockImageActions);
    document.addEventListener("dragstart", blockImageActions);

    return () => {
      document.removeEventListener("contextmenu", blockImageActions);
      document.removeEventListener("dragstart", blockImageActions);
    };
  }, []);

  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero contact={contact} />
        <div className="antigravity-zone">
          <div className="antigravity-zone__background" aria-hidden="true">
            <div className="visual-background-fallback visual-background-fallback--content" />
            <BackgroundBoundary fallbackClassName="visual-background-fallback--content">
              <DeferredAntigravity
                count={120}
                magnetRadius={9}
                ringRadius={7}
                waveSpeed={0.32}
                waveAmplitude={0.7}
                particleSize={1.15}
                lerpSpeed={0.075}
                color="#B7D8FF"
                autoAnimate
                particleVariance={0.7}
                rotationSpeed={0.025}
                depthFactor={0.75}
                pulseSpeed={2}
                particleShape="sphere"
                fieldStrength={12}
              />
            </BackgroundBoundary>
          </div>
          <div className="antigravity-zone__content">
            <FeaturedProjects projects={featuredProjects} />
            <ProjectCategories projects={projects} />
            <ContactSection contact={contact} />
          </div>
        </div>
      </main>
    </div>
  );
}
