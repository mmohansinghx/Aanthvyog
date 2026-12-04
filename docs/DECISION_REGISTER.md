# M1 decision register

**Last updated:** 2026-11-12
**Scope:** M1 secure project and request lifecycle
**Application state:** local-only Next.js frontend preview exists under `apps/web`; no connected authentication, API, persistence, Catalyst project, or operational agents exist.

## Status meanings

- **Proposed:** a recommended direction, not founder approval.
- **Founder Approved:** the founder explicitly approved the product/architecture decision. This records intent only.
- **Technically Verified:** current official documentation or actual account/environment evidence confirms the stated fact. Scope and limits are named; a documentation check is not an account configuration check.
- **Implemented:** present in application code or provider configuration, with evidence.
- **Tested:** behavior was executed and results recorded against acceptance criteria.

These are separate evidence states, not automatic steps. A decision may be Founder Approved while remaining unverified, unimplemented, and untested.

## Founder-approved decisions

| ID | Decision | Approval status | Technical verification | Implemented | Tested |
|---|---|---|---|---|---|
| 001 | India is the intended Catalyst data region. | **Founder Approved — 2026-11-12** | **Technically Verified (docs only):** India is a listed Catalyst DC. Actual Zoho account DC, project region, per-component availability, and written processing/storage/backup location statement remain unverified. | No. No Catalyst project exists. | No. |
| 002 | Real authentication with invite-only access; no unrestricted public signup in M1. | **Founder Approved — 2026-11-12** | **Technically Verified (docs only):** Catalyst documents disabled-by-default public signup, administrator-created invited users, password setup, and password reset. Actual account settings, expiry/revocation behavior for invite links, session verification path, and recovery flow require account-level confirmation. | No. No authentication is implemented. | No. |
| 003 | Real persistence for user identity references, projects, requests, task lifecycle, approvals, and audit events. | **Founder Approved — 2026-11-12** | **Technically Verified (platform docs only):** Catalyst Data Store is a relational persistence service with query and table-scope features. Exact schema fit, indexes, query/transaction behavior, server access scope, and account/region limits remain unverified. | No. No database or tables exist. | No. |
| 004 | Initial operating target is INR 0; no paid subscriptions/APIs, payment-method entry, overage, or production deployment. Pause before unapproved billable usage. | **Founder Approved — strict financial approval in this update (2026-11-12)** | **Technically Verified (public docs only):** free allowances are shared across projects/account resources; Catalyst documents chargeable overage and minimum project billing risks. Actual billing mode, usage, alerts, and account controls are unverified. | No application ceiling or pause control exists yet. | No. |

## Proposed implementation defaults

| Area | Proposed default or constraint | Status | Technical check remaining | Implemented / tested |
|---|---|---|---|---|
| Frontend | Next.js App Router, TypeScript, Tailwind CSS | Founder authorized local M1 scaffold on 2026-11-12; Catalyst deployment compatibility remains Proposed. | Local exact versions and build are verified; Slate account/hosting behavior remains unverified. | Local UI implemented and tested; see local-only evidence below. |
| Frontend hosting | Evaluate Catalyst Slate | Proposed | Verify actual India account availability, build settings, routing, and usage limits. | No / no. |
| Backend | Catalyst Functions with Node.js; Functions-first | Proposed | Verify Functions auth/session validation, execution/request limits, Data Store access, and supported runtime in selected DC. | No / no. |
| AppSail | Exclude from M1 unless a documented technical requirement shows Functions cannot satisfy it. | Proposed constraint | Reassess only if an evidenced Functions gap arises. | Not selected. |
| Persistence provider | Catalyst Data Store | Proposed provider choice under approved real-persistence requirement | Verify schema/query/transaction/access controls and account limits. | No / no. |
| Account model | Individual account; one `owner_user_id` per project; server-side owner validation; workspace migration later. | Proposed implementation constraint | Verify server credentials, token claims, and data-access patterns preserve ownership. | No / no. |
| AI/execution | No model calls, provider config, or generated-code execution in M1. | M1 exclusion | No integration evaluation for M1. | None / none. |

## Phase 2A public-documentation verification (no new founder approvals)

Reviewed official Catalyst public docs on 2026-11-12 for the architecture blueprint. These findings verify published documentation only; they do not verify the founder's account, an initialized project, actual service settings, or implementation.

