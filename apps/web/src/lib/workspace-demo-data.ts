import type { DemoProject, ProjectStatus } from "@/lib/demo-data";

export type PreviewState = "complete" | "current" | "blocked" | "planned" | "not-created";

export type WorkflowStage = {
  name: string;
  state: PreviewState;
  detail: string;
};

export function getWorkflowStages(status: ProjectStatus): WorkflowStage[] {
  const doneCount: Record<ProjectStatus, number> = {
    draft: 0,
    requirements: 1,
    awaiting_approval: 1,
    approved: 2,
    in_progress: 2,
    paused: 2,
    cancelled: 0,
    completed: 5,
  };
  const currentIndex: Partial<Record<ProjectStatus, number>> = {
    draft: 0,
    requirements: 1,
    awaiting_approval: 1,
    approved: 2,
    in_progress: 2,
    paused: 2,
  };
  const names = ["Requirements", "Architecture", "Engineering", "Quality assurance", "Delivery"];
  const done = doneCount[status];
  const current = currentIndex[status];

  return names.map((name, index) => {
    if (index < done) return { name, state: "complete", detail: "Example stage complete" };
    if (status === "cancelled") return { name, state: "blocked", detail: "Example request cancelled" };
    if (index === current) {
      return {
        name,
        state: status === "awaiting_approval" ? "blocked" : "current",
        detail: status === "awaiting_approval" ? "Waiting for specification review" : "Illustrative current stage",
      };
    }
    if (status === "awaiting_approval" && index === 2) {
      return { name, state: "blocked", detail: "Requires an approval record before work" };
    }
    if (status === "paused" && index >= 2) {
      return { name, state: "blocked", detail: "Example project paused" };
    }
    return { name, state: "planned", detail: "Planned · no execution" };
  });
}

export const agentRoles = [
  {
    id: "architect",
    name: "Architect Agent",
    shortName: "Architect",
    accent: "periwinkle",
    description: "Would turn an approved brief into a reviewed technical plan.",
    responsibilities: ["Requirements analysis", "System architecture", "Database schema design", "API design", "Technical specification", "Implementation planning"],
    handoff: "Architecture proposal",
  },
  {
    id: "engineer",
    name: "Engineer Agent",
    shortName: "Engineer",
    accent: "blue",
    description: "Would implement approved work and supply reviewable changes.",
    responsibilities: ["Frontend development", "Backend development", "API implementation", "Database integration", "Authentication and authorization", "Automated tests"],
    handoff: "Reviewed code changes",
  },
  {
    id: "qa-delivery",
    name: "QA & Delivery Agent",
    shortName: "QA & Delivery",
    accent: "periwinkle",
    description: "Would verify acceptance criteria and prepare a clear handover.",
    responsibilities: ["Functional testing", "Integration testing", "Security checks", "Responsive testing", "Defect reporting", "Delivery verification"],
    handoff: "Test evidence and handover",
  },
] as const;

export const plannedArchitectureTasks = [
  "Clarify functional and non-functional requirements",
  "Review trust boundaries and project ownership",
  "Propose an architecture and data model",
  "Define versioned API and approval scope",
  "Prepare an implementation sequence",
];

export const plannedEngineeringTasks = [
  "Prepare an accessible application shell",
  "Implement approved frontend requirements",
  "Build and validate authorized APIs",
  "Add owner checks to protected operations",
  "Run independent automated checks",
];

export const qaPlan = [
  "Functional acceptance checks",
  "Authentication and authorization review",
  "Ownership and cross-user access checks",
  "Approval and cancellation transitions",
  "Responsive and accessibility review",
  "Error handling and data lifecycle checks",
];

export const sampleFileTree = [
  { path: "src/", kind: "folder", note: "Example project folder · not created" },
  { path: "src/app/", kind: "folder", note: "Planned application code" },
  { path: "src/components/", kind: "folder", note: "Planned reusable components" },
  { path: "src/lib/", kind: "folder", note: "Planned utilities" },
  { path: "README.md", kind: "file", note: "Handover document · not created" },
  { path: "package.json", kind: "file", note: "Project manifest · not created" },
  { path: "tests/", kind: "folder", note: "Planned test suite" },
];

export const codePreviewLines = [
  { line: 1, text: "// Static editor concept — no project source has been generated." },
  { line: 2, text: "// A future approved implementation could define its routes here." },
  { line: 3, text: "export const projectPreview = {" },
  { line: 4, text: '  status: "design-only",' },
  { line: 5, text: '  execution: "disabled",' },
  { line: 6, text: "};" },
];

export const previewDevices = ["Desktop", "Tablet", "Mobile"] as const;

export const handoverAssets = [
  { name: "Complete source code", detail: "No generated application source exists.", state: "not-created" as const },
  { name: "Project documentation", detail: "No project-specific handover package exists.", state: "not-created" as const },
  { name: "Database schema", detail: "A proposed platform schema exists in repository docs; no project schema is generated.", state: "not-created" as const },
  { name: "API documentation", detail: "No project API contract has been generated.", state: "not-created" as const },
  { name: "Setup and deployment guide", detail: "No project setup package exists.", state: "not-created" as const },
  { name: "Test report", detail: "No project QA run has been recorded.", state: "not-created" as const },
];

export function getProjectMetrics(projects: DemoProject[]) {
  return {
    total: projects.length,
    inProgress: projects.filter((project) => project.status === "in_progress").length,
    pendingApproval: projects.filter((project) => project.status === "awaiting_approval").length,
    completed: projects.filter((project) => project.status === "completed").length,
  };
}
