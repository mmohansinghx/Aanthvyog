import Link from "next/link";
import type { ReactNode } from "react";
import { PreviewControls } from "@/components/preview-controls";
import { DemoBadge, DemoNotice, Wordmark } from "@/components/ui";

const navigation = [
  { href: "/dashboard", label: "Dashboard", glyph: "▦", group: "Workspace" },
  { href: "/projects", label: "Projects", glyph: "◫", group: "Workspace" },
  { href: "/projects/new", label: "Create project", glyph: "+", group: "Workspace" },
  { href: "/builder", label: "Website builder", glyph: "▣", group: "Build" },
  { href: "/assistant", label: "Requirements assistant", glyph: "✳", group: "Build" },
  { href: "/agents", label: "Agents", glyph: "◇", group: "Build" },
  { href: "/approvals", label: "Approvals", glyph: "✓", group: "Build" },
  { href: "/activity", label: "Activity", glyph: "↗", group: "Build" },
  { href: "/settings", label: "Settings", glyph: "⚙", group: "Account" },
];

function isNavigationItemActive(item: { href: string; label: string }, active: string) {
  return (item.href === "/dashboard" && active === "overview")
    || item.label.toLowerCase().replaceAll(" ", "-") === active
    || (item.href === "/projects" && active === "projects");
}

export function ProductShell({ children, active = "dashboard" }: { children: ReactNode; active?: string }) {
  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <div className="sidebar-brand"><Wordmark /></div>
        <div className="workspace-switcher"><span className="workspace-switcher-mark">A</span><span><strong>Demo workspace</strong><small>Local preview</small></span><span className="switcher-caret" aria-hidden="true">⌄</span></div>
        <nav className="side-nav">
          {(["Workspace", "Build", "Account"] as const).map((group) => <div className="nav-group" key={group}>
            <p className="nav-caption">{group}</p>
            {navigation.filter((item) => item.group === group).map((item) => {
              const selected = isNavigationItemActive(item, active);
              return <Link className={`side-nav-link${selected ? " is-active" : ""}`} href={item.href} key={item.href} aria-current={selected ? "page" : undefined}>
                <span className="side-nav-glyph" aria-hidden="true">{item.glyph}</span><span>{item.label}</span>{item.href === "/projects" ? <DemoBadge>2</DemoBadge> : null}
              </Link>;
            })}
          </div>)}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-note"><span className="sidebar-note-mark" aria-hidden="true">✳</span><p>Clear requests.<br />Thoughtful next steps.</p><span>MILESTONE 1 · DESIGN PREVIEW</span></div>
        <div className="sidebar-footer"><div className="preview-avatar" aria-hidden="true">A</div><div><strong>Preview only</strong><span>No signed-in user</span></div><DemoBadge>DEMO</DemoBadge></div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="mobile-brand"><Wordmark /></div>
          <div className="breadcrumb"><span>Workspace</span><span aria-hidden="true">/</span><strong>Product preview</strong></div>
          <div className="topbar-actions"><span className="preview-chip"><span className="preview-chip-dot" />Demo data</span><PreviewControls /></div>
        </header>
        <nav className="mobile-nav" aria-label="Workspace navigation">{navigation.map((item) => {
          const selected = isNavigationItemActive(item, active);
          return <Link className={selected ? "is-active" : undefined} aria-current={selected ? "page" : undefined} href={item.href} key={item.href}>{item.label}</Link>;
        })}</nav>
        <main className="main-content"><DemoNotice />{children}</main>
        <footer className="app-footer"><span>AANTVYOG · Intelligence. United.</span><span>Local UI preview · no services connected</span><Link href="/">Public overview</Link></footer>
      </div>
    </div>
  );
}