| Subject | Public-doc finding and status | Account/implementation evidence |
|---|---|---|
| India data center | **Technically Verified (public docs):** India is listed as a Catalyst data center with India-specific API and Accounts domains. | Actual account domain/DC, project region, each component's availability, processing/storage/backup locations remain UNVERIFIED. |
| Invite-only authentication | **Technically Verified (public docs):** public signup is documented as disabled by default; administrator user invitations, password setup and reset are documented. | Actual settings, exact current SDK/browser session verification, invitation expiry/revocation, delivery, recovery and billing remain UNVERIFIED. |
| Function runtime | **Technically Verified (public docs):** Node 24 and Node 22 are listed. | Runtime behavior and Functions availability in the actual India account are UNVERIFIED; no Function exists. |
| Slate | **Technically Verified (public docs):** Slate advertises native Next.js support and Next.js-specific memory settings. | Next App Router SSR, runtime, route behavior, quota/cost and India account availability remain UNVERIFIED; no deployment exists. |
| Data Store | **Technically Verified (public docs):** relational records, ROWID/default columns, documented column types, foreign keys, ZCQL and table scopes are described. Public docs state 100 columns/table by default, Text up to 10,000 characters, Var Char up to 255, and query/join limits. | Exact account schema/query/unique/index/deletion behavior and required transaction, rollback, conditional-write/CAS, isolation and audit consistency are UNVERIFIED. These are implementation blockers. |
| SDK lifecycle | **Technically Verified (public release notes):** the modular JavaScript SDK became generally available in September 2026; Catalyst states that Node.js SDK v2 and Web SDK v4 entered deprecation on 2026-10-01 with support end planned 2027-10-01. | Exact package/module versions, license, Node 24 Function runtime, Next bundling and auth-context behavior remain UNVERIFIED; no dependency added. Modular JS SDK is Proposed for evaluation, not Founder Approved or Implemented. |
| Cost | **Technically Verified (public docs):** allowances are shared account-wide; pay-as-you-go overage may be billable; development usage counts; project minimum billing risk is documented. | Actual billing mode, remaining quotas, alerts, payment settings and zero-spend feasibility are UNVERIFIED. No service has been used. |

Architecture proposals and gates are recorded in [Phase 2A Architecture](PHASE_2A_ARCHITECTURE.md), [Database Design](PHASE_2A_DATABASE_DESIGN.md), [API Contracts](PHASE_2A_API_CONTRACTS.md), and [Cost and Dependency Review](PHASE_2A_COST_AND_DEPENDENCY_REVIEW.md). No decision in those documents is Founder Approved unless explicitly identified as one of decisions 001–004 above.

## Local-only implementation authorization and evidence

On 2026-11-12 the founder authorized a local-only frontend foundation, a side-by-side Node.js `24.22.3` runtime after official checksum verification, and local unit/component tests. The authorization excludes global Catalyst CLI installation, Catalyst initialization/login, remote Catalyst projects/tables/accounts, paid services, payment methods, overage, production deployment, fake authentication, live AI calls, and generated-code execution.

| Work item | Implementation status | Test / verification status | Boundary |
|---|---|---|---|
| Next.js App Router, TypeScript, Tailwind scaffold | Implemented locally in `apps/web`; exact versions in `apps/web/package-lock.json`. | Tested by typecheck and successful production build. | No hosting/Catalyst connection. |
| Landing, dashboard, request builder, project workspace, approval, activity, and access-status screens | Implemented with static fixtures and browser-only request preview. | Unit/component checks pass; mobile browser review at 390px; no horizontal overflow measured on the activity route. | UI is not account data; the preview request is not submitted or persisted. |
| Authentication, server API, owner checks, persistence, lifecycle mutations, approval/audit writes | Not implemented. | Not tested. | No credential form, fake login, or database connection. |
| Agent execution | Not implemented. | Not tested. | Agent activity explicitly shows no runs; no model/provider calls. |
| Node.js `24.22.3` side-by-side runtime | Extracted under `%LOCALAPPDATA%\AANTVYOG\toolchains` after checking the official SHA-256 manifest; system Node and machine PATH unchanged. | `node --version` returned `v24.22.3`; `npm --version` returned `11.19.1`. | Current PowerShell process only when the local helper is dot-sourced. |
| Local checks | `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`. | Passed: lint 0, typecheck 0, 3 test files / 6 tests, production build 0. | These checks cover the preview, not backend acceptance criteria. |
| Dependency security review | Lockfile installed; npm reports 7 moderate vulnerabilities in development-only lint/type tooling. | No high/critical advisories; findings remain unresolved and are documented in the technology registry. | Do not claim a clean audit. |

## Verified repository and local environment facts

