import Link from "next/link";
import { ProductShell } from "@/components/product-shell";
import { ProjectRequestForm } from "@/components/project-request-form";
import { PageHeading } from "@/components/ui";

export default async function NewProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ idea?: string | string[] }>;
}) {
  const ideaParam = (await searchParams).idea;
  const initialIdea = (Array.isArray(ideaParam) ? ideaParam[0] : ideaParam)?.slice(0, 800) ?? "";

  return (
    <ProductShell active="create-project">
      <div className="back-link-row"><Link className="back-link" href="/projects"><span aria-hidden="true">←</span> All projects</Link><span className="step-indicator">REQUEST BUILDER <b>·</b> 4 STEPS</span></div>
      <PageHeading eyebrow="NEW PROJECT REQUEST" title="Give the idea a good beginning." description="Shape a clear brief before any work starts. This local preview does not save or submit your request." action={null} />
      <ProjectRequestForm key={initialIdea} initialIdea={initialIdea} />
    </ProductShell>
  );
}
