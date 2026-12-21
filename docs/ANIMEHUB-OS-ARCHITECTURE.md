# AnimeHub OS — Architecture & Delivery Plan

## Product definition
AnimeHub OS is a creator-focused operating environment delivered first as native applications on Android and desktop. It shares one CreatorOS web platform and secure backend. This repository currently hosts a static GitHub Pages Creator Studio; the OS work is isolated under products/ and does not replace the existing site.

**Scope distinction:** these first deliverables are native application shells, not a new Android/Linux/Windows kernel or replacement firmware. A true custom OS distribution requires bootloader/device support, kernel/device trees, drivers, signing, update infrastructure and hardware-specific testing.

## Parallel workstreams
1. CreatorOS web platform: preserve the current GitHub Pages app while adding shared contracts.
2. Android shell: Kotlin app, offline-safe local shell, secure system-browser sign-in later.
3. Desktop shell: Electron app with context isolation, sandboxing and restrictive navigation.
4. Shared platform: versioned API, authentication, sync, audit log and entitlements.

## Repository layout
- products/android/ — Android Studio project.
- products/desktop/ — desktop shell.
- products/shared/ — shared contracts and design tokens (next milestone).

## Security baseline
- Never commit OAuth secrets, refresh tokens, signing keys, keystores, passwords or production data.
- Android authentication must use secure HTTPS and system-browser handoff; never capture passwords in a WebView.
- Desktop renderer: context isolation, sandbox, no Node integration, restrictive navigation and CSP.
- Public YouTube actions require review and explicit confirmation.
- Analytics must be labeled live, cached or demo; never fabricate metrics.
- Keep main and GitHub Pages unchanged until a reviewed pull request is accepted.

## Milestones
### M0 — Safe foundation
- Isolated feature branch from main.
- Android and desktop starter projects plus this architecture.
- Verify source structure and static checks.

### M1 — Functional app shells
- Android build, offline landing screen, debug APK.
- Desktop builds for Windows/Linux/macOS, app menu and packaged installers.
- Both shells open CreatorOS; neither is represented as a kernel OS.

### M2 — CreatorOS product
- Responsive dashboard, workspace navigation, planner, SEO drafts, thumbnail library and analytics status.
- User-scoped API and storage.
- Authentication, roles, billing and audit logging.

### M3 — Secure integrations
- Google OAuth authorization-code flow with PKCE where supported, server-side token encryption and revocation.
- Read-only analytics first; write scopes only after opt-in.
- Tenant isolation, rate limits, CSRF protection and security tests.

### M4 — OS-level capabilities
- Android: share target, notification channels, shortcuts and controlled background sync.
- Desktop: system tray, deep links, notifications and signed auto-updates.
- Evaluate AOSP only after choosing target hardware and securing device-tree/driver support.

## Acceptance criteria
- Existing root site and assets remain unchanged in this foundation PR.
- No secrets or private endpoints are added.
- Projects have clear build instructions and truthful capability labels.
- Static checks pass; platform builds are separately reported if SDKs/runners are unavailable.
