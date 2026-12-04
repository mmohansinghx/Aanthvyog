import Link from "next/link";
import { HeroPrompt } from "@/components/hero-prompt";
import { demoProjects } from "@/lib/demo-data";

function Glyph({ name }: { name: string }) {
  const paths: Record<string, string> = {
    home: "M3 10.5 12 3l9 7.5M5.5 9.5V21h13V9.5M9 21v-7h6v7",
    folder: "M3 6.5h7l2 2H21v10.5H3z",
    agents: "M12 2.8 14 9l6.2 3-6.2 2.1-2 6.1-2.1-6.1L3.8 12 10 9z",
    grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    presentation: "M3 4h18v13H3zM12 17v4M8 21h8M8 9h8M8 13h5",
    rocket: "M14 4c3-2 6-1 6-1s1 3-1 6l-6 6-5-5zM8 10l-4 1-2 5 6-1M14 16l-1 5 5-2 1-4M8 18l-3 3",
    chart: "M4 20V11M10 20V4M16 20v-7M22 20H2",
    search: "m20 20-4.5-4.5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
    bell: "M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4",
    arrow: "M4 12h15M13 6l6 6-6 6",
    code: "m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14",
    phone: "M7 2h10v20H7zM10 18h4",
    bot: "M12 3v3M8 10h.01M16 10h.01M7 7h10a3 3 0 0 1 3 3v8H4v-8a3 3 0 0 1 3-3zM9 18v3M15 18v3",
    sparkle: "M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8zM19 16l1 2.5 2.5 1-2.5 1L19 23l-1-2.5-2.5-1 2.5-1z",
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name] ?? paths.sparkle} /></svg>;
}

const tools = [
  { title: "Website Builder", copy: "Create modern websites from a simple idea.", icon: "code", href: "/projects/new", action: "Start building" },
  { title: "App Builder", copy: "Shape a full-stack web app with a clear brief.", icon: "phone", href: "/projects/new", action: "Create an app" },
  { title: "PPT Studio", copy: "Plan polished presentations and pitch decks.", icon: "presentation", href: "/projects/new", action: "Plan a deck" },
  { title: "AI Agents", copy: "Explore the planned Architect, Engineer and QA roles.", icon: "bot", href: "#agents", action: "Meet the agents" },
];

export default function Home() {
  return (
    <main className="command-home" id="home">
      <aside className="command-sidebar">
        <Link href="/" className="command-brand" aria-label="AANTVYOG home">
          <span className="brand-symbol">A</span><span>AANTVYOG</span>
        </Link>
        <nav className="command-nav" aria-label="Main navigation">
          <a className="command-nav-link active" href="#home"><Glyph name="home" />Home</a>
          <a className="command-nav-link" href="#recent-projects"><Glyph name="folder" />Projects</a>
          <a className="command-nav-link" href="#agents"><Glyph name="agents" />AI Agents</a>
          <a className="command-nav-link" href="#toolkit"><Glyph name="grid" />Template Studio</a>
          <a className="command-nav-link" href="#ppt-studio"><Glyph name="presentation" />PPT Studio</a>
          <a className="command-nav-link" href="#publishing"><Glyph name="rocket" />Deployments</a>
          <span className="command-nav-divider" />
          <a className="command-nav-link" href="/access"><Glyph name="chart" />Workspace status</a>
        </nav>
        <div className="sidebar-bottom-card">
          <span className="sidebar-card-mark"><Glyph name="sparkle" /></span>
          <strong>Your ideas, in one workspace.</strong>
          <p>Start with a brief. Review every step before anything is executed.</p>
          <Link href="/access">View workspace status <Glyph name="arrow" /></Link>
        </div>
        <div className="command-profile">
          <span className="profile-avatar">A</span>
          <span><strong>Workspace preview</strong><small>Local demo · not signed in</small></span>
          <span className="profile-dots">•••</span>
        </div>
      </aside>

      <section className="command-main">
        <header className="command-topbar">
          <nav aria-label="Quick links"><a href="#toolkit">Build</a><a href="#agents">Agents</a><a href="#toolkit">Templates</a><a href="#about">Resources</a></nav>
          <div className="command-top-actions"><a href="#recent-projects" aria-label="Recent projects"><Glyph name="search" /></a><a href="/access" aria-label="Workspace status"><Glyph name="bell" /></a><Link className="topbar-access" href="/login">Sign in</Link><span className="top-avatar">A</span></div>
        </header>

        <div className="command-content">
          <section className="command-hero">
            <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
            <div className="hero-pill"><Glyph name="sparkle" /> AI WORKSPACE FOR BUILDERS</div>
            <h1>Build with <span>AANTVYOG</span></h1>
            <p className="command-hero-copy">Turn your ideas into websites, apps, and presentations —<br className="desktop-break" /> with a team of specialized AI agents.</p>
            <HeroPrompt />
            <div className="prompt-types" aria-label="Supported project types">
              <span><Glyph name="grid" /> Website</span><span><Glyph name="phone" /> Web App</span><span><Glyph name="presentation" /> Presentation</span><span><Glyph name="sparkle" /> Other</span>
            </div>
          </section>

          <section className="tool-grid" id="toolkit" aria-label="Build tools">
            {tools.map((tool) => <Link className="tool-card" href={tool.href} key={tool.title} id={tool.title === "PPT Studio" ? "ppt-studio" : undefined}>
              <span className="tool-icon"><Glyph name={tool.icon} /></span><span className="tool-arrow"><Glyph name="arrow" /></span>
              <h2>{tool.title}</h2><p>{tool.copy}</p><span className="tool-action">{tool.action} <Glyph name="arrow" /></span>
            </Link>)}
          </section>

          <section className="recent-section" id="recent-projects">
            <div className="recent-heading"><div><span className="recent-heading-icon"><Glyph name="folder" /></span><h2>Recent Projects</h2><span className="sample-label">SAMPLE DATA</span></div><Link href="/dashboard">View workspace <Glyph name="arrow" /></Link></div>
            <div className="recent-grid">
              {demoProjects.map((project) => <Link className="recent-project" href={`/projects/${project.id}`} key={project.id}>
                <span className="recent-project-icon">{project.name.slice(0, 1)}</span><span className="recent-project-info"><strong>{project.name}</strong><small>{project.summary}</small><em>{project.updated} · Preview record</em></span><span className="recent-project-arrow"><Glyph name="arrow" /></span>
              </Link>)}
              <Link className="recent-project recent-project-new" href="/projects/new"><span className="new-project-plus">+</span><span className="recent-project-info"><strong>Start a new project</strong><small>Turn your next idea into a structured brief.</small><em>New project request</em></span><span className="recent-project-arrow"><Glyph name="arrow" /></span></Link>
            </div>
          </section>

          <section className="agents-strip" id="agents"><div><span className="eyebrow">PLANNED AGENT WORKFLOW</span><h2>Specialists. One coordinated team.</h2><p>Architect → Engineer → QA & Delivery. Agent execution is not connected yet.</p></div><Link href="/access">See what is connected <Glyph name="arrow" /></Link></section>
          <footer className="command-footer" id="about"><span>© AANTVYOG · Intelligence. United.</span><span>Interface preview · Sample projects only · No AI execution yet</span><Link href="/access">Access status</Link></footer>
          <span id="publishing" className="anchor-target" />
        </div>
      </section>
    </main>
  );
}
