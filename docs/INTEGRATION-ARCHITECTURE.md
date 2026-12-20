# Integration Architecture

## Current app boundary
GitHub Pages serves a static creator workspace. Browser-side tools can create drafts and store planning data locally. A static site must not contain private API credentials and cannot safely hold long-lived OAuth tokens.

## Recommended architecture
1. Frontend: GitHub Pages app for UI, draft generation, planning, and read-only public information.
2. Backend: separately hosted HTTPS service for OAuth callback, token refresh, API proxy, audit log, and approval queue.
3. Secret storage: hosting provider's encrypted environment/secrets; never frontend config or Git.
4. YouTube APIs: YouTube Data API for authorized video, playlist, and thumbnail operations; YouTube Analytics API for eligible channel analytics.
5. Approval: show exact action, target video, old/new values, and confirmation before a write.
6. Audit: record action type, target, timestamp, outcome, and non-sensitive request summary. Never log tokens.

## Suggested phases
- Phase 1: read-only channel/video metadata and analytics.
- Phase 2: metadata drafts and thumbnail staging with preview.
- Phase 3: approved metadata and thumbnail updates.
- Phase 4: approved playlist changes.
- Phase 5: upload/publish workflow only after separate explicit approval and robust failure handling.

## Engineering safeguards
- Validate inputs server-side.
- Use CSRF protection and OAuth state/nonce validation.
- Use HTTPS only.
- Apply least-privilege scopes and re-consent when scopes expand.
- Handle quota limits, retries with backoff, and idempotency where possible.
- Separate development and production credentials.
- Provide a disconnect/revoke flow.
- Never silently publish or change visibility.