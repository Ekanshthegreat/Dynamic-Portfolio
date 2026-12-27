import React from "react";
import jobs from "../../content/experience.json";

function role(job) {
  return (
    <article className="role" key={job.id}>
      <div>
        <h3>{job.company}</h3>
        <small>{job.years}</small>
      </div>
      <div>
        <strong>{job.jobTitle}</strong>
        <p>{job.description}</p>
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="Experience" className="folio-section">
      <h2>Experience</h2>
      {jobs.slice(0, 3).map(role)}
      <details>
        <summary>Earlier experience</summary>
        {jobs.slice(3).map(role)}
      </details>
    </section>
  );
}
