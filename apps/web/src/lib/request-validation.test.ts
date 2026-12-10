import { describe, expect, it } from "vitest";
import { validateProjectRequest } from "@/lib/request-validation";

describe("validateProjectRequest", () => {
  it("accepts a concise, structured request", () => {
    expect(validateProjectRequest({
      name: "Studio portal",
      applicationType: "Internal tool",
      objective: "Help the team coordinate bookings and customer follow-ups.",
      audience: "A small team of studio coordinators.",
      features: "Booking overview\nFollow-up list",
      userRoles: "Owner\nCoordinator",
      authentication: "Sign-in required",
      authorization: "The owner and coordinator can manage bookings.",
      database: "Persistent records are required",
      integrations: "",
      preferredTechnology: "",
      frontend: "",
      backend: "",
      databasePreference: "",
      hosting: "",
      constraints: "No payment integrations.",
      additionalRequirements: "",
    })).toEqual({});
  });

  it("returns field-specific errors for missing or oversized input", () => {
    expect(validateProjectRequest({
      name: "x",
      applicationType: "",
      objective: "too short",
      audience: "",
      features: "",
      userRoles: "",
      authentication: "",
      authorization: "",
      database: "",
      integrations: "",
      preferredTechnology: "",
      frontend: "",
      backend: "",
      databasePreference: "",
      hosting: "",
      constraints: "",
      additionalRequirements: "",
    })).toMatchObject({
      name: expect.any(String),
      applicationType: expect.any(String),
      objective: expect.any(String),
      audience: expect.any(String),
      features: expect.any(String),
      authentication: expect.any(String),
      database: expect.any(String),
    });
  });

  it("limits role, integration, and authorization input", () => {
    const errors = validateProjectRequest({
      name: "Studio portal",
      applicationType: "Internal tool",
      objective: "Help the team coordinate bookings and customer follow-ups.",
      audience: "A small team of studio coordinators.",
      features: "Booking overview",
      userRoles: Array.from({ length: 9 }, (_, index) => `Role ${index + 1}`).join("\n"),
      authentication: "Sign-in required",
      authorization: "a".repeat(1001),
      database: "Persistent records are required",
      integrations: Array.from({ length: 9 }, (_, index) => `Integration ${index + 1}`).join("\n"),
      preferredTechnology: "",
      frontend: "",
      backend: "",
      databasePreference: "",
      hosting: "",
      constraints: "",
      additionalRequirements: "",
    });

    expect(errors).toMatchObject({
      userRoles: expect.any(String),
      integrations: expect.any(String),
      authorization: expect.any(String),
    });
  });
});
