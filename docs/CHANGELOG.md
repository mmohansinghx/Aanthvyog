# Changelog

All notable changes to the AANTVYOG foundation package are recorded here.

## 2026-11-14 - Product workspace UI expansion
- Expanded the local frontend into a responsive workspace with Dashboard, Projects, Create Project, Requirements Assistant, Agents, Approvals, Activity, and Settings navigation.
- Added a four-step project request builder covering product basics, structured requirements and permissions, technology constraints, and a page-only review summary.
- Added project Architecture, Agents, Tasks, Files, static Preview, Approval, Activity, Settings, Build, and Handover views, plus individual Architect, Engineer, and QA & Delivery role pages.
- Kept all sample content explicitly labelled as fixture or not created. Notification and profile controls state that services and sign-in are disconnected. Approval, agent execution, and file download actions remain disabled.
- No dependency, external service, API, authentication, database, AI provider, deployment, or generated-code execution was added.
- Verification: `npm run lint`, `npm run typecheck`, `npm test` (5 files / 11 tests), and `npm run build` passed. Browser review checked all 24 preview routes at 1366px and nine representative routes at 375, 390, 768, 1024, and 1440px (69 route/viewport checks total); no document-width overflow or missing page heading was found. The browser request preview and device selector interactions worked, with no console warnings/errors in the interaction check.
- Not committed, pushed, or deployed.

## 2026-11-12 - Premium frontend UI refresh
- Updated the landing page, workspace shell, dashboard, structured request builder, project brief, approval preview, activity timeline, and access-status page with a cohesive responsive design system.
- Added local workflow, task-board, and planned agent-role previews; clearly marked example content and kept approval actions disabled.
- Expanded the browser-only request schema and validation for application type, product outcome, audience, requirements, authentication/data needs, preferred technology, constraints, and additional context.
- Kept demo fixtures in browser/static UI only. No authentication, persistence, API, Catalyst integration, or AI execution was added.
- Verified with `npm run lint`, `npm run typecheck`, `npm test` (3 files / 6 tests), and `npm run build`. Loaded all seven routes in headless Chromium at 320, 390, 768, and 1440 CSS pixels; no document-width overflow was measured.
- No dependency versions changed. No deployment or GitHub publication was performed.

## 2026-11-12 - Phase 2A backend architecture blueprint
- Added nine documentation-only architecture/design records covering backend components, normalized database model, versioned API, threat model, task lifecycle, spec-hash approval, independent QA, cost/dependency review, and implementation roadmap.
- Updated README, Project Master, system architecture, legacy database/API drafts, security policy, testing strategy, decision register, and technology registry with authority links and evidence status.
- Verified current public Catalyst documentation for India DC domains, Functions Node 24/22, Slate Next.js support, Authentication invitations/public-signup controls, Data Store field/query limits, modular JavaScript SDK and legacy SDK deprecation, and shared-quota/overage/minimum-billing risks.
- Marked actual-account facts, SDK/auth context, Data Store atomic transaction/CAS behavior, billing state and component-level data residency UNVERIFIED. These remain implementation gates.
- No application code, tests, dependencies, Catalyst CLI/project, remote service, account setting, payment method or deployment was created/changed in this phase. The source prompt attachment ended mid quality-gate checklist; no missing text was invented.

## 2026-11-12 - Local M1 frontend foundation
- Founder authorized a local-only Next.js App Router, TypeScript, and Tailwind implementation and a checksum-verified side-by-side Node.js 24.22.3 runtime; the system Node installation and machine-wide PATH were left unchanged.
- Added the responsive landing page, dashboard, structured request preview, project workspace/status tracker, disabled approval actions, static activity timeline, explicit no-agent state, and access-status page.
- Labelled demo fixtures and browser-only request preview throughout. No account identity, API, database write, Catalyst integration, AI provider, agent execution, or generated-code execution is present.
- Added local Vitest/React Testing Library tests and PowerShell helper for using the verified Node binary in the current shell only.
- Checks passed: `npm run lint`, `npm run typecheck`, `npm test` (3 files / 6 tests), `npm run build`. Mobile browser review at 390px showed no horizontal overflow on the activity route.
- `npm audit` reports 7 moderate findings in development-only ESLint/TypeScript lint tooling; no high or critical advisories were reported. The audit is not clean and the findings remain documented for follow-up.
- No Catalyst CLI/project, remote database, account, payment method, paid service, or production deployment was created.

