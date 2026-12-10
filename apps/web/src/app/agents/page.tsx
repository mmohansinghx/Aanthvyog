import Link from "next/link";
import { ProductShell } from "@/components/product-shell";
import { PreviewNotice, SimpleList, SurfaceCard, WorkspaceHeading } from "@/components/product-ui";
import { agentRoles, qaPlan } from "@/lib/workspace-demo-data";

export default function AgentsPage() {
  return <ProductShell active="agents"><WorkspaceHeading eyebrow="SPECIALIST WORKSPACES" title="Planned roles, no active runs." description="Explore the proposed handoffs. No AI provider is configured and no agent can execute work." /><PreviewNotice>Agent cards describe product concepts only. No generated output, API call, or live activity exists.</PreviewNotice><div className="workspace-card-grid">{agentRoles.map((agent) => <SurfaceCard key={agent.id} eyebrow="NOT CONNECTED" title={agent.name} action={<span className="status-chip status-planned">Not running</span>}><p className="surface-copy">{agent.description}</p><SimpleList items={agent.responsibilities} empty="No role details." /><Link className="text-link" href={`/agents/${agent.id}`}>Open role workspace →</Link></SurfaceCard>)}<SurfaceCard eyebrow="QUALITY PLAN" title="Checks remain unrun"><SimpleList items={qaPlan.map((item) => `${item} · not run`)} empty="No checks defined." /></SurfaceCard></div></ProductShell>;
}
