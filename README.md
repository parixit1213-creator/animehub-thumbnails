# AnimeHub Creator Studio ⚡

A lightweight, mobile-friendly creator workspace for **AnimeHub (@animehub.edits_yt)**.

## Open the project
- **Creator Studio:** https://parixit1213-creator.github.io/animehub-thumbnails/
- **YouTube channel:** https://www.youtube.com/@animehub.edits_yt
- **YouTube Studio:** https://studio.youtube.com/channel/UCIHLLsJeqjeDpHDE7AnH5EA
- **Repository:** https://github.com/parixit1213-creator/animehub-thumbnails
- **Quality checks:** https://github.com/parixit1213-creator/animehub-thumbnails/actions

## Channel identity
- Channel: AnimeHub
- Handle: `@animehub.edits_yt`
- Channel ID: `UCIHLLsJeqjeDpHDE7AnH5EA`
- Tagline: **ENTER THE WORLD OF ANIME ⚡**
- Focus: anime edits, character moments, battles, comparisons and Shorts.

## What's included
- **Overview and Command Center:** quick links and a locally saved daily checklist.
- **SEO Studio:** draft titles, descriptions, hashtags and tags in the browser.
- **Script Lab and Copilot:** local script outlines and rule-based creator guidance.
- **Content Planner:** save ideas in browser localStorage and import/export JSON backups.
- **Community Lab:** draft polls, matchups and audience prompts.
- **Thumbnail Library:** organise artwork stored in the repository.
- **Anime Universe:** on-demand anime discovery using the AniList API.
- **Analytics and Live Channel:** guidance and a placeholder monitor; no live YouTube analytics are embedded.
- **Workflow and documentation:** publishing checks, channel playbooks and operating guides.
- **GitHub Actions:** checks required files, HTML references, JavaScript syntax, manifest and app bindings.

## Local data and backups
The Content Planner and Command Center save data in the current browser's localStorage. This data is not synced to GitHub or another device. Export Planner backups before clearing browser data or changing devices. Do not commit personal exports or temporary files.

## Thumbnail workflow
1. Create artwork for the exact video.
2. Store the final image in `thumbnails/` with a descriptive filename.
3. Verify the image URL and format.
4. Apply it only to the matching video through an authorised YouTube integration.
5. Confirm the result in YouTube Studio.

Recommended formats: Shorts artwork 1080×1920 (9:16); standard video thumbnails 1280×720 (16:9). A custom YouTube thumbnail requires an eligible, verified channel and a supported image.

## Security and integration status
This is a **static GitHub Pages app**. Browser tools run locally; they do not provide YouTube OAuth, secure token storage, live Analytics, direct YouTube publishing, or a private cloud database.

A secure backend and Google OAuth 2.0 are required for real account integrations. Never put passwords, API keys, OAuth tokens, cookies or private account data in frontend code, this public repository, issues or logs. Use server-side secret storage.

Publishing, scheduling, deleting, unlisting, privacy changes and public comment actions require explicit review and confirmation. Use only footage, music and artwork you own or are authorised to use; editing or crediting copyrighted material does not automatically grant permission.

## Project documentation
- [Master creator playbook](docs/ANIMEHUB-MASTER-PLAYBOOK.md)
- [Daily operations](docs/DAILY-OPERATIONS.md)
- [Operations checklist](docs/OPERATIONS-CHECKLIST.md)
- [Shorts growth and testing system](docs/SHORTS-GROWTH-SYSTEM.md)
- [SEO and metadata library](docs/SEO-METADATA-LIBRARY.md)
- [Analytics decision engine](docs/ANALYTICS-DECISION-ENGINE.md)
- [Rights, privacy and safety](docs/RIGHTS-PRIVACY-AND-SAFETY.md)
- [Secure integration architecture](docs/INTEGRATION-ARCHITECTURE.md)
- [Integration roadmap](docs/INTEGRATION-ROADMAP.md)
- [Project status and roadmap](docs/PROJECT-STATUS-AND-ROADMAP.md)
- [Anime Universe Explorer guide](docs/ANIME-UNIVERSE-EXPLORER.md)
- [SEO templates](seo/templates.md)
- [Analytics notes](analytics/README.md)
- [Thumbnail library guide](thumbnails/README.md)
- [Daily performance tracker template](templates/shorts-performance-tracker.csv)

## API/backend handoff
- [Google Apps Script API v2.0 notes](backend/apps-script/README.md)
- [API inventory and route contract](docs/API-INVENTORY-AND-CONTRACT.md)
- [Full API technical handoff, route history, analytics and security checklist](docs/API-FULL-TECHNICAL-HANDOFF.md)
- [API/backend work log (2026-12-22)](docs/API-BACKEND-WORKLOG-2026-12-22.md)

## Development
The site is deployed from `main` at the repository root. GitHub Actions runs lightweight quality checks on pushes and pull requests. Keep the app dependency-free unless a dependency provides a clear benefit; do not add build output, caches, local exports or credentials to the repository.


- [CreatorOS ₹1 crore business-building blueprint](docs/CREATOROS-1CR-BUSINESS-BLUEPRINT.md)

- [Complete project sale package and buyer due diligence](docs/ANIMEHUB-SALE-PACKAGE.md)
