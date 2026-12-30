import type { ProjectRequestInput } from "@/lib/request-validation";

const STORAGE_KEY = "aantvyog.projects.v1";
const STORAGE_VERSION = 1;
const MAX_PROJECTS = 50;

export type LocalProject = {
  id: string;
  name: string;
  summary: string;
  status: "draft";
  createdAt: string;
  updatedAt: string;
  request: ProjectRequestInput;
};

type StoredProjects = {
  version: number;
  projects: LocalProject[];
};

function isRequestInput(value: unknown): value is ProjectRequestInput {
  if (!value || typeof value !== "object") return false;
  const request = value as Record<string, unknown>;
  const fields: Array<keyof ProjectRequestInput> = [
    "name", "applicationType", "objective", "audience", "features", "userRoles",
    "authentication", "authorization", "database", "integrations", "preferredTechnology",
    "frontend", "backend", "databasePreference", "hosting", "constraints", "additionalRequirements",
  ];
  return fields.every((field) => typeof request[field] === "string");
}

function isProject(value: unknown): value is LocalProject {
  if (!value || typeof value !== "object") return false;
  const project = value as Partial<LocalProject>;
  return typeof project.id === "string"
    && typeof project.name === "string"
    && typeof project.summary === "string"
    && project.status === "draft"
    && typeof project.createdAt === "string"
    && typeof project.updatedAt === "string"
    && isRequestInput(project.request);
}

export function readLocalProjects(): LocalProject[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return [];
    const stored = parsed as Partial<StoredProjects>;
    if (stored.version !== STORAGE_VERSION || !Array.isArray(stored.projects)) return [];
    return stored.projects.filter(isProject).slice(0, MAX_PROJECTS);
  } catch {
    return [];
  }
}

export function saveLocalProject(request: ProjectRequestInput): LocalProject {
  if (typeof window === "undefined") {
    throw new Error("Project saving is only available in a browser.");
  }

  const existing = readLocalProjects();
  if (existing.length >= MAX_PROJECTS) {
    throw new Error("This browser has reached the 50-project local limit. Export or remove older projects before adding another.");
  }

  const now = new Date().toISOString();
  const project: LocalProject = {
    id: `local-${globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36)}`,
    name: request.name.trim(),
    summary: request.objective.trim(),
    status: "draft",
    createdAt: now,
    updatedAt: now,
    request: { ...request },
  };

  const next: StoredProjects = {
    version: STORAGE_VERSION,
    projects: [project, ...existing],
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    throw new Error("The browser could not save this project. Check available site storage and try again.");
  }

  return project;
}
