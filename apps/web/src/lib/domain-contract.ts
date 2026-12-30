import { createHash } from "node:crypto";

export const PROJECT_CATEGORIES = ["saas", "business_management"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const REQUEST_STATES = [
  "DRAFT",
  "SUBMITTED",
  "NEEDS_INFORMATION",
  "SPECIFICATION_READY",
  "PENDING_APPROVAL",
  "APPROVED",
  "REJECTED",
  "CANCELLED",
  "FAILED",
] as const;
export type RequestState = (typeof REQUEST_STATES)[number];

export type DomainErrorCode =
  | "VALIDATION_FAILED"
  | "CONFLICT"
  | "NOT_FOUND"
  | "INVALID_TRANSITION";

export class DomainError extends Error {
  constructor(
    public readonly code: DomainErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "DomainError";
  }
}

export type ProjectCreateInput = {
  name: string;
  category: ProjectCategory;
};

export type ProjectRequestV1 = {
  schemaVersion: 1;
  category: ProjectCategory;
  goal: string;
  requirements: string[];
};

export type RequestAggregate = {
  state: RequestState;
  rowVersion: number;
};

const encoder = new TextEncoder();

function byteLength(value: string): number {
  return encoder.encode(value).byteLength;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function assertOnlyKeys(
  value: Record<string, unknown>,
  allowed: readonly string[],
): void {
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) {
      throw new DomainError("VALIDATION_FAILED", `Unknown field: ${key}`);
    }
  }
}

function assertSafeText(value: string, field: string): void {
  if (/[\u0000-\u001f\u007f]/u.test(value)) {
    throw new DomainError("VALIDATION_FAILED", `${field} contains control characters.`);
  }
}

export function parseProjectCreateInput(input: unknown): ProjectCreateInput {
  if (!isRecord(input)) {
    throw new DomainError("VALIDATION_FAILED", "A project object is required.");
  }
  assertOnlyKeys(input, ["name", "category"]);

  if (typeof input.name !== "string" || typeof input.category !== "string") {
    throw new DomainError("VALIDATION_FAILED", "Project name and category are required.");
  }

  const name = input.name.trim();
  assertSafeText(name, "name");
  if (byteLength(name) < 1 || byteLength(name) > 120) {
    throw new DomainError("VALIDATION_FAILED", "Project name must be 1–120 UTF-8 bytes.");
  }
  if (!PROJECT_CATEGORIES.includes(input.category as ProjectCategory)) {
    throw new DomainError("VALIDATION_FAILED", "Unsupported project category.");
  }

  return { name, category: input.category as ProjectCategory };
}

export function parseProjectRequestV1(input: unknown): ProjectRequestV1 {
  if (!isRecord(input)) {
    throw new DomainError("VALIDATION_FAILED", "A request object is required.");
  }
  assertOnlyKeys(input, ["schemaVersion", "category", "goal", "requirements"]);

  if (
    input.schemaVersion !== 1 ||
    typeof input.category !== "string" ||
    typeof input.goal !== "string" ||
    !Array.isArray(input.requirements)
  ) {
    throw new DomainError("VALIDATION_FAILED", "Request schema version or fields are invalid.");
  }

  if (!PROJECT_CATEGORIES.includes(input.category as ProjectCategory)) {
    throw new DomainError("VALIDATION_FAILED", "Unsupported project category.");
  }

  const goal = input.goal.trim();
  assertSafeText(goal, "goal");
  if (byteLength(goal) < 1 || byteLength(goal) > 4_000) {
    throw new DomainError("VALIDATION_FAILED", "Goal must be 1–4,000 UTF-8 bytes.");
  }
  if (input.requirements.length < 1 || input.requirements.length > 25) {
    throw new DomainError("VALIDATION_FAILED", "Provide 1–25 requirements.");
  }

  const requirements = input.requirements.map((item, index) => {
    if (typeof item !== "string") {
      throw new DomainError("VALIDATION_FAILED", `Requirement ${index + 1} must be text.`);
    }
    const normalized = item.trim();
    assertSafeText(normalized, `requirements[${index}]`);
    if (byteLength(normalized) < 1 || byteLength(normalized) > 300) {
      throw new DomainError(
        "VALIDATION_FAILED",
        `Requirement ${index + 1} must be 1–300 UTF-8 bytes.`,
      );
    }
    return normalized;
  });

  return {
    schemaVersion: 1,
    category: input.category as ProjectCategory,
    goal,
    requirements,
  };
}

