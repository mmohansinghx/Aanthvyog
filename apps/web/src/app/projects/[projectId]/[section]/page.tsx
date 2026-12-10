import { notFound } from "next/navigation";
import { ProjectSectionView } from "@/components/project-section-view";
import { getDemoProject } from "@/lib/demo-data";

const supportedSections = new Set(["architecture", "agents", "tasks", "files", "preview", "settings", "handover", "build"]);

export default async function ProjectSectionPage({ params }: { params: Promise<{ projectId: string; section: string }> }) {
  const { projectId, section } = await params;
  const project = getDemoProject(projectId);
  if (!project || !supportedSections.has(section)) notFound();
  return <ProjectSectionView project={project} section={section} />;
}
