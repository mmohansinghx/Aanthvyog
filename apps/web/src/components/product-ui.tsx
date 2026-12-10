import Link from "next/link";
import type { ReactNode } from "react";
import { DemoBadge, StatusPill } from "@/components/ui";
import { demoProjects, type DemoProject } from "@/lib/demo-data";

export function WorkspaceHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="workspace-heading">
      <div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div>
      <div className="workspace-heading-actions">{action}<DemoBadge>DEMO PREVIEW</DemoBadge></div>
    </div>
  );
}

const projectSections = [
  ["Overview", ""], ["Architecture", "architecture"], ["Agents", "agents"],
  ["Tasks", "tasks"], ["Files", "files"], ["Preview", "preview"],
  ["Approval", "approval"], ["Activity", "activity"], ["Settings", "settings"],
] as const;

export function ProjectTabs({ projectId, selected }: { projectId: string; selected: string }) {
  return (
    <nav className="workspace-tabs" aria-label="Project sections">
      {projectSections.map(([label, path]) => {
        const href = path ? `/projects/${projectId}/${path}` : `/projects/${projectId}`;
        const isSelected = path === selected;
        return <Link className={`workspace-tab${isSelected ? " is-selected" : ""}`} aria-current={isSelected ? "page" : undefined} href={href} key={label}>{label}</Link>;
      })}
    </nav>
  );
}

export function ProjectPicker({ selectedId }: { selectedId?: string }) {
  return (
    <div className="project-picker" aria-label="Sample projects">
      {demoProjects.map((project) => <ProjectCard key={project.id} project={project} selected={project.id === selectedId} />)}
    </div>
  );
}

function ProjectCard({ project, selected }: { project: DemoProject; selected: boolean }) {
  return (
    <Link className={`project-picker-card${selected ? " is-selected" : ""}`} href={`/projects/${project.id}`}>
      <span className="project-picker-icon" aria-hidden="true">{project.name.slice(0, 1)}</span>
      <span className="project-picker-copy"><strong>{project.name}</strong><small>{project.updated} · fixture</small></span>
      <StatusPill status={project.status} />
    </Link>
  );
}

export function SurfaceCard({ title, eyebrow, children, action }: { title: string; eyebrow?: string; children: ReactNode; action?: ReactNode }) {
  return <section className="surface-card"><div className="surface-card-heading"><div>{eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}<h2>{title}</h2></div>{action}</div>{children}</section>;
}

export function PreviewNotice({ children }: { children: ReactNode }) {
  return <div className="preview-notice-card" role="note"><span aria-hidden="true">i</span><p>{children}</p><DemoBadge>PREVIEW</DemoBadge></div>;
}

export function SimpleList({ items, empty }: { items: readonly string[]; empty: string }) {
  if (items.length === 0) return <p className="empty-copy">{empty}</p>;
  return <ul className="simple-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}
