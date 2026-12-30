export type SitePalette = {
  id: string;
  name: string;
  primary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
};

export const sitePalettes: SitePalette[] = [
  { id: "midnight", name: "Midnight blue", primary: "#14213d", accent: "#4f7cff", background: "#f5f7fb", surface: "#ffffff", text: "#172033", muted: "#667085" },
  { id: "forest", name: "Forest green", primary: "#183b32", accent: "#6c9b78", background: "#f4f7f2", surface: "#ffffff", text: "#1d2b24", muted: "#66746a" },
  { id: "violet", name: "Modern violet", primary: "#35205c", accent: "#9670ef", background: "#f7f5fc", surface: "#ffffff", text: "#211b30", muted: "#746d82" },
  { id: "sunset", name: "Warm terracotta", primary: "#713f32", accent: "#d88762", background: "#fbf5f0", surface: "#fffdfb", text: "#30221d", muted: "#806e65" },
  { id: "mono", name: "Minimal monochrome", primary: "#171717", accent: "#777777", background: "#f5f5f5", surface: "#ffffff", text: "#171717", muted: "#666666" },
];

export type WebsiteBrief = {
  prompt: string;
  brandName: string;
  category: "saas" | "business" | "portfolio";
  paletteId: string;
};

function escapeHtml(value: string) {
  const entities: Record<string, string> = {
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (character) => entities[character] ?? character);
}
function sentenceFromPrompt(prompt: string) {
  const clean = prompt.trim().replace(/\s+/g, " ");
  if (!clean) return "A better way to bring your next big idea to life.";
  const first = clean.split(/[.!?]/)[0];
  return first.length > 115 ? first.slice(0, 112) + "…" : first;
}

