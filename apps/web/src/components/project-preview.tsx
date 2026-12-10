"use client";

import { useState } from "react";
import { previewDevices } from "@/lib/workspace-demo-data";

export function ProjectPreview() {
  const [device, setDevice] = useState<(typeof previewDevices)[number]>("Desktop");
  return <div className="preview-device-shell">
    <div className="preview-device-toolbar" role="group" aria-label="Preview size">
      {previewDevices.map((item) => <button type="button" className={device === item ? "is-selected" : ""} aria-pressed={device === item} onClick={() => setDevice(item)} key={item}>{item}</button>)}
      <span>Static layout concept · no application running</span>
    </div>
    <div className={`static-product-preview device-${device.toLowerCase()}`}>
      <div className="static-product-nav"><strong>Studio flow</strong><span>Bookings</span><span>Follow-ups</span><span>Team</span><span className="static-product-avatar">S</span></div>
      <div className="static-product-content"><p className="eyebrow">MONDAY, 16 NOVEMBER · SAMPLE</p><h3>Your studio at a glance</h3><p className="static-product-subtitle">A static interface sketch using invented example details.</p>
        <div className="static-preview-metrics"><article><small>THIS WEEK</small><strong>12 bookings</strong></article><article><small>NEEDS FOLLOW-UP</small><strong>3 items</strong></article><article><small>TEAM</small><strong>4 members</strong></article></div>
        <div className="static-preview-row"><span>09:30</span><strong>Morning session</strong><span>Confirmed</span></div><div className="static-preview-row"><span>13:00</span><strong>Planning review</strong><span>Needs review</span></div><div className="static-preview-row"><span>16:15</span><strong>Studio tour</strong><span>Confirmed</span></div>
      </div>
    </div>
  </div>;
}
