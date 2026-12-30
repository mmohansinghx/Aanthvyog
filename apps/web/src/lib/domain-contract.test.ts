import { describe, expect, it } from "vitest";
import {
  DomainError,
  assertProjectOwner,
  canonicalizeJson,
  parseProjectCreateInput,
  parseProjectRequestV1,
  sha256Hex,
  transitionRequest,
} from "./domain-contract";

describe("AANTVYOG domain contract prototype", () => {
  it("normalizes a valid project and rejects unknown fields", () => {
    expect(parseProjectCreateInput({ name: "  My SaaS  ", category: "saas" })).toEqual({
      name: "My SaaS",
      category: "saas",
    });
    expect(() => parseProjectCreateInput({
      name: "My SaaS",
      category: "saas",
      ownerUserId: "spoofed",
    })).toThrow(DomainError);
  });

  it("validates bounded versioned requests", () => {
    expect(parseProjectRequestV1({
      schemaVersion: 1,
      category: "business_management",
      goal: "Manage stock and invoices for a small shop.",
      requirements: ["Inventory list", "Invoice creation"],
    }).requirements).toHaveLength(2);

    expect(() => parseProjectRequestV1({
      schemaVersion: 2,
      category: "saas",
      goal: "Build a project",
      requirements: ["Login"],
    })).toThrow(DomainError);
  });

  it("canonicalizes object keys and hashes deterministically", () => {
    expect(canonicalizeJson({ b: 2, a: 1 })).toBe('{"a":1,"b":2}');
    expect(sha256Hex(canonicalizeJson({ b: 2, a: 1 }))).toBe(
      sha256Hex(canonicalizeJson({ a: 1, b: 2 })),
    );
  });

  it("returns the same safe not-found result for missing and non-owned projects", () => {
    expect(() => assertProjectOwner(null, "user-a")).toThrowError("Project not found.");
    expect(() => assertProjectOwner({ ownerUserId: "user-b" }, "user-a"))
      .toThrowError("Project not found.");
  });

  it("requires the expected version and allows only declared transitions", () => {
    expect(transitionRequest(
      { state: "DRAFT", rowVersion: 1 },
      "SUBMITTED",
      1,
    )).toEqual({ state: "SUBMITTED", rowVersion: 2 });

    expect(() => transitionRequest(
      { state: "DRAFT", rowVersion: 2 },
      "SUBMITTED",
      1,
    )).toThrowError("The request has changed. Refresh and retry.");

    expect(() => transitionRequest(
      { state: "PENDING_APPROVAL", rowVersion: 3 },
      "RUNNING" as never,
      3,
    )).toThrow(DomainError);
  });

  it("does not permit FAILED without verified evidence", () => {
    expect(() => transitionRequest(
      { state: "SUBMITTED", rowVersion: 1 },
      "FAILED",
      1,
    )).toThrow(DomainError);
    expect(transitionRequest(
      { state: "SUBMITTED", rowVersion: 1 },
      "FAILED",
      1,
      { verifiedFailureEvidence: true },
    )).toEqual({ state: "FAILED", rowVersion: 2 });
  });
});
