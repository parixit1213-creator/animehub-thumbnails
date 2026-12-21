# AnimeHub API — Full Technical Handoff

Last reviewed: 2026-12-22

## 1. Identity and scope
- Product: AnimeHub Live API / AnimeHub Creator Studio.
- YouTube channel: AnimeHub, handle @animehub.edits_yt.
- Public channel ID: UCIHLLsJeqjeDpHDE7AnH5EA.
- Static frontend: GitHub Pages in this repository.
- Current API experiment: Google Apps Script Web App.
- Separate server experiment: Node.js/Express under /server.
- These are three distinct pieces (static UI, Apps Script, Node backend); do not describe either backend as deployed/production without a fresh check.

## 2. Apps Script API — owner-provided implementation history
The owner supplied a combined v2/v3 Code.gs implementation in the conversation. The conversation record describes:
- Apps Script Web App with doGet(e) routing by action.
- v2 actions home, health, info.
- v3 additions including summary, JSON response and JSONP callback support.
- YouTube Analytics Advanced Service use for daily channel metrics.
- An earlier source paste contained two doGet() declarations. In JavaScript, the later declaration takes precedence; the final source should contain exactly one doGet() router.
- The owner reported that home, health and info routes returned success.
- A root response screenshot later identified the project as AnimeHub Live API v3.0 and listed home, health, info and summary. This does not prove each route is currently working.

### Route matrix
| Route | Intended result | Evidence/status |
|---|---|---|
| ?action=home | API welcome / service overview | Owner reported success |
| ?action=health | Health/status | Owner reported success; CI smoke check added |
| ?action=info | Project/version/endpoint details | Owner reported success |
| ?action=summary | YouTube Analytics totals and daily series | Discussed/pasted; latest deployed result not independently confirmed |
| unsupported action | Structured invalid-action response | Described in source discussion |

### Summary query described in the supplied source
- Analytics account selector: channel==MINE.
- Metrics: views, estimatedMinutesWatched, subscribersGained, subscribersLost.
- Dimension: day.
- The intended response included summary totals, net subscribers, a daily series, and update metadata.
- The dashboard consumer expects status, views, watchTime, subscribers, recentUploads, updatedAt and series.
- The exact response property mapping must be checked against the current deployed source; do not assume that all described fields match.

### Apps Script deployment/security
The reported deployment setting was execute as deploying account and accessible to anyone. This is risky for owner-authorized/private channel analytics. Do not expose owner-authorized data through a public unrestricted endpoint. JSONP is not authentication. Deployment URL and deployment identifiers are intentionally excluded from this public repo. If a deployment URL has been shared publicly, review access and consider rotating/redeploying.

## 3. Frontend API consumer
File: assets/live-channel.js
- Calls action=summary through JSONP.
- Callback name is generated per request and query includes a cache-busting timestamp.
- Accepts only a response with status === 'success' and Array.isArray(series).
- Renders views, watch time in hours, subscriber figure, recentUploads, update time, and daily views graph.
- If the request fails, it renders a clearly labelled historical fallback and sets status SNAPSHOT FALLBACK; it must not label fallback data as live.
- The historical fallback embedded in this JS has period 2026-12-16 to 2026-12-19 and series 71, 234, 129, 54 views. Its total is 488 views, 144 watch minutes, +6 gained, -5 lost, +1 net. This is a distinct snapshot from the separate three-day file described below.

## 4. Historical analytics datasets — do not conflate
### Partial three-day dataset: data/analytics-snapshot.json
- Period 2026-12-16 to 2026-12-18.
- 434 views, 134 watch minutes, 6 subscribers gained, 5 lost, +1 net.
- Daily: Dec 16 71 views / 11 watch minutes / +5 / -5; Dec 17 234 / 92 / +1 / 0; Dec 18 129 / 31 / 0 / 0.
- Explicitly marked incomplete seven-day report and not live.

### Four-day dataset reported from connected YouTube analytics: 2026-12-16 to 2026-12-19
- Dec 16: 71 views, 11 watch minutes, +5 gained, -5 lost, 2 likes, 0 comments, 0 shares.
- Dec 17: 234 views, 92 watch minutes, +1 gained, 0 lost, 41 likes, 2 comments, 2 shares.
- Dec 18: 129 views, 31 watch minutes, 0 gained, 0 lost, -17 likes (anomalous source value), 0 comments, 4 shares.
- Dec 19: 54 views, 10 watch minutes, 0 gained, 0 lost, 13 likes, 0 comments, 0 shares.
- Totals: 488 views, 144 watch minutes, +6 gained, -5 lost, +1 net, reported net likes 39 (includes anomalous -17), 2 comments, 6 shares.
- A separate channel total snapshot was 485 views, 1 subscriber, 31 public videos. These are different measures/time bases; never force totals to reconcile.
- A traffic-source report for the 488-view period listed: YT_CHANNEL 423; YT_SEARCH 20; EXT_URL 14; SHORTS 13; PLAYLIST 7; SUBSCRIBER 4; NO_LINK_OTHER 4; YT_OTHER_PAGE 3. Traffic-source watch time was 140 minutes, distinct from daily 144 minutes.
- Per-video analytics had 30 records; do not average or sum average-view-duration metrics as if they were totals.
- Daily analytics cache was reported around 341 seconds old when retrieved.

