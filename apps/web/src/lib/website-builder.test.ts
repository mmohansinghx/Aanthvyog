import { describe, expect, it } from "vitest";
import { buildWebsiteHtml, recommendPaletteId } from "@/lib/website-builder";

describe("website builder starter", () => {
  it("generates a responsive static page using the selected palette", () => {
    const html = buildWebsiteHtml({
      prompt: "A project management platform for independent teams.",
      brandName: "Northstar",
      category: "saas",
      paletteId: "midnight",
    });
    expect(html).toContain('<meta name="viewport"');
    expect(html).toContain("--primary:#14213d");
    expect(html).toContain("Northstar");
    expect(html).toContain("Make complex work feel simple.");
  });

  it("escapes user-provided brand and prompt content before inserting it into HTML", () => {
    const html = buildWebsiteHtml({
      prompt: "<script>alert('x')</script> is not markup",
      brandName: "<img src=x onerror=alert(1)>",
      category: "business",
      paletteId: "forest",
    });
    expect(html).not.toContain("<img src=x");
    expect(html).not.toContain("<script>alert");
    expect(html).toContain("&lt;img");
  });

  it("recommends a palette based on the brief and category", () => {
    expect(recommendPaletteId("AI finance dashboard", "saas")).toBe("midnight");
    expect(recommendPaletteId("Organic garden shop", "business")).toBe("forest");
    expect(recommendPaletteId("Personal photography portfolio", "portfolio")).toBe("violet");
  });
});
