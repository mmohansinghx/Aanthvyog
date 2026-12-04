import Link from "next/link";
import { Wordmark } from "@/components/ui";

export default function AccessStatusPage() {
  return (
    <main className="access-page">
      <header className="access-header"><Wordmark /><Link className="back-link" href="/">← Back to home</Link></header>
      <section className="access-card">
        <div className="access-icon" aria-hidden="true"><span>◌</span></div>
        <p className="eyebrow">ACCOUNT ACCESS · AUTH FOUNDATION</p>
        <h1>Sign in to your workspace.</h1>
        <p className="access-copy">GitHub OAuth sign-in is being connected to this workspace. Project saving and database-backed dashboard data are the next implementation step.</p>
        <div className="access-status-list">
          <div><span className="status-check">✓</span><span><strong>Supabase project and projects table</strong><small>Database table and owner-based row security are configured.</small></span><b>CONFIGURED</b></div>
          <div><span className="status-pending">◷</span><span><strong>GitHub sign-in flow</strong><small>OAuth app and server callback code are configured; end-to-end testing remains.</small></span><b>TEST PENDING</b></div>
          <div><span className="status-pending">◷</span><span><strong>Project persistence</strong><small>Dashboard and request form still need database integration.</small></span><b>NEXT</b></div>
        </div>
        <Link className="button button-dark button-full" href="/login">Continue to sign in <span aria-hidden="true">↗</span></Link>
        <p className="access-footnote">Never share OAuth client secrets or private access tokens.</p>
      </section>
      <footer className="access-footer"><Wordmark /><span>AANTVYOG · Intelligence. United.</span></footer>
    </main>
  );
}
