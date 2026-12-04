"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export function HeroPrompt() {
  const [idea, setIdea] = useState("");
  const router = useRouter();

  function submitIdea(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = idea.trim();
    if (trimmed.length < 10) return;
    router.push("/projects/new?idea=" + encodeURIComponent(trimmed));
  }

  return (
    <form className="hero-prompt" onSubmit={submitIdea}>
      <label className="hero-prompt-label" htmlFor="hero-idea">
        WHAT WOULD YOU LIKE TO BUILD?
      </label>
      <textarea
        id="hero-idea"
        value={idea}
        onChange={(event) => setIdea(event.target.value)}
        placeholder="Describe your website, app or product idea..."
        rows={3}
        minLength={10}
        maxLength={1200}
        required
      />
      <div className="hero-prompt-footer">
        <span>Start with an idea · refine it in your workspace</span>
        <button className="hero-send-button" type="submit" disabled={idea.trim().length < 10} aria-label="Send idea to project builder">
          <span className="hero-send-label">Start building</span>
          <span className="hero-send-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </div>
    </form>
  );
}
