import React from "react";
import projects from "../../content/projects.json";

export default function Projects() {
  return (
    <section id="Projects" className="folio-section">
      <h2>Selected projects</h2>
      <div className="work-grid">
        {projects
          .filter((p) => p.detailLink)
          .map((p) => (
            <article key={p.id}>
              <a aria-label={`Read about ${p.title}`} href={p.detailLink}>
                <img
                  src={p.image}
                  alt=""
                  loading="lazy"
                  width="1200"
                  height="630"
                />
                <h3>
                  {p.title} <span aria-hidden="true">→</span>
                </h3>
              </a>
              <p>{p.description}</p>
              <div>
                <small>{p.skills.join(" · ")}</small>
                <a
                  href={p.githubLink}
                  aria-label={`${p.title} source on GitHub`}
                >
                  Source ↗
                </a>
              </div>
            </article>
          ))}
      </div>
      <details>
        <summary>Earlier projects</summary>
        {projects
          .filter((p) => !p.detailLink)
          .map((p) => (
            <a key={p.id} className="paper-row" href={p.githubLink}>
              {p.title} ↗
            </a>
          ))}
      </details>
    </section>
  );
}
