import Link from "next/link";
import { ProjectPreview } from "@/components/project-preview";
import { PreviewNotice, ProjectTabs, SimpleList, SurfaceCard, WorkspaceHeading } from "@/components/product-ui";
import { ProductShell } from "@/components/product-shell";
import { DemoBadge } from "@/components/ui";
import { agentRoles, codePreviewLines, handoverAssets, plannedArchitectureTasks, plannedEngineeringTasks, sampleFileTree } from "@/lib/workspace-demo-data";
import type { DemoProject } from "@/lib/demo-data";

export function ProjectSectionView({ project, section }: { project: DemoProject; section: string }) {
  const titles: Record<string, [string, string]> = {
    architecture: ["Architecture", "A proposed design can be reviewed here before implementation."],
    agents: ["Agent workspace", "Planned responsibilities and checkpoints for this project."],
    tasks: ["Tasks and progress", "A planned task board with no active or completed agent work."],
    files: ["Files and source", "A preview of where generated work may appear after approval and implementation."],
    preview: ["Application preview", "A static visual concept based on the sample brief; no app has been generated."],
    settings: ["Project settings", "Read-only sample ownership and lifecycle details for this demo project."],
    handover: ["Project handover", "Example delivery checklist. No project artifacts have been created."],
    build: ["Build progress", "A clear view of planned stages without simulated execution."],
  };
  const title = titles[section] ?? ["Project workspace", "Static example project information."];

  return <ProductShell active="projects">
    <div className="project-context-row"><Link href={`/projects/${project.id}`} className="back-link">← {project.name}</Link><DemoBadge>STATIC FIXTURE</DemoBadge></div>
    <WorkspaceHeading eyebrow={`PROJECT · ${section.toUpperCase()}`} title={title[0]} description={`${project.name} · ${title[1]}`} />
    <ProjectTabs projectId={project.id} selected={section} />
    <PreviewNotice>This project is an illustrative fixture. Nothing here is a persisted project record, generated artifact, agent run, or completed check.</PreviewNotice>
    {section === "architecture" ? <Architecture project={project} /> : null}
    {section === "agents" ? <Agents project={project} /> : null}
    {section === "tasks" || section === "build" ? <Tasks section={section} /> : null}
    {section === "files" ? <Files /> : null}
    {section === "preview" ? <ProjectPreview /> : null}
    {section === "settings" ? <Settings project={project} /> : null}
    {section === "handover" ? <Handover /> : null}
  </ProductShell>;
}

function Architecture({ project }: { project: DemoProject }) {
  return <div className="workspace-card-grid">
    <SurfaceCard eyebrow="PROPOSED · NOT APPROVED" title="Architecture outline"><p className="surface-copy">This static outline records considerations for the sample product. It does not represent generated or reviewed architecture.</p><dl className="detail-grid"><div><dt>Frontend</dt><dd>{project.request.frontend}</dd></div><div><dt>Backend</dt><dd>{project.request.backend}</dd></div><div><dt>Data</dt><dd>{project.request.databasePreference}</dd></div><div><dt>Hosting</dt><dd>{project.request.hosting}</dd></div></dl></SurfaceCard>
    <SurfaceCard eyebrow="PLANNED WORK" title="Architecture review"><SimpleList items={plannedArchitectureTasks} empty="No tasks." /></SurfaceCard>
    <SurfaceCard eyebrow="SECURITY BOUNDARIES" title="Questions for review"><SimpleList items={["Project owner must authorize every protected operation.", "Identity provider and account recovery need verification.", "Data retention and export policy need product approval.", "No external provider or generated-code execution is configured."]} empty="No questions." /></SurfaceCard>
    <SurfaceCard eyebrow="SPECIFICATION" title={`Version ${project.request.specificationVersion}`}><p className="surface-copy">The design review must refer to a single specification version. No immutable approval record exists in this preview.</p><Link className="text-link" href={`/projects/${project.id}/approval`}>Open approval preview →</Link></SurfaceCard>
  </div>;
}

