# Phase 2D — Website Builder Starter

## Delivered
- Added a dedicated `/builder` workspace route and navigation entry.
- Added a local website brief editor for brand name, website category and prompt.
- Added five selectable colour palettes plus an automatic recommendation based on prompt keywords and site category.
- Added a deterministic local layout engine for SaaS, business and portfolio landing pages.
- Added an isolated, script-disabled iframe preview and a static HTML download action.
- Kept the existing AANTVYOG design tokens and visual theme unchanged; builder styles are additive.

## Honest capability boundary
This is a first working builder milestone, not the final AI website-generation engine. It uses curated page structures and local deterministic copy. No external model, Catalyst service, database, authentication, server-side code generation, dynamic backend, or publishing integration is connected. It must not be described as AI-generated code.

## Safety and quality
- User-supplied text is HTML-escaped before insertion.
- The preview iframe has an empty sandbox attribute and does not execute generated scripts.
- Generated output is a static single-page HTML document. It does not claim to implement backend workflows or real integrations.
- Added unit tests for output, escaping and palette recommendation. Tests have not been executed in this environment.

## Verification still required
Run from `apps/web` using a supported Node version:
- `npm test -- website-builder.test.ts`
- `npm run typecheck`
- `npm run lint`
- `npm run build`

Do not merge or deploy until runtime verification and product review are complete.
