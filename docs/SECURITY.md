# Security and integrations

## Never commit
- OAuth client secrets, refresh/access tokens, API keys, passwords, browser cookies or private account exports.
- Personal email addresses or private analytics exports unless explicitly intended and access-controlled.

## Planned YouTube integration
Use YouTube Data API v3 for channel/video metadata and YouTube Analytics API for reporting. Use Google OAuth 2.0 with the minimum scopes needed. Prefer read-only scopes for analytics. A secure backend is required for token storage and privileged write operations; GitHub Pages is static hosting and must not hold secrets.

## GitHub Actions
Use repository Actions secrets only for values required by a workflow. Do not print secrets in logs. Restrict workflow permissions to the minimum required. Review third-party actions and pin to immutable commit SHAs before production use.

## Current status
The public Creator Studio is a static front end. It does not currently perform OAuth, upload thumbnails to GitHub from the browser, or connect to YouTube publishing endpoints. Those capabilities require secure backend/API setup and explicit authorization.
