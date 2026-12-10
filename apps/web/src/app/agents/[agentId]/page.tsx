import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductShell } from "@/components/product-shell";
import { PreviewNotice, SimpleList, SurfaceCard, WorkspaceHeading } from "@/components/product-ui";
import { agentRoles } from "@/lib/workspace-demo-data";

export default async function AgentRolePage({ params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = await params;
  const agent = agentRoles.find((role) => role.id === agentId);
  if (!agent) notFound();
  return <ProductShell active="agents"><Link className="back-link" href="/agents">← All planned roles</Link><WorkspaceHeading eyebrow="AGENT ROLE · DESIGN ONLY" title={agent.name} description={agent.description} /><PreviewNotice>This role page is a product design preview. No agent process is connected or running.</PreviewNotice><div className="workspace-card-grid"><SurfaceCard eyebrow="RESPONSIBILITIES" title="Planned scope"><SimpleList items={agent.responsibilities} empty="No responsibilities." /></SurfaceCard><SurfaceCard eyebrow="HANDOFF" title={agent.handoff}><p className="surface-copy">Any output would need human review, explicit approval, and server-side authorization before becoming project work.</p></SurfaceCard><SurfaceCard eyebrow="EXECUTION" title="Not available"><p className="surface-copy">No provider credentials, agent runtime, task queue, or generated code is configured.</p><button className="button button-outline" type="button" disabled>Start agent</button></SurfaceCard></div></ProductShell>;
}
