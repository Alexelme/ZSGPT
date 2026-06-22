import React from "react";

export default function ProjectCard({ project, large = false }) {
  return (
    <article className={large ? "project-card project-card--large" : "project-card"}>
      <a
        className="project-card__media protected-media"
        href={project.detailUrl}
        aria-label={project.title}
        onContextMenu={(event) => event.preventDefault()}
      >
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          decoding="async"
          draggable="false"
          onContextMenu={(event) => event.preventDefault()}
        />
        <div className="project-card__shade" />
        <span className="project-card__tag">{project.typeLabel}</span>
      </a>
      <div className="project-card__body">
        <div className="project-card__topline">
          <span>{project.year}</span>
          <span>{project.services[0]}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-card__footer">
          <div className="project-card__services">
            {project.services.map((service) => (
              <span key={service}>{service}</span>
            ))}
          </div>
          <a href={project.detailUrl}>View Detail</a>
        </div>
      </div>
    </article>
  );
}
