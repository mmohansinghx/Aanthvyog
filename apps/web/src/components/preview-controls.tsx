"use client";

import { useState } from "react";

export function PreviewControls() {
  const [openPanel, setOpenPanel] = useState<"notifications" | "profile" | null>(null);
  const panelCopy = openPanel === "notifications"
    ? { title: "Notifications are not connected", body: "This preview has no notification service or live events." }
    : { title: "No signed-in account", body: "Authentication and account settings are not available in this local preview." };

  return (
    <div className="preview-controls">
      <button className="icon-button" type="button" aria-label="Notifications" aria-expanded={openPanel === "notifications"} onClick={() => setOpenPanel(openPanel === "notifications" ? null : "notifications")}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg>
      </button>
      <button className="profile-trigger" type="button" aria-label="Profile status" aria-expanded={openPanel === "profile"} onClick={() => setOpenPanel(openPanel === "profile" ? null : "profile")}>
        <span className="profile-avatar" aria-hidden="true">A</span><span>Preview</span><span aria-hidden="true">⌄</span>
      </button>
      {openPanel ? <div className="preview-popover" role="status"><strong>{panelCopy.title}</strong><p>{panelCopy.body}</p><button type="button" onClick={() => setOpenPanel(null)}>Close</button></div> : null}
    </div>
  );
}