export function buildWebsiteHtml(brief: WebsiteBrief) {
  const palette = sitePalettes.find((item) => item.id === brief.paletteId) ?? sitePalettes[0];
  const brand = escapeHtml(brief.brandName.trim() || "Northstar");
  const description = escapeHtml(sentenceFromPrompt(brief.prompt));
  const categoryLabel = brief.category === "saas" ? "SOFTWARE, MADE CLEAR" : brief.category === "business" ? "BUILT AROUND YOUR BUSINESS" : "A DISTINCT DIGITAL PRESENCE";
  const headline = brief.category === "saas" ? "Make complex work feel simple." : brief.category === "business" ? "A better way to move business forward." : "Thoughtful work deserves a remarkable home.";
  const subhead = brief.category === "saas"
    ? "Bring your team, workflows and important decisions into one focused workspace."
    : brief.category === "business"
      ? "A clear, confident digital experience that helps customers understand what you do and take the next step."
      : "A considered collection of ideas, selected work and the thinking behind every detail.";
  const cards = brief.category === "saas"
    ? [["One clear workspace", "Keep projects, people and priorities connected."], ["Less busywork", "Turn repeatable tasks into dependable workflows."], ["Better visibility", "Know what is moving and what needs attention."]]
    : brief.category === "business"
      ? [["A clear first impression", "Explain your offer with confidence and clarity."], ["A smoother journey", "Help visitors find the right information quickly."], ["Built to grow", "Create a foundation for your next chapter."]]
      : [["Selected work", "A focused view of projects and outcomes."], ["The approach", "A little about the process and point of view."], ["Let's connect", "A simple path from introduction to conversation."]];
  const cardsHtml = cards.map(([title, copy], index) => `<article class="card"><span class="number">0${index + 1}</span><h3>${title}</h3><p>${copy}</p></article>`).join("");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${description}"><title>${brand} — A better way forward</title>
<style>
:root{--primary:${palette.primary};--accent:${palette.accent};--bg:${palette.background};--surface:${palette.surface};--text:${palette.text};--muted:${palette.muted}}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.65 Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}a{color:inherit;text-decoration:none}.wrap{width:min(1120px,calc(100% - 48px));margin:auto}.nav{height:82px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid color-mix(in srgb,var(--text) 10%,transparent)}.brand{font-size:17px;font-weight:800;letter-spacing:-.04em}.navlinks{display:flex;gap:28px;color:var(--muted);font-size:13px}.navcta,.primary{background:var(--primary);color:#fff;border-radius:999px;padding:12px 20px;font-size:13px;font-weight:700}.hero{padding:105px 0 96px;max-width:850px}.eyebrow{color:var(--accent);font-size:11px;font-weight:800;letter-spacing:.16em}.hero h1{font-size:clamp(46px,7vw,82px);line-height:1.02;letter-spacing:-.075em;margin:20px 0 22px;max-width:850px}.hero p{max-width:610px;color:var(--muted);font-size:18px}.actions{display:flex;align-items:center;gap:22px;margin-top:32px}.secondary{font-size:13px;font-weight:700}.proof{margin-top:60px;padding:17px 0;border-top:1px solid color-mix(in srgb,var(--text) 12%,transparent);color:var(--muted);font-size:12px}.section{padding:76px 0}.sectionhead{max-width:570px;margin-bottom:30px}.sectionhead h2{font-size:clamp(30px,4vw,46px);line-height:1.1;letter-spacing:-.055em;margin:10px 0}.sectionhead p,.card p{color:var(--muted)}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.card{background:var(--surface);border:1px solid color-mix(in srgb,var(--text) 10%,transparent);border-radius:16px;padding:27px;min-height:220px}.number{color:var(--accent);font-size:11px;font-weight:800}.card h3{font-size:20px;letter-spacing:-.035em;margin:35px 0 8px}.cta{background:var(--primary);color:#fff;border-radius:22px;padding:48px;display:flex;justify-content:space-between;align-items:center;gap:30px}.cta h2{font-size:clamp(28px,4vw,42px);letter-spacing:-.05em;line-height:1.1;margin:8px 0}.cta p{color:#ffffffbd;max-width:480px}.cta a{background:#fff;color:var(--primary);padding:13px 20px;border-radius:999px;font-size:13px;font-weight:800;white-space:nowrap}footer{padding:36px 0;color:var(--muted);font-size:12px;display:flex;justify-content:space-between;gap:20px}
@media(max-width:700px){.navlinks{display:none}.hero{padding:72px 0}.grid{grid-template-columns:1fr}.card{min-height:170px}.card h3{margin-top:22px}.cta{padding:30px;display:block}.cta a{display:inline-block;margin-top:14px}footer{display:block}.wrap{width:min(100% - 32px,1120px)}}
</style></head><body><header class="wrap"><nav class="nav"><a class="brand" href="#">${brand}</a><div class="navlinks"><a href="#benefits">Why us</a><a href="#approach">Approach</a><a href="#contact">Contact</a></div><a class="navcta" href="#contact">Get started ↗</a></nav></header>
<main><section class="wrap hero"><div class="eyebrow">${categoryLabel}</div><h1>${headline}</h1><p>${subhead} ${description}</p><div class="actions"><a class="primary" href="#contact">Explore what’s possible ↗</a><a class="secondary" href="#benefits">Discover more ↓</a></div><div class="proof">Designed around clarity · Made for real people · Ready to grow</div></section>
<section class="section" id="benefits"><div class="wrap"><div class="sectionhead"><div class="eyebrow">THE DIFFERENCE</div><h2>Everything has a place. Every detail has a purpose.</h2><p>A focused experience that makes the important things easier to understand and act on.</p></div><div class="grid">${cardsHtml}</div></div></section>
<section class="wrap section" id="approach"><div class="cta" id="contact"><div><div class="eyebrow" style="color:#fff9">A GOOD NEXT STEP</div><h2>Ready to make progress?</h2><p>Tell us what you are working towards. We’ll help you find a clear way forward.</p></div><a href="mailto:hello@example.com">Start a conversation ↗</a></div></section></main>
<footer class="wrap"><span>© ${new Date().getFullYear()} ${brand}. All rights reserved.</span><span>Made with intention.</span></footer></body></html>`;
}
export function recommendPaletteId(prompt: string, category: WebsiteBrief["category"]) {
  const text = prompt.toLowerCase();
  if (/finance|bank|fintech|software|saas|technology|ai |artificial intelligence|security/.test(text) || category === "saas") return "midnight";
  if (/food|coffee|organic|nature|wellness|garden|sustainab/.test(text)) return "forest";
  if (/creative|design|artist|photography|portfolio|studio/.test(text) || category === "portfolio") return "violet";
  if (/fashion|beauty|restaurant|hotel|interior|real estate/.test(text)) return "sunset";
  return category === "business" ? "forest" : "midnight";
}
