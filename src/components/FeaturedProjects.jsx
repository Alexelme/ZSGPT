import React from "react";
import ProjectCard from "./ProjectCard.jsx";
import SectionHeader from "./SectionHeader.jsx";

export default function FeaturedProjects({ projects }) {
  return (
    <section className="section featured" id="projects">
      <div className="container">
        <div className="featured__layout">
          <SectionHeader
            eyebrow="Featured Projects"
            title="视觉为先"
            description="客戶未了解你的產品之前，先看到的是你的設計。優秀的視覺設計能有效
            提升信任感與專業度，幫助你獲得更多客戶與商機。"
          />
          <div className="featured__grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} large={index < 2} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