function Agents({ project }: { project: DemoProject }) {
  return <div className="workspace-card-grid">
    {agentRoles.map((agent) => <SurfaceCard key={agent.id} eyebrow="PLANNED ROLE · NOT RUNNING" title={agent.name} action={<span className="status-chip status-planned">Not connected</span>}><p className="surface-copy">{agent.description}</p><SimpleList items={[...agent.responsibilities.slice(0, 4), `Would hand off: ${agent.handoff}`]} empty="No responsibilities." /><Link className="text-link" href={`/agents/${agent.id}`}>View role details →</Link></SurfaceCard>)}
    <SurfaceCard eyebrow="APPROVAL GATE" title="Work stays paused"><p className="surface-copy">The sample project is {project.status.replaceAll("_", " ")}. No agent may start before a real server validates owner approval for the current specification.</p></SurfaceCard>
  </div>;
}

function Tasks({ section }: { section: string }) {
  const lanes = [
    { name: "Planned", items: plannedArchitectureTasks.slice(0, 3) },
    { name: "Waiting for approval", items: ["Confirm specification version", "Record an authorized approval"] },
    { name: "Not started", items: plannedEngineeringTasks.slice(0, 3) },
  ];
  return <div className="surface-card"><div className="surface-card-heading"><div><p className="eyebrow">{section === "build" ? "BUILD STAGES" : "TASK BOARD"}</p><h2>Illustrative plan</h2></div><span className="status-chip status-planned">No active tasks</span></div><div className="task-columns">{lanes.map((lane) => <section className="task-column" key={lane.name}><h3>{lane.name}<span>{lane.items.length}</span></h3>{lane.items.map((task) => <article className="task-preview-card" key={task}><span className="status-chip status-planned">Planned</span><p>{task}</p><small>Not assigned · not executed</small></article>)}</section>)}</div><p className="surface-copy">No tasks have been created, assigned, or completed. The columns are a UI example only.</p></div>;
}

function Files() {
  return <div className="workspace-card-grid files-grid"><SurfaceCard eyebrow="EXAMPLE TREE" title="Project files"><ul className="file-tree">{sampleFileTree.map((item) => <li key={item.path}><code>{item.kind === "folder" ? "▸" : "◇"} {item.path}</code><span>{item.note}</span></li>)}</ul><button className="button button-outline" type="button" disabled aria-describedby="file-download-note">Download archive</button><p id="file-download-note" className="field-hint">Disabled · no project source or archive exists.</p></SurfaceCard><SurfaceCard eyebrow="CODE VIEWER" title="Example editor"><div className="code-preview">{codePreviewLines.map((line) => <div key={line.line}><span>{String(line.line).padStart(2, "0")}</span><code>{line.text}</code></div>)}</div><p className="surface-copy">Static explanatory text only; it is not a generated source file.</p></SurfaceCard></div>;
}

function Settings({ project }: { project: DemoProject }) {
  return <div className="workspace-card-grid"><SurfaceCard eyebrow="OWNERSHIP MODEL · SAMPLE" title="Project access"><dl className="detail-grid"><div><dt>Owner</dt><dd>{project.ownerLabel} · placeholder label</dd></div><div><dt>Signed-in identity</dt><dd>None · authentication not connected</dd></div><div><dt>Collaboration</dt><dd>Individual owner model proposed</dd></div><div><dt>Access control</dt><dd>Not implemented</dd></div></dl></SurfaceCard><SurfaceCard eyebrow="LIFECYCLE" title="Project status"><p className="surface-copy">{project.status.replaceAll("_", " ")} is a sample fixture value, not a database-backed state.</p><button className="button button-outline" type="button" disabled>Cancel project</button><p className="field-hint">Cancellation requires authenticated, owner-authorized server handling.</p></SurfaceCard></div>;
}

function Handover() {
  return <div className="surface-card"><div className="surface-card-heading"><div><p className="eyebrow">DELIVERY CHECKLIST</p><h2>Nothing has been delivered</h2></div><DemoBadge>NOT CREATED</DemoBadge></div><ul className="handover-list">{handoverAssets.map((asset) => <li key={asset.name}><span className="handover-empty" aria-hidden="true">○</span><div><strong>{asset.name}</strong><p>{asset.detail}</p></div><span className="status-chip status-planned">Not created</span></li>)}</ul></div>;
}
