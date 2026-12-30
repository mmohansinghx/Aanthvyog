"use client";

import { useMemo, useState } from "react";
import { buildWebsiteHtml, recommendPaletteId, sitePalettes, type WebsiteBrief } from "@/lib/website-builder";

const starterPrompt = "A premium SaaS platform that helps small teams manage projects, clients and daily operations from one clear workspace.";

export function WebsiteBuilder() {
  const [prompt, setPrompt] = useState(starterPrompt);
  const [brandName, setBrandName] = useState("Northstar");
  const [category, setCategory] = useState<WebsiteBrief["category"]>("saas");
  const [paletteChoice, setPaletteChoice] = useState("auto");
  const [html, setHtml] = useState("");
  const [error, setError] = useState("");

  const recommendedId = useMemo(() => recommendPaletteId(prompt, category), [prompt, category]);
  const activePaletteId = paletteChoice === "auto" ? recommendedId : paletteChoice;
  const activePalette = sitePalettes.find((palette) => palette.id === activePaletteId) ?? sitePalettes[0];

  function generate() {
    if (prompt.trim().length < 20) {
      setError("Add a little more detail (at least 20 characters) so the builder can shape the page.");
      return;
    }
    setError("");
    setHtml(buildWebsiteHtml({ prompt, brandName, category, paletteId: activePaletteId }));
  }

  function download() {
    if (!html) return;
    const file = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${(brandName.trim() || "aantvyog-website").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.html`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  return <div className="website-builder">
    <section className="builder-brief panel">
      <div className="builder-panel-heading"><div><p className="eyebrow">YOUR IDEA</p><h2>Describe the website</h2></div><span className="builder-step">01 / BRIEF</span></div>
      <label className="builder-label" htmlFor="builder-prompt">What should we build?</label>
      <textarea id="builder-prompt" className="builder-prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)} rows={6} maxLength={1200} placeholder="Describe the website, audience, purpose and important sections…" />
      <div className="builder-field-row"><label className="builder-field"><span>Brand or website name</span><input value={brandName} onChange={(event) => setBrandName(event.target.value)} maxLength={48} /></label><label className="builder-field"><span>Website type</span><select value={category} onChange={(event) => setCategory(event.target.value as WebsiteBrief["category"])}><option value="saas">SaaS / software</option><option value="business">Business website</option><option value="portfolio">Portfolio / creative</option></select></label></div>
      <div className="builder-palette-heading"><div><p className="builder-label">Visual direction</p><p className="builder-helper">Choose a palette or let AANTVYOG recommend one.</p></div><span className="builder-auto-tag">SMART RECOMMENDATION</span></div>
      <label className="builder-palette-option"><input type="radio" name="builder-palette" checked={paletteChoice === "auto"} onChange={() => setPaletteChoice("auto")} /><span><strong>Recommend for me</strong><small>{activePalette.name} · selected from your brief</small></span><span className="builder-swatch"><i style={{ background: activePalette.primary }} /><i style={{ background: activePalette.accent }} /><i style={{ background: activePalette.background }} /></span></label>
      <div className="builder-palette-grid">{sitePalettes.map((palette) => <label className={paletteChoice === palette.id ? "builder-palette-card is-selected" : "builder-palette-card"} key={palette.id}><input type="radio" name="builder-palette" value={palette.id} checked={paletteChoice === palette.id} onChange={() => setPaletteChoice(palette.id)} /><span className="builder-swatch"><i style={{ background: palette.primary }} /><i style={{ background: palette.accent }} /><i style={{ background: palette.background }} /></span><strong>{palette.name}</strong></label>)}</div>
      {error ? <p className="builder-error" role="alert">{error}</p> : null}
      <div className="builder-actions"><button className="button button-primary" type="button" onClick={generate}>Generate website preview <span aria-hidden="true">↗</span></button><span className="builder-helper">Local generation · no API key required</span></div>
      <div className="builder-engine-note"><strong>Builder engine status:</strong> This first milestone uses a curated local layout engine. External AI models are not connected yet, so it does not claim to generate AI-written code.</div>
    </section>
    <section className="builder-preview-panel panel">
      <div className="builder-panel-heading"><div><p className="eyebrow">LIVE CANVAS</p><h2>Website preview</h2></div><span className={html ? "builder-preview-status is-ready" : "builder-preview-status"}>{html ? "PREVIEW READY" : "WAITING FOR GENERATION"}</span></div>
      {html ? <><div className="builder-preview-toolbar"><span><i /> Desktop preview · sandboxed</span><button type="button" className="button button-outline button-small" onClick={download}>Download HTML ↓</button></div><iframe className="builder-iframe" title="Generated website preview" sandbox="" srcDoc={html} /></> : <div className="builder-preview-empty"><span className="builder-preview-mark">✳</span><h3>Your website will appear here.</h3><p>Describe your idea, choose a visual direction and generate the first preview.</p><div className="builder-preview-skeleton"><span /><span /><span /></div></div>}
      <p className="builder-preview-footnote">Preview runs in an isolated frame. This starter exports a static HTML page; backend, authentication and database features are not generated yet.</p>
    </section>
  </div>;
}
