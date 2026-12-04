import Link from "next/link";
import { getCurrentUser } from "@/lib/supabase-auth";
import { redirect } from "next/navigation";
import { Wordmark } from "@/components/ui";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await getCurrentUser().catch(() => null);
  if (user) redirect("/dashboard");
  const { error } = await searchParams;

  return (
    <main className="access-page">
      <header className="access-header"><Wordmark /><Link className="back-link" href="/">← Back to home</Link></header>
      <section className="access-card">
        <div className="access-icon" aria-hidden="true"><span>✳</span></div>
        <p className="eyebrow">AANTVYOG WORKSPACE</p>
        <h1>Sign in to continue.</h1>
        <p className="access-copy">Use your GitHub account to access your private project workspace.</p>
        {error ? <p className="field-error" role="alert">Sign-in could not be completed ({error}). Check the Supabase provider settings and try again.</p> : null}
        <a className="button button-dark button-full" href="/auth/login">Continue with GitHub <span aria-hidden="true">↗</span></a>
        <p className="access-footnote">Your GitHub credentials are handled by GitHub. AANTVYOG does not ask for your GitHub password.</p>
      </section>
      <footer className="access-footer"><Wordmark /><span>Intelligence. United.</span></footer>
    </main>
  );
}
