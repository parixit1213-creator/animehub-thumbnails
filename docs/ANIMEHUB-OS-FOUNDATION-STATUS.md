# AnimeHub OS + CreatorOS — Foundation Status

Date: 2026-12-22
Development branch: `os/parallel-foundation-2026-12`
Base: existing `main` branch (left unchanged by this work).

## Product tracks

### CreatorOS
A responsive web workspace intended to unify creator analytics, production planning, metadata, workflow and account management. The first foundation page is `creatoros/index.html`. The existing root AnimeHub Studio remains intact.

### Android
`os/android/` contains a native Android launcher starter. It registers a launcher entry and HOME intent and opens the CreatorOS workspace. This is an application/launcher, **not** an Android OS image or custom ROM.

### PC
`os/desktop/` contains an Electron desktop shell starter with context isolation, sandbox enabled, Node integration disabled and restricted navigation. This is a desktop application shell, **not** a bootable PC operating system.

## Architecture direction
- CreatorOS web client shared by Android and PC.
- Server-side per-user identity and isolated data.
- Google OAuth with least-privilege scopes and encrypted refresh tokens.
- Analytics read-only by default.
- Draft-first workflow; public YouTube actions require explicit user confirmation.
- No credentials, tokens, cookies or private user exports in Git.

## Verification and limitations
- Repository branch created from `main`; existing `main` was not modified.
- Source files for existing root app, backend and PWA manifest/service worker were fetched and inspected before adding new files.
- New Android/desktop projects are starter scaffolds. They have not been compiled or packaged in this environment.
- The Android starter requires Android Studio/SDK 35 and a compatible JDK/Gradle setup.
- The desktop starter requires Node.js and Electron dependency installation.
- CreatorOS is a first static foundation page; it does not yet have login, database, multi-tenant backend, live analytics, billing or production automation.
- The existing server backend is an experimental prototype with a single global token record and unauthenticated disconnect endpoint. It must not be exposed publicly or treated as multi-user production infrastructure.

## Next engineering gates
1. Add automated HTML, JavaScript, Android manifest and Electron config validation.
2. Replace the global token record with user-scoped OAuth sessions and protected disconnect.
3. Add database migrations, user isolation, rate limiting, CSRF/state handling, audit logging and secret rotation.
4. Build native Android app and desktop shell on CI; produce test artifacts.
5. Test on actual Android device and Windows/Linux/macOS environments.
6. Add secure deployment, signed release artifacts and privacy/terms documentation.
7. Only then invite external beta users or introduce paid plans.

## Rollback
All changes are isolated to this branch. To discard this foundation, leave `main` unchanged and delete the feature branch after reviewing any needed work. Do not force-push over main.
