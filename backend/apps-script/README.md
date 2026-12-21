# AnimeHub Live API — Google Apps Script

Last reviewed: 2026-12-22

## Purpose

This folder documents the Google Apps Script Web App prototype called **AnimeHub Live API v2.0**. It is a separate prototype from the Node.js backend described in `/server`. Keep those two implementations clearly distinguished until one is selected as the production backend.

## Confirmed prototype details

- Runtime: Google Apps Script.
- Entry point: `doGet(e)`.
- Response style: JSON over HTTP GET.
- Deployment: Apps Script Web App; the reported deployment was configured to execute as the deploying account and allow access to anyone.
- Reported working routes:
  - `?action=home`
  - `?action=health`
  - `?action=info`
- The user reported successful tests for all three routes.
- The router returns an invalid-action response for unsupported actions.
- The project is a basic API shell at this stage. It does not yet contain a verified anime catalogue, search index, episode database, or streaming catalogue.

## Route contract

| Route | Purpose | Verification |
|---|---|---|
| `GET ?action=home` | API home / service overview | Reported working |
| `GET ?action=health` | Basic service health response | Reported working |
| `GET ?action=info` | Project and endpoint information | Reported working |
| Unknown action | Structured invalid-action response | Described in the existing router |

The response envelope has been described as including service status, project/version information, timestamp, and endpoint information where applicable. Exact response JSON should be copied from the deployed API or source before consumers depend on individual property names.

## YouTube analytics work discussed

- The YouTube Analytics advanced service was added to the Apps Script project, according to the user.
- A daily summary route named `summary` was discussed as a next step. The proposed query used the authenticated channel (`channel==MINE`) and metrics such as views, estimated minutes watched, subscribers gained, and subscribers lost, grouped by day.
- **Do not treat `?action=summary` as production-ready or verified.** It needs an end-to-end test with the channel owner's OAuth authorization and the exact deployed source.
- The channel owner and Apps Script deployment were reported to use the same Google account. This does not by itself prove that OAuth scopes, API enablement, or analytics permissions are correct.

## Security and deployment cautions

The reported Web App setting "execute as me / access anyone" can make the deployment callable by the public while it runs with the owner's authority. Do not expose private channel analytics or privileged operations through an unrestricted public endpoint.

Before adding private data:
1. Restrict access or put a properly authenticated backend/API gateway in front of the script.
2. Validate every request and enforce least privilege.
3. Never put OAuth refresh tokens, client secrets, passwords, cookies, or API keys in this repository or frontend.
4. Avoid JSONP for private data; it does not provide authentication.
5. Return only the minimum fields needed by the dashboard.
6. Add rate limits, error handling, and an audit trail before any write operation.
7. Keep all YouTube write operations disabled until an explicit, action-specific approval flow exists.

The deployment URL is intentionally not stored here. Do not commit deployment URLs if they expose private owner-authorized data.

## Current known limitations

- The actual Apps Script source file (`Code.gs`) has not yet been archived in this repository.
- The exact deployed response payloads have not yet been captured as fixtures.
- The `summary` action is proposed/discussed, not confirmed working.
- No verified anime search/catalogue/episode endpoints exist yet.
- No verified live refresh integration is connected to the public GitHub Pages dashboard.
- The dashboard's saved channel snapshot is historical data, not a live API response.

## Next engineering tasks

1. Export the current Apps Script source and review it before committing a sanitized copy.
2. Capture sample JSON responses for `home`, `health`, and `info`; remove private values first.
3. Test malformed and unsupported actions.
4. Verify YouTube Analytics API enablement, scopes, owner authorization, and the proposed summary route.
5. Choose one production backend architecture: hardened Apps Script or the separately documented Node.js service in `/server`.
6. Add authenticated read-only endpoints first; connect the dashboard only after response contracts and access control are verified.
7. Add automated smoke tests and document deployment/version changes.

## Source of truth

This document records what was reported in the conversation and separates verified-by-report items from unverified proposals. The deployed Apps Script project remains the runtime source of truth until its source is exported and committed here.
