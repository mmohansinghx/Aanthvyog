import { describe, expect, it } from "vitest";
import { generatePresentation } from "./presentation-generator";

describe("generatePresentation", () => {
  it("returns a ZIP-based PowerPoint package", () => {
    const file = generatePresentation({ title: "Campus Innovation", topic: "A campus innovation project for students", audience: "College reviewers", slideCount: 6, tone: "professional" });
    expect(file[0]).toBe(0x50);
    expect(file[1]).toBe(0x4b);
    expect(file.length).toBeGreaterThan(3000);
  });
});