### Public/channel snapshot: data/channel-performance-snapshot.json
- Reported at 2026-12-21T20:22:00Z: 1 subscriber, 485 total views, 31 public videos.
- Separate 30-day Shorts report (2026-11-17 to 2026-12-16): 71 Shorts views, 26 engaged views, 11 watch minutes, 24-second average view duration, 34.1% average viewed, 0 subscribers gained.
- The file contains individual video rows. Treat them as a historical snapshot, not live API output.

## 5. Node.js backend prototype
Files: server/server.js, server/package.json, server/README.md.
- Node >=20, ES modules.
- Dependencies: Express 4.21, Helmet 8, googleapis 144, better-sqlite3 11.8, dotenv 16.4.
- SQLite stores a single encrypted token record. AES-256-GCM encryption is intended using a 32-byte base64 TOKEN_ENCRYPTION_KEY.
- OAuth read-only scopes: https://www.googleapis.com/auth/yt-analytics.readonly and https://www.googleapis.com/auth/youtube.readonly.
- Routes: GET /health; GET /oauth2/start; GET /oauth2/callback; GET /api/youtube/channel/summary; POST /api/youtube/disconnect.
- Summary query currently asks for the previous 7 days, dimensions day, metrics views, estimatedMinutesWatched, subscribersGained, subscribersLost, and latest 5 uploads.
- Environment: APP_ORIGIN, OAUTH_REDIRECT_URI, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, TOKEN_ENCRYPTION_KEY; optional DATABASE_PATH and PORT.
- This server is a prototype only. Not confirmed deployed, configured, security-reviewed, or connected to the frontend.

### Required Node backend security fixes before production
- Add express cookie-parser or another robust signed/secure session mechanism; current source writes a cookie but does not register cookie middleware (callback manually parses raw cookie).
- Validate OAuth state using a safe constant-time comparison that first checks equal byte lengths; timingSafeEqual throws on unequal lengths.
- Add explicit CSRF protection for POST disconnect and all future write routes.
- Add OAuth state expiry/one-time server-side storage and session binding; current cookie-only state flow needs hardening.
- Confirm secure cookie flags, same-site behavior, proxy trust and HTTPS deployment.
- Revisit CORS origin allowlist and reject unexpected Origin values; CORS alone is not authentication.
- Protect health/connection metadata as appropriate, add rate limits, audit logs without secrets, token revocation on disconnect, error handling, and persistent DB/key backups.
- Verify token refresh behavior and encrypted token writes.
- Never log OAuth tokens, authorization codes, cookies or private analytics payloads.

## 6. Automation and CI
- .github/workflows/validate.yml runs on pushes to main, pull requests, manual dispatch, and daily at 02:30 UTC (08:00 IST).
- It validates channel config, required files, HTML entry point, JS syntax, asset references, service worker, manifest and HTML/JS bindings.
- It also calls the Apps Script health endpoint and checks for a non-empty expected health response.
- This is a daily smoke check, not a continuously running backend and not full YouTube channel automation.
- Verify the Actions run history after changes; a queued/pending run is not a pass.
- No scheduled publishing, video uploads, privacy changes, thumbnail writes, public comment replies or moderation are enabled.

## 7. Safe automation boundary
Suitable for unattended read-only/draft automation after tests: health checks, analytics refresh, historical snapshots, charts, reporting, content ideas, SEO drafts, title/description suggestions and alerts.
Require separate action-specific approval: publish, schedule, delete, unlist, privacy changes, thumbnail replacement, public comment replies/moderation and channel settings.
Keep credentials in host secret manager or local untracked .env only. Never commit .env, OAuth client secrets, refresh/access tokens, session cookies, OTPs, passwords, deployment URLs that expose owner authority, or private raw responses.

## 8. Exact missing artifacts
- The original full Code.gs text was supplied in chat, but the exact complete source artifact is not present in the current repository checkout available for this update. Do not fabricate or reconstruct it and label it original.
- No verified sanitized fixtures for the deployed Apps Script responses are archived.
- The deployed summary route has not been independently confirmed against current deployment.
- No production Node host or OAuth client is verified.
- The dashboard is not confirmed connected to a secure production backend.

## 9. Handoff checklist
1. Export exact deployed Code.gs from Apps Script; review secrets and duplicate doGet declarations.
2. Commit the exact sanitized source, not a guessed rewrite.
3. Save sanitized response fixtures for home, health, info, summary.
4. Test summary with the channel owner’s authorization and confirm actual response schema.
5. Decide whether to harden Apps Script or deploy the Node backend; avoid maintaining two competing production APIs.
6. Complete Node security fixes before production.
7. Put credentials in the host secret manager.
8. Connect dashboard only to authenticated read-only API.
9. Add monitored alerts and verify scheduled CI outcomes.
10. Keep all public/write actions behind explicit approval and an audit trail.