- The original documentation commit `18c5f24` is present on the local `main` branch and remote `origin/main`.
- At the initial repository review, the checkout contained documentation only; no package manifest, lockfile, test setup, `catalyst.json`, or `.catalystrc` was present then.
- Local environment observed: Windows 11 Home Single Language (build 26300, 64-bit); Node.js `24.13.1`, npm `11.8.0`, Git `2.54.0.windows.1`; Catalyst CLI is not installed. Repository is clean at the founder-specified commit `6bc3f560e28c6f1850adae3b3daad40f59aceb4c`; 25.15 GiB was available on the repository volume.
- Catalyst's security floor is Node.js `24.22.1+` or `22.23.4+`. The latest Node 24 LTS patch published as of 2026-11-12 is `24.22.3` (security release on Nov 11); the system Node `24.13.1` remained unchanged, and a separate Node `24.22.3` binary is now available for this local app. Catalyst Slate currently supports Node 22 for framework apps; latest Node 22 patch is `22.23.5`, so local Node 24 and hosted Slate Node 22 require a compatibility check.
- Catalyst CLI release notes list version `1.27.2` as the latest stable release as of this review. The current npm global prefix is user-scoped; no install was attempted.
- No global tool install, Node update, Catalyst login/initialization, remote project creation, payment setup, production deployment, or test run occurred in this update.

## Required evidence before Catalyst initialization

1. Inspect the actual Zoho account console/domain and record the selected India DC. Verify Slate, Functions, Authentication, and Data Store availability in that DC.
2. Request or review written component-level data processing, storage, and backup residency details. Document the data-minimization, retention, export, and deletion policy without inventing backup deletion guarantees.
3. Verify the invite-only flow with public signup disabled, including admin role controls, password setup/recovery, expiration/revocation of invite links, and current development account limits.
4. Review Data Store schema constraints, query/index semantics, atomicity/transactions, table scopes, and server-side owner enforcement with Functions credentials.
5. Review current account free-tier usage, billing mode, alerts, and overage terms. Establish conservative application ceilings and pause behavior compatible with INR 0.
6. Update local Node.js to the recommended patch level and install/verify current stable Catalyst CLI only after separate explicit permission. Generate Catalyst configuration only using the official CLI.
7. Prepare local development configuration and a safe test identity/data plan. Obtain further explicit permission before initializing the remote project.

## Sources reviewed

- [Catalyst data center and data residency FAQ](https://docs.catalyst.zoho.com/en/faq/general/)
- [Catalyst Public Signup](https://docs.catalyst.zoho.com/en/cloud-scale/help/authentication/public-signup/)
- [Catalyst User Management and invitations](https://docs.catalyst.zoho.com/en/cloud-scale/help/authentication/user-management/users/implementation/)
- [Catalyst Data Store](https://docs.catalyst.zoho.com/en/cloud-scale/help/data-store/introduction/)
- [Catalyst Data Store scopes and permissions](https://docs.catalyst.zoho.com/en/cloud-scale/help/data-store/scopes-and-permissions/)
- [Catalyst free-tier usage](https://docs.catalyst.zoho.com/en/deployment-and-billing/billing/free-tier/)
- [Catalyst billing FAQ](https://docs.catalyst.zoho.com/en/faq/general/)
- [Catalyst Node.js security update](https://docs.catalyst.zoho.com/en/announcements/2026/node-security-update/)
- [Catalyst CLI release notes](https://docs.catalyst.zoho.com/en/release-notes/cli/)
- [Catalyst Slate introduction](https://docs.catalyst.zoho.com/en/slate/help/introduction/)


## Founder-approved provider change — 2026-12-04

The founder approved replacing the proposed Catalyst direction with the following zero-budget stack for the next implementation phases. Approval records the intended direction only; it does not establish account setup, current free-tier eligibility, technical verification, or implementation.

| Area | Approved direction | Current evidence/status |
|---|---|---|
| Authentication and database | Supabase Auth + Postgres | Founder Approved; account, region, OAuth configuration, RLS execution and quotas not yet verified. |
| AI planning | Google Gemini API free tier | Founder Approved; exact model ID, free quota, rate limits and terms must be checked before integration. |
| PowerPoint | PptxGenJS | Founder Approved; migration from the initial custom PPTX template generator is planned for Phase 5. |
| Repository connection | GitHub OAuth | Founder Approved; minimum scopes, token handling and OAuth app setup remain to be implemented and tested. |
| Generated website publishing | GitHub Pages | Founder Approved; repository creation, Pages enablement and publication workflow remain unimplemented. |
| App hosting | Vercel Hobby, non-commercial use only | Founder Approved with strict free-tier/non-commercial constraint; production deployment requires separate approval and current terms verification. |
| Budget | INR 0; no card, paid plan, paid API, overage or billable activation | Founder Approved; pause if a requirement cannot be met without payment. |

### Supabase Phase 1 evidence

- Migration proposal: `supabase/migrations/202612040001_initial_projects.sql`.
- Setup guide: `docs/PHASE_1_SUPABASE_SETUP.md`.
- Environment template: `apps/web/.env.example`.
- These files are implementation groundwork only. The Supabase account, GitHub OAuth provider, credentials, application integration, and end-to-end owner-isolation tests are not yet configured or verified.
- Never expose a Supabase service-role key in browser code or commit secrets. User-facing database access must use authenticated sessions and RLS.
