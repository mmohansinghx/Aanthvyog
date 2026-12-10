import Link from "next/link";
import { ProductShell } from "@/components/product-shell";
import { PreviewNotice, SurfaceCard, WorkspaceHeading } from "@/components/product-ui";
import { demoProjects } from "@/lib/demo-data";

export default function ActivityPage() {
  const events = demoProjects.flatMap((project) => project.activity.map((event) => ({ ...event, project })));
  return <ProductShell active="activity"><WorkspaceHeading eyebrow="ACTIVITY" title="A clear trail, when connected." description="See how a future project audit timeline could be presented." /><PreviewNotice>Every row below is an invented fixture. No user activity has been recorded and no audit log is connected.</PreviewNotice><SurfaceCard eyebrow="SAMPLE EVENTS" title="Example activity"><div className="activity-feed">{events.map(({ id, title, detail, time, project }) => <article className="activity-feed-row" key={id}><span className="activity-feed-marker" aria-hidden="true">·</span><div><strong>{title}</strong><p>{detail}</p><span>{project.name} · {time} · sample</span></div><Link href={`/projects/${project.id}/activity`}>Open project →</Link></article>)}</div></SurfaceCard></ProductShell>;
}
