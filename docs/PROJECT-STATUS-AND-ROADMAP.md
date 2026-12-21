# AnimeHub Creator OS — Status and Roadmap

Last updated: 2026-12-21

## Live project
- Studio: https://parixit1213-creator.github.io/animehub-thumbnails/
- Repository: https://github.com/parixit1213-creator/animehub-thumbnails
- Actions: https://github.com/parixit1213-creator/animehub-thumbnails/actions
- Default branch: main; GitHub Pages source: main / root.

## API/backend handoff (2026-12-22)
- Google Apps Script AnimeHub Live API v2.0 prototype is documented in `backend/apps-script/README.md`.
- `home`, `health`, and `info` routes were reported working by the user.
- The proposed YouTube Analytics `summary` route remains unverified.
- The Apps Script source has not yet been exported into Git; the separate Node.js backend in `/server` is documentation/architecture and must not be confused with the Apps Script deployment.
- See [API/backend work log](API-BACKEND-WORKLOG-2026-12-22.md).

## Current implemented capabilities
- Overview dashboard and navigation between modules.
- SEO Studio: browser-side title, description, hashtag and tag draft generation.
- Content Planner: create/remove ideas, import/export JSON backup; localStorage only.
- Community Lab: face-off, prediction, rating and next-edit post drafts.
- Script Lab: hook, beat outline, CTA and editing-note drafts.
- Thumbnail Library: repository-hosted assets and format guidance.
- Analytics guidance and YouTube Studio shortcut; no live analytics embedded in static page.
- Workflow checklist, documentation, issue templates and content playbooks.
- Local Copilot with specialist modes (strategist, SEO, script, analytics, community). It uses deterministic local rules; it is not a hosted LLM.
- PWA manifest and service worker for installability/offline caching.

## Quality checks
Latest validated quality workflow commit: dc4f731eac38ce00352763c59819863edc64c62e
- Channel config JSON: PASS
- Required project files: PASS
- HTML entry point: PASS
- JavaScript syntax: PASS
- Local asset references: PASS
- Service worker syntax: PASS
- Web app manifest: PASS
- Duplicate HTML IDs: PASS
- JavaScript-to-HTML ID references: PASS
Latest Pages build and deployment run: https://github.com/parixit1213-creator/animehub-thumbnails/actions/runs/50689408545
Quality workflow run: https://github.com/parixit1213-creator/animehub-thumbnails/actions/runs/50689409430

A passing CI run is not proof that every browser/device interaction is bug-free. Manual mobile testing and integration testing remain necessary.

## Priority roadmap
### P0 — reliability and usability
- Test all navigation tabs, forms, copy buttons, import/export, localStorage, and mobile layout on Android Chrome.
- Test first visit, refresh, offline reload, and service-worker update behavior.
- Add robust error messages for clipboard denial, storage quota, malformed imports and unsupported browser features.
- Keep accessibility basics: labels, keyboard focus, contrast and readable text.

### P1 — durable cloud data
- Add a backend database for planner items, approved templates and audit records.
- Add sign-in and per-user access control.
- Add export/restore and clear data-retention rules.
- Do not treat Git commits as a database for private or frequently changing user data.

### P2 — real AI assistant
- Connect a hosted model through a secure backend only.
- Keep model/API keys server-side in secret storage.
- Add tool permissions, action preview, user confirmation, audit log and rate limits.
- Label AI-generated suggestions and require factual review for video metadata.

### P3 — YouTube integration
- Implement Google OAuth 2.0 with least-privilege scopes.
- Use YouTube Data API and YouTube Analytics API as appropriate.
- Store refresh tokens encrypted server-side.
- Add read-only analytics first; then draft metadata changes.
- Require separate confirmation for public/high-impact actions.
- Never automate publishing, deletion, unlisting, scheduling or public moderation without explicit action-specific approval.

## Architecture rule
GitHub Pages is the static frontend and public documentation host. It must never contain secrets. A secure backend (hosting choice still to be selected) is required for real AI and YouTube account operations.
