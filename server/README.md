# AnimeHub YouTube backend

This service provides read-only YouTube Analytics and channel metadata for the AnimeHub dashboard. It is intentionally separate from the public GitHub Pages frontend.

## Required hosting secrets

Set these in the backend host's secret manager (never commit real values):

- `APP_ORIGIN`: `https://parixit1213-creator.github.io`
- `OAUTH_REDIRECT_URI`: `https://YOUR-BACKEND-DOMAIN/oauth2/callback`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `TOKEN_ENCRYPTION_KEY`: base64-encoded 32-byte random key
- `DATABASE_PATH`: persistent disk path, e.g. `./data/animehub.sqlite`

Use persistent storage for the SQLite database. The OAuth refresh token is encrypted at rest with AES-256-GCM. Back up the encryption key separately and restrict access to the host.

## Google Cloud setup

Create/select a Google Cloud project, enable YouTube Analytics API and YouTube Data API v3, configure the OAuth consent screen, and create a **Web application** OAuth client. Add the exact callback URL above as an authorized redirect URI. Start with the least-privilege scopes requested by this service: `yt-analytics.readonly` and `youtube.readonly`.

Google requires the channel owner to complete the OAuth consent screen in a browser. Do not send passwords, OTPs, client secrets, or refresh tokens in chat.

## Run

```sh
cd server
npm install
cp .env.example .env
# Fill secrets locally or in your host's secret manager.
npm start
```

Health check: `GET /health`. OAuth: `GET /oauth2/start`. Analytics: `GET /api/youtube/channel/summary`.

The frontend still needs its API base URL configured after deployment. Analytics freshness and API quotas are controlled by YouTube; this is not a second-by-second live feed. No publishing, deleting, privacy changes, or other write actions are exposed by this service.
