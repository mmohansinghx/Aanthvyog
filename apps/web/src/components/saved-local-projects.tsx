"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { readLocalProjects, type LocalProject } from "@/lib/local-projects";
import { ArrowIcon } from "@/components/ui";

export function SavedLocalProjects() {
  const [projects, setProjects] = useState<LocalProject[]>([]);

  useEffect(() => {
    setProjects(readLocalProjects());
  }, []);

  if (projects.length === 0) return null;

  return (
    <section className="panel projects-panel" aria-labelledby="saved-local-projects-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">SAVED ON THIS DEVICE</p>
          <h2 id="saved-local-projects-title">Your project briefs <span className="count-tag">{projects.length}</span></h2>
        </div>
        <Link className="panel-link" href="/projects/new">New project <ArrowIcon /></Link>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project-row" key={project.id}>
            <div className="project-monogram" aria-hidden="true">{project.name.split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase()}</div>
            <div className="project-row-main">
              <strong className="project-title">{project.name}</strong>
              <p>{project.summary}</p>
              <span className="project-updated">Saved {new Date(project.updatedAt).toLocaleString()}</span>
            </div>
            <div className="project-row-end"><span className="status-pill status-draft">Draft · Local</span></div>
          </article>
        ))}
      </div>
      <div className="panel-bottom-note"><span className="info-mark">i</span>These briefs are stored only in this browser on this device. They are not uploaded to Catalyst or synced across devices.</div>
    </section>
  );
}
