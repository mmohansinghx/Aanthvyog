# AANTVYOG local frontend preview

This folder contains the authorized local M1 frontend foundation. It is a UI preview, not the working authenticated product.

## Run locally on the verified side-by-side Node runtime

From the repository root in PowerShell:

```powershell
. .\apps\web\scripts\use-local-node.ps1
cd .\apps\web
npm ci
npm run dev
```

Open `http://127.0.0.1:3000`. The development server uses loopback by default; do not bind it to a public or shared network interface.

The helper temporarily prepends the already verified Node.js `24.22.3` directory to the current PowerShell process only. It does not edit the system Node installation or machine-wide PATH. That local runtime reports npm `11.19.1`. The package engine range permits patched Catalyst security-floor Node 22 and Node 24 releases; this app has only been tested under Node `24.22.3`, and Slate's Node 22 runtime remains unverified.

## Preview routes

- `/` — AANTVYOG landing page.
- `/dashboard` — sample project overview and workflow status.
- `/projects` — project fixture gallery.
- `/projects/new` — four-step structured request builder; browser-only validation and review.
- `/assistant` — static requirements example; no text is processed by AI.
- `/agents` and `/agents/architect`, `/agents/engineer`, `/agents/qa-delivery` — planned role previews; no agent runs.
- `/approvals` — approval queue preview with actions disabled.
- `/activity` — static sample events, not an audit log.
- `/settings` — unconnected account, workspace, and privacy settings preview.
- `/projects/studio-operations` — example project workspace and lifecycle stages.
- `/projects/studio-operations/architecture`, `/agents`, `/tasks`, `/build`, `/files`, `/preview`, `/approval`, `/activity`, `/settings`, `/handover` — project sections built from labelled fixtures; no project artifacts exist.
- `/access` — explains that authentication is not connected.

## Current interface scope

The existing public landing page is preserved. The workspace uses a navy sidebar, responsive blue-toned surfaces, project navigation, a dashboard, fixture gallery, static requirement assistant example, planned agent-role pages, approval center, and activity/settings previews. The request builder has four steps for project basics, requirements, technology constraints, and review. It validates and previews the brief in page state only. The workspace includes lifecycle, architecture, tasks, files, static app preview, approval, activity, settings, and handover screens. Notification/profile controls explain that they are disconnected. Approval and download actions remain disabled.

The form does not submit to a server and its preview is held only in component state. Dashboard, workspace, approval, activity, role, task, code-tree, preview, and handover content comes from static fixtures; it is not database-backed. No activity entry is a real audit event. There is no authentication, API, persistence, AI provider, notification service, agent execution, generated source, or generated-code execution. The approved Supabase setup foundation is documented in ../../docs/PHASE_1_SUPABASE_SETUP.md but is not connected to this app. Do not enter sensitive or private data.
## Local checks

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

Vitest covers request validation and the local form, preview-device, notification, and profile interactions. The latest browser pass checked all 24 preview routes at 1366px and 12 representative routes at 375, 390, 768, 1024, 1366, and 1440px (72 responsive route/viewport checks); no horizontal overflow or missing page heading was found. The local form's invalid states, four-step review, browser-local preview and idea handoff, disabled approval controls, mobile navigation, and static preview-size selector were exercised. No browser console warnings or errors were recorded. This UI work does not test authentication, ownership, persistence, approval recording, cancellation, audit storage, Supabase integration, or M1 backend acceptance criteria.