/** Deterministic serializer for bounded JSON values; RFC 8785 conformance is pending. */
export function canonicalizeJson(value: unknown): string {
  const ancestors = new Set<object>();

  const visit = (current: unknown): string => {
    if (current === null || typeof current === "boolean" || typeof current === "string") {
      return JSON.stringify(current);
    }
    if (typeof current === "number") {
      if (!Number.isFinite(current)) {
        throw new DomainError("VALIDATION_FAILED", "Non-finite numbers are not valid JSON.");
      }
      return JSON.stringify(Object.is(current, -0) ? 0 : current);
    }
    if (Array.isArray(current)) {
      if (ancestors.has(current)) {
        throw new DomainError("VALIDATION_FAILED", "Circular JSON is not supported.");
      }
      ancestors.add(current);
      const parts: string[] = [];
      for (let index = 0; index < current.length; index += 1) {
        if (!(index in current)) {
          throw new DomainError("VALIDATION_FAILED", "Sparse arrays are not supported.");
        }
        parts.push(visit(current[index]));
      }
      ancestors.delete(current);
      return `[${parts.join(",")}]`;
    }
    if (isRecord(current)) {
      if (ancestors.has(current)) {
        throw new DomainError("VALIDATION_FAILED", "Circular JSON is not supported.");
      }
      ancestors.add(current);
      const parts = Object.keys(current)
        .sort()
        .map((key) => {
          const item = current[key];
          if (item === undefined) {
            throw new DomainError("VALIDATION_FAILED", "Undefined values are not valid JSON.");
          }
          return `${JSON.stringify(key)}:${visit(item)}`;
        });
      ancestors.delete(current);
      return `{${parts.join(",")}}`;
    }
    throw new DomainError("VALIDATION_FAILED", "Only JSON-compatible values are supported.");
  };

  return visit(value);
}

export function sha256Hex(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

export function assertProjectOwner(
  project: { ownerUserId: string } | null,
  authenticatedUserId: string,
): void {
  if (!project || project.ownerUserId !== authenticatedUserId) {
    // Deliberately identical for missing and non-owned projects.
    throw new DomainError("NOT_FOUND", "Project not found.");
  }
}

const allowedTransitions: Record<RequestState, readonly RequestState[]> = {
  DRAFT: ["SUBMITTED", "CANCELLED"],
  SUBMITTED: ["NEEDS_INFORMATION", "SPECIFICATION_READY", "CANCELLED", "FAILED"],
  NEEDS_INFORMATION: ["SUBMITTED", "CANCELLED"],
  SPECIFICATION_READY: ["PENDING_APPROVAL", "CANCELLED"],
  PENDING_APPROVAL: ["APPROVED", "REJECTED", "CANCELLED"],
  APPROVED: [],
  REJECTED: [],
  CANCELLED: [],
  FAILED: [],
};

export function transitionRequest(
  current: RequestAggregate,
  target: RequestState,
  expectedVersion: number,
  options: { verifiedFailureEvidence?: boolean } = {},
): RequestAggregate {
  if (!Number.isInteger(current.rowVersion) || current.rowVersion < 1) {
    throw new DomainError("VALIDATION_FAILED", "Current row version is invalid.");
  }
  if (expectedVersion !== current.rowVersion) {
    throw new DomainError("CONFLICT", "The request has changed. Refresh and retry.");
  }
  if (!allowedTransitions[current.state].includes(target)) {
    throw new DomainError("INVALID_TRANSITION", "This request state transition is not allowed.");
  }
  if (target === "FAILED" && options.verifiedFailureEvidence !== true) {
    throw new DomainError("INVALID_TRANSITION", "Failure requires verified processing evidence.");
  }

  return { state: target, rowVersion: current.rowVersion + 1 };
}