## 2026-11-12 - Repository review and documentation baseline
- Verified that documentation commit `18c5f24` is present on local `main` and GitHub `origin/main`.
- Corrected the repository history: the docs are present remotely and locally; the repository remains documentation-only.
- The initial repository state at that commit had no application source, package manifest, tests, or Catalyst configuration.

## 2026-11-12 - Organization and engineering foundation
- Inspected the initial task workspace; found no application code, package manifest, or project documentation.
- Created the operating model for 15 functional departments and defined founder authority.
- Documented the proposed Architect, Engineer, and QA & Delivery roles and controlled orchestration workflow.
- Added proposed requirements, architecture, conceptual schema, API contracts, security policy, engineering standards, and independent testing strategy.
- Added technology evaluation, evidence-based research, marketing, financial model, and migration guidance.
- Recorded the first development milestone as a proposal requiring founder review.
- No external services were configured; no paid APIs were connected; no AI agents were represented as operational.
- No application tests or builds were run because the inspected workspace had no application.

## 2026-11-12 - M1 founder decisions and readiness documentation
- Recorded founder approval for India as the intended data region, real invite-only authentication, and real persistence for core records.
- Documented proposed Next.js/TypeScript/Tailwind, Catalyst Slate evaluation, Catalyst Functions, Catalyst Data Store, and Catalyst Authentication defaults; AppSail remains excluded absent a documented need.
- Added individual project ownership, server-side owner validation, a request/approval/audit data model, lifecycle and authorization requirements, and migration guidance.
- Recorded current account, invite expiry, region, schema/query, billing, retention, export, deletion, Node, and CLI verification gaps.
- Recorded the INR 0 target and the shared free-tier and minimum-billing risk; no paid services or payment method are authorized.
- No Catalyst project was initialized, no global tool was installed, no app code was added, and no tests were run.

## 2026-11-12 - M1 technical preflight
- Audited the Windows/Node/npm/Git environment, free space, CLI availability, and global developer tools without reporting personal identifiers.
- Verified the requested repository commit against local `main` and remote `origin/main`.
- Recorded current Node 24 LTS patch `24.22.3`, Catalyst security minimum, CLI `1.27.2`, Slate Node 22 compatibility, and the side-by-side upgrade proposal.
- Added a versioned frontend/backend, data/API, test, cost-control, and coding-sequence blueprint for founder review.
- No Node or global tool was installed/changed; no Catalyst project, database table, deployment, or test was created/run.

## 2026-12-10 - Local product workspace UI refresh
- Preserved the latest GitHub `main` landing page, Phase 1 documentation, migration guide, and environment example while restoring the earlier local workspace work.
- Added local preview views for the project gallery, requirements assistant example, planned agent roles, approvals, activity, settings, and project sections; all records remain static fixtures.
- Reworked workspace typography into named CSS type tokens, raised body/navigation/form text to the requested readable scale, and corrected active navigation semantics for desktop and mobile.
- Kept request review browser-local, approval actions disabled, the project preview clearly static, and AI execution explicitly unavailable.
- Ran `npm run lint`, `npm run typecheck`, `npm test` (5 files, 12 tests), and `npm run build` on Node.js 24.22.3; all passed.
- Reviewed all 24 preview routes at 1366px and 12 representative routes at each of 375, 390, 768, 1024, 1366, and 1440px; found no horizontal overflow or missing page heading. Browser console warnings/errors: none recorded.
- No authentication, backend integration, database connection, new dependency, deployment, or GitHub push was added.
