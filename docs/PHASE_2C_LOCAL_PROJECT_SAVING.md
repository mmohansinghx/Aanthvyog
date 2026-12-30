# Phase 2C — Browser-local project saving

**Status:** Implemented on an isolated feature branch; runtime verification pending.
**Branch:** `phase-2c-local-project-saving-2026-12-30`
**Scope:** Save a validated project brief in the current browser and list it on the dashboard. No Catalyst SDK or remote service is activated.

## Behavior

- Final submission in the existing four-step project request form saves a draft to browser `localStorage`.
- The dashboard reads and displays saved briefs from that same browser.
- Storage is versioned, malformed records are ignored, request fields are shape-checked, and a 50-project local cap prevents unbounded growth.
- The existing theme, colors, typography, layout, and CSS are unchanged.
- The existing sample project fixtures remain separately labelled as examples.

## Explicit limitations

- This is device/browser-local persistence, not cloud persistence.
- Data does not sync across browsers, devices, or signed-in users.
- Clearing browser site data can remove these drafts.
- No authentication, Catalyst Data Store, AI generation, generated-code execution, preview deployment, or website publishing is implemented.
- Do not enter sensitive information; localStorage is not a secure vault.

## Cost and Catalyst decision

Catalyst's official free-tier allowance is usage-limited. Catalyst documentation says the free allowance is available with the pay-as-you-go model and usage beyond an individual resource's hard limit is chargeable. Therefore this milestone intentionally avoids activating Catalyst or enabling any paid/overage billing. See https://docs.catalyst.zoho.com/en/deployment-and-billing/billing/free-tier/.

## Verification

- Unit tests added for save/read and malformed storage.
- Tests, typecheck, lint, and production build: not run; no checked-out local runtime was available through the repository connector.
- Deployment: not performed.
- Main branch: unchanged.
