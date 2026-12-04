import { NextResponse } from "next/server";
import { generatePresentation, type DeckInput } from "@/lib/presentation-generator";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const body = await request.json() as Partial<DeckInput>;
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";
    const title = typeof body.title === "string" ? body.title.trim() : topic;
    const audience = typeof body.audience === "string" ? body.audience.trim() : "General audience";
    const slideCount = Number(body.slideCount ?? 6);
    const tone = typeof body.tone === "string" ? body.tone : "professional";
    if (topic.length < 8 || topic.length > 500) return NextResponse.json({ error: "Topic must be between 8 and 500 characters." }, { status: 400 });
    if (title.length > 90 || audience.length > 120) return NextResponse.json({ error: "Title or audience is too long." }, { status: 400 });
    if (!Number.isInteger(slideCount) || slideCount < 3 || slideCount > 10) return NextResponse.json({ error: "Choose between 3 and 10 slides." }, { status: 400 });
    if (!["professional", "creative", "minimal"].includes(tone)) return NextResponse.json({ error: "Choose a valid visual direction." }, { status: 400 });
    const bytes = generatePresentation({ title, topic, audience, slideCount, tone });
    const filename = `${(title || "aantvyog-presentation").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "aantvyog-presentation"}.pptx`;
    return new Response(Buffer.from(bytes), { headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation", "Content-Disposition": `attachment; filename="${filename}"`, "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Unable to create the presentation. Please try again." }, { status: 400 });
  }
}
