import { ProductShell } from "@/components/product-shell";
import { PageHeading } from "@/components/ui";
import { WebsiteBuilder } from "@/components/website-builder";

export default function BuilderPage() {
  return (
    <ProductShell active="website-builder">
      <PageHeading eyebrow="WEBSITE BUILDER · FIRST WORKING MILESTONE" title="Turn an idea into a website." description="Describe the experience, set its visual direction, and generate a responsive first-page preview." />
      <WebsiteBuilder />
    </ProductShell>
  );
}
