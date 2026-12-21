# AnimeHub API inventory and handoff

Last reviewed: 2026-12-22

This is the consolidated Git handoff for the AnimeHub API work. It deliberately separates facts reported by the owner, frontend expectations, and items still requiring runtime verification.

## Project identity
- Project: AnimeHub Live API
- Channel: AnimeHub (@animehub.edits_yt)
- Channel ID: UCIHLLsJeqjeDpHDE7AnH5EA
- Current API prototype: Google Apps Script Web App
- Separate backend prototype: Node.js under /server (not deployed/connected)

## Apps Script routes

| Request | Purpose | Status |
|---|---|---|
| `GET ?action=home` | API home/service overview | Owner reported working |
| `GET ?action=health` | Health/status response | Owner reported working |
| `GET ?action=info` | Project/version/endpoint info | Owner reported working |
| `GET ?action=summary` | YouTube Analytics daily summary | Source was discussed/pasted; current deployment still needs independent test |
| Unknown action | Invalid-action response | Described in router |

The Apps Script entry point is `doGet(e)`. The owner supplied a combined v2/v3 implementation in chat. The conversation record says it included JSON and JSONP response helpers and a summary query using the authenticated channel (`channel==MINE`) with:
- `views`
- `estimatedMinutesWatched`
- `subscribersGained`
- `subscribersLost`
- daily dimension (`day`)

The summary response was described as including totals, net subscribers, a daily `series`, and update metadata. The exact deployed response schema must be confirmed from the deployed script before consumers rely on it.

### Source archival integrity
The exact original chat-pasted `Code.gs` text is not currently present in this repository checkout or retrievable as a complete source artifact in this handoff. Do not label a reconstructed implementation as the original. Keep the deployed Apps Script project as runtime source of truth until the owner exports the exact current `Code.gs`, reviews it for secrets, and commits that exact sanitized source. The earlier combined source was reported to contain two `doGet()` declarations; in JavaScript the later declaration takes precedence, so verify the final router contains exactly one entry point.

## Frontend consumer

File: `assets/live-channel.js`

- Calls the Apps Script `summary` action using JSONP.
- Expects `status === 'success'` and `series` to be an array.
- Uses `views`, `watchTime`, `subscribers`, `recentUploads`, `updatedAt`, and `series`.
- Labels successful response as latest available report, not second-by-second live data.
- On failure, uses a clearly labelled historical fallback (16–19 Dec 2026) rather than pretending cached values are live.

The public GitHub Pages app must not receive private owner-authorized analytics through an unrestricted public Apps Script deployment. JSONP is not authentication and should not be used for private data.

## Separate Node.js backend prototype

Files: `server/server.js`, `server/package.json`, `server/README.md`

- Express + Helmet + Google APIs + SQLite.
- Read-only OAuth scopes in the current prototype: YouTube Analytics readonly and YouTube readonly.
- Routes in source: `GET /health`, `GET /oauth2/start`, `GET /oauth2/callback`, `GET /api/youtube/channel/summary`, `POST /api/youtube/disconnect`.
- Requires server-side environment variables: `APP_ORIGIN`, `OAUTH_REDIRECT_URI`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `TOKEN_ENCRYPTION_KEY`; optional `DATABASE_PATH` and `PORT`.
- This prototype is not confirmed deployed, production hardened, or connected to GitHub Pages.

Before production use, perform a security review of OAuth state/cookie handling, session/CSRF protection, token lifecycle, disconnect semantics, origin validation, rate limiting, and database/file permissions. Keep secrets only in the hosting provider's secret manager. Never commit secrets, refresh tokens, cookies, OAuth codes, or private analytics payloads.

## Automation and CI
- `.github/workflows/validate.yml` runs on push, pull request, manual dispatch, and daily schedule (08:00 Asia/Kolkata).
- The workflow validates the static app and performs a basic Apps Script health-route availability check.
- This is scheduled monitoring, not a continuously running server and not YouTube channel automation.
- Publishing, scheduling, deleting, unlisting, thumbnail replacement, public replies/moderation, and channel-setting changes remain disabled unless the exact action is separately approved.

## Deployment URL policy
Do not store the Apps Script deployment URL in this public repository while its access policy may execute as the owner's account. Keep it in a private secret/config store and rotate/redeploy if it has been exposed beyond the intended audience. The public frontend should call only an authenticated, least-privilege API.

## Required next steps
1. Export the exact current Apps Script `Code.gs` from Apps Script.
2. Review it for credentials, deployment IDs, personal data, and privileged actions.
3. Commit the exact sanitized source as `backend/apps-script/Code.gs` only after that review; do not substitute guessed/reconstructed code.
4. Capture sanitized fixtures for home/health/info/summary and test malformed actions.
5. Verify the summary route and confirm the actual JSON schema.
6. Choose one production backend and connect the dashboard only after authentication and access controls are in place.
