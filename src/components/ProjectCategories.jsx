import React from "react";
import ProjectCard from "./ProjectCard.jsx";
import SectionHeader from "./SectionHeader.jsx";
import { categories } from "../data/projects.js";

export default function ProjectCategories({ projects }) {
  return (
    <section className="section categories" id="categories">
      <div className="container">
        <SectionHeader
          eyebrow="Case Archive"
          title="综合案例展示"
          description="浏览最值得的设计案例，定制实现个性化需求。"
        />
        <div className="category-stack">
          {categories.map((category) => {
            const categoryProjects = projects.filter((project) => project.category === category.id);

            return (
              <div className="category-row" key={category.id}>
                <div className="category-row__intro">
                  <span>{category.eyebrow}</span>
                  <h3>{category.label}</h3>
                </div>
                <div className="category-row__grid">
                  {categoryProjects.slice(0, 3).map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
