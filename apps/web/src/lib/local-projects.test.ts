import { beforeEach, describe, expect, it } from "vitest";
import { readLocalProjects, saveLocalProject } from "@/lib/local-projects";
import type { ProjectRequestInput } from "@/lib/request-validation";

const request: ProjectRequestInput = {
  name: "Test project",
  applicationType: "Web application",
  objective: "A simple project brief for testing local browser persistence.",
  audience: "A small team using a private workspace.",
  features: "Create records",
  userRoles: "Owner",
  authentication: "Sign-in required",
  authorization: "Only the owner can edit records.",
  database: "Persistent records are required",
  integrations: "",
  preferredTechnology: "",
  frontend: "",
  backend: "",
  databasePreference: "",
  hosting: "",
  constraints: "",
  additionalRequirements: "",
};

describe("local project storage", () => {
  beforeEach(() => window.localStorage.clear());

  it("saves a project and reads it back", () => {
    const saved = saveLocalProject(request);
    expect(readLocalProjects()).toEqual([saved]);
  });

  it("returns an empty list for malformed storage", () => {
    window.localStorage.setItem("aantvyog.projects.v1", "{broken");
    expect(readLocalProjects()).toEqual([]);
  });
});
