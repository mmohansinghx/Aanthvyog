# Phase 2B — Domain Contract Prototype

**Status:** Implemented in an isolated feature branch; execution tests not yet run.
**Branch:** `phase-2b-domain-contract-2026-12-30`
**Provider direction:** Zoho Catalyst selected by founder; ₹0 operating ceiling.
**Scope:** Provider-neutral local domain primitives only. No Catalyst account, SDK, authentication, Data Store, Functions, model calls, generated-code execution, or deployment.

## Implemented

- Strict allowlisted project creation input for the initial SaaS and business-management focus.
- Versioned request schema validation with UTF-8 byte limits, bounded requirement count, and rejection of unknown fields/control characters.
- Deterministic JSON canonicalization and SHA-256 helper for local contract tests.
- Safe project-owner assertion that returns the same not-found result for absent and non-owned projects.
- Request lifecycle transition guard with optimistic version check and evidence requirement for FAILED.

## Important limits

These are pure domain helpers, not API endpoints or production authorization. The owner assertion is only a predicate; a future authenticated server handler must derive the user ID from a verified Catalyst session and load the project from trusted storage. The transition helper does not provide atomic compare-and-set or persistence. Catalyst Data Store transaction, conditional-write, identity-context, quota and billing behavior remain unverified. Therefore no approval or side-effecting workflow may be enabled.

The canonicalizer is intended for the bounded JSON contract and needs cross-runtime RFC 8785 test vectors before it can be treated as a production approval-hash implementation. No cryptographic approval, audit integrity, or tamper-proof storage claim is made.

## Verification status

- Tests authored: yes.
- Tests executed: no; this environment did not provide a checked-out repository/runtime.
- Typecheck/build/lint: not run.
- Remote Catalyst account/service checks: not run.
- Existing main branch: unchanged; work is isolated on the feature branch.

## Next acceptance gates

1. Check out this branch in the approved local development environment.
2. Run the web package test, typecheck, lint and production build; repair any failures.
3. Add canonicalization conformance vectors and adversarial input tests.
4. Verify Catalyst account region, component availability, billing mode and quota state without entering payment details or enabling paid/overage usage.
5. Only after a separate technical proof and founder review, implement Catalyst Auth and Data Store adapters. If ₹0 cannot be proven, stop before activation.
