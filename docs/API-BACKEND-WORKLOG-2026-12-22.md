# API/backend work log — 2026-12-22

## Goal

Preserve the useful AnimeHub API and dashboard context in Git so future development can continue from a durable project record.

## Apps Script API status

The user reported that **AnimeHub Live API v2.0** is deployed as a Google Apps Script JSON Web App and that these routes work:

- `?action=home`
- `?action=health`
- `?action=info`

The Apps Script entry point is `doGet(e)`. The API router was described as returning project/service metadata, version/timestamp and endpoint information, plus an invalid-action response for unsupported actions.

The YouTube Analytics advanced service was reportedly added to the Apps Script project. A `summary` action was discussed, using the authenticated channel and daily YouTube Analytics metrics (views, estimated minutes watched, subscribers gained/lost). That route is **not marked verified** until it is tested against the deployed source with correct owner authorization.

## Channel identity and saved snapshot

- Channel: AnimeHub
- Handle: `@animehub.edits_yt`
- Channel ID: `UCIHLLsJeqjeDpHDE7AnH5EA`
- Country: India
- Public snapshot reported 2026-12-21 20:22 UTC: 485 channel views, 1 subscriber, 31 public videos.
- Separate 30-day Shorts analytics snapshot (2026-11-17 to 2026-12-16): 71 Shorts views, 26 engaged views, 11 minutes watch time, 24-second average view duration, 34.1% average viewed, 0 subscribers gained.

The 30-day Shorts analytics metric and the public channel total are different measures and must not be added together. Video-level rows and these figures are stored separately in `/data/channel-performance-snapshot.json`.

## Existing dashboard changes already present in Git

- Saved channel/Shorts analytics snapshot and 31 video rows.
- Video performance table.
- Video comparison line graph with views, likes and comments series.
- Service worker cache version updated for the graph changes.

The line graph normalizes each metric to its own maximum so all three series can be visible together. Exact values remain in the table. The source values are user-supplied snapshots, not a live feed.

## Backend architecture distinction

There are two separate backend tracks in the repository:

1. `/backend/apps-script/`: documentation of the currently reported Google Apps Script API v2.0 prototype.
2. `/server/`: separately documented Node.js secure-backend architecture requiring hosting secrets and OAuth token storage.

Do not assume these are the same deployment or that the Node.js service is already deployed.

## What is not in Git yet

- The actual deployed Apps Script `Code.gs` source.
- Sanitized sample JSON payloads from the live `home`, `health`, and `info` routes.
- Confirmed end-to-end evidence for the proposed `summary` route.
- A verified live connection from the GitHub Pages dashboard to the Apps Script API.

No credentials, OAuth tokens, private keys, or deployment URLs are included in this work log.

## Immediate next steps

1. Export and review the current Apps Script source; commit only after checking it for secrets.
2. Save sanitized response fixtures for all confirmed routes.
3. Verify the summary route and OAuth permissions.
4. Decide whether Apps Script will be hardened for production or replaced by the Node.js backend.
5. Add authenticated read-only API integration to the dashboard only after the response schema and access policy are stable.
6. Add smoke tests and document every backend deployment/version change.

## Working rule for future sessions

Use this work log, `/backend/apps-script/README.md`, the repository's `/server/README.md`, and the data files as the project handoff. Re-fetch current files from the default branch before making edits. Do not invent missing source code, live metrics, API responses, or deployment status.
