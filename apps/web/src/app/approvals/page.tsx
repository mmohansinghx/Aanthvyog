import Link from "next/link";
import { ProductShell } from "@/components/product-shell";
import { PreviewNotice, SurfaceCard, WorkspaceHeading } from "@/components/product-ui";
import { demoProjects } from "@/lib/demo-data";
import { StatusPill } from "@/components/ui";

export default function ApprovalsPage() {
  const pending = demoProjects.filter((project) => project.status === "awaiting_approval");
  return <ProductShell active="approvals"><WorkspaceHeading eyebrow="APPROVAL CENTER" title="Review scope before work begins." description="Example approval checkpoints tied to a specification version." /><PreviewNotice>No approval has been recorded. Actions are disabled because authentication and server-side approval handling are not connected.</PreviewNotice><div className="approval-queue">{pending.map((project) => <SurfaceCard key={project.id} eyebrow={`SPECIFICATION v${project.request.specificationVersion} · FIXTURE`} title={project.name} action={<StatusPill status={project.status} />}><p className="surface-copy">{project.summary}</p><p className="field-hint">Owner: {project.ownerLabel} · sample label only · no account identity</p><div className="approval-queue-actions"><Link className="button button-outline" href={`/projects/${project.id}/approval`}>Review specification</Link><button type="button" className="button button-primary" disabled>Approve specification</button></div><p className="field-hint">Approval is not persisted; this button is intentionally disabled.</p></SurfaceCard>)}</div></ProductShell>;
}
