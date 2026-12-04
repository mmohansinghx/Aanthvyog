import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon, DemoBadge, DemoNotice, Wordmark } from "@/components/ui";
import { getCurrentUser } from "@/lib/supabase-auth";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/auth-actions";

const navigation = [
  { href: "/dashboard", label: "Overview", icon: "overview" },
  { href: "/dashboard#projects", label: "Projects", icon: "projects" },
  { href: "/dashboard#agent-activity", label: "AI Agents", icon: "agents", planned: true },
  { href: "/projects/new", label: "Template Studio", icon: "templates", planned: true },
  { href: "/projects/new", label: "PPT Studio", icon: "presentation", planned: true },
  { href: "/access", label: "Deployments", icon: "deployments", planned: true },
];

function NavGlyph({ type }: { type: string }) {
  if (type === "agents") return <svg aria-hidden="true" viewBox="0 0 20 20"><path d="m10 2 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" /></svg>;
  if (type === "templates") return <svg aria-hidden="true" viewBox="0 0 20 20"><rect x="2.5" y="2.5" width="6" height="6" rx="1" /><rect x="11.5" y="2.5" width="6" height="6" rx="1" /><rect x="2.5" y="11.5" width="6" height="6" rx="1" /><rect x="11.5" y="11.5" width="6" height="6" rx="1" /></svg>;
  if (type === "presentation") return <svg aria-hidden="true" viewBox="0 0 20 20"><rect x="2.5" y="3" width="15" height="10" rx="1" /><path d="M10 13v4m-4 0h8M6 7h8" /></svg>;
  if (type === "deployments") return <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M11 2c4-1 7 0 7 0s1 3 0 7l-6 6-5-5zM7 9l-4 1-1 5 6-1m5 0-1 4 5-1 1-4" /></svg>;
  if (type === "projects") {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20">
        <path d="M3 6.5h5l1.5 1.7H17v7.3H3z" />
        <path d="M3 6.5V5h5.4l1.4 1.5" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <rect x="3" y="3" width="5.5" height="5.5" rx="1.5" />
      <rect x="11.5" y="3" width="5.5" height="5.5" rx="1.5" />
      <rect x="3" y="11.5" width="5.5" height="5.5" rx="1.5" />
      <rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1.5" />
    </svg>
  );
}

export async function ProductShell({
  children,
  active = "overview",
}: {
  children: ReactNode;
  active?: "overview" | "projects";
}) {
  const user = await getCurrentUser().catch(() => null);
  if (!user) redirect("/login");

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <div className="sidebar-brand"><Wordmark /></div>
        <div className="workspace-label">
          <span className="workspace-label-dot" />
          <span>PRODUCT WORKSPACE</span>
        </div>
        <nav className="side-nav">
          <p className="nav-caption">Workspace</p>
          {navigation.map((item) => {
            const selected = item.label.toLowerCase() === active;
            return (
              <Link
                className={"side-nav-link" + (selected ? " is-active" : "")}
                href={item.href}
                key={item.href}
                aria-current={selected ? "page" : undefined}
              >
                <NavGlyph type={item.icon} />
                <span>{item.label}</span>
                {item.planned ? <span className="nav-planned">SOON</span> : item.label === "Projects" ? <DemoBadge /> : null}
              </Link>
            );
          })}
          <p className="nav-caption nav-caption-spaced">Build tools</p>
          <p className="nav-caption nav-caption-spaced">Account</p>
          <Link className="side-nav-link" href="/projects/new">
            <svg aria-hidden="true" viewBox="0 0 20 20">
              <path d="M10 4v12M4 10h12" />
            </svg>
            <span>New request</span>
          </Link>
          <Link className="side-nav-link" href="/access">
            <svg aria-hidden="true" viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="7" />
              <path d="M10 9v4M10 6.5v.1" />
            </svg>
            <span>Access status</span>
          </Link>
        </nav>

        <div className="sidebar-spacer" />
        <div className="sidebar-note">
          <span className="sidebar-note-mark" aria-hidden="true">✳</span>
          <p>Clear requests.<br />Thoughtful next steps.</p>
          <span>MILESTONE 1 · DESIGN PREVIEW</span>
        </div>
        <div className="sidebar-footer">
          <div className="preview-avatar" aria-hidden="true">A</div>
          <div><strong>{user.user_metadata?.user_name || user.email || "Signed-in user"}</strong><span>GitHub account</span></div>
          <SignOutButton />
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="mobile-brand"><Wordmark /></div>
          <div className="breadcrumb">
            <span>Workspace</span>
            <span aria-hidden="true">/</span>
            <strong>Preview</strong>
          </div>
          <div className="topbar-actions">
            <span className="preview-chip"><span className="preview-chip-dot" />Signed in</span>
            <Link className="topbar-access" href="/access">Access status</Link>
            <SignOutButton />\n            <SignOutButton />
          </div>
        </header>

        <nav className="mobile-nav" aria-label="Workspace navigation">
          <Link href="/dashboard">Overview</Link>
          <Link href="/dashboard#projects">Projects</Link>
          <Link href="/projects/new">New request</Link>
          <Link href="/access">Access</Link>
        </nav>

        <main className="main-content">
          <DemoNotice />
          {children}
        </main>
        <footer className="app-footer">
          <span>AANTVYOG · Intelligence. United.</span>
          <span>Sample interface · not a connected product</span>
          <Link href="/">Visit the overview <ArrowIcon direction="up-right" /></Link>
        </footer>
      </div>
    </div>
  );
}
