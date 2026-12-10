import Link from "next/link";
import { ProductShell } from "@/components/product-shell";
import { PreviewNotice, SurfaceCard, WorkspaceHeading } from "@/components/product-ui";
import { StatusPill } from "@/components/ui";
import { demoProjects } from "@/lib/demo-data";

export default function ProjectsPage() {
  return <ProductShell active="projects"><WorkspaceHeading eyebrow="PROJECTS · FIXTURES" title="Project workspace" description="Browse example requests and their planned lifecycle states." action={<Link className="button button-primary" href="/projects/new">Create project request +</Link>} /><PreviewNotice>These are static sample projects. They are not linked to a user, database, approval record, or running agent.</PreviewNotice><div className="projects-grid">{demoProjects.map((project) => <article className="project-dashboard-card" key={project.id}><div className="project-dashboard-top"><span className="project-picker-icon" aria-hidden="true">{project.name.slice(0, 1)}</span><StatusPill status={project.status} /></div><h2><Link href={`/projects/${project.id}`}>{project.name}</Link></h2><p>{project.summary}</p><div className="project-dashboard-foot"><span>{project.updated} · sample</span><Link href={`/projects/${project.id}`}>Open workspace →</Link></div></article>)}</div><SurfaceCard eyebrow="NO ACTIVE WORK" title="Agent execution is not connected"><p className="surface-copy">There is no project source code, task queue, or AI activity behind these example cards.</p></SurfaceCard></ProductShell>;
}
