# AnimeHub Creator Studio ⚡

A complete creator workspace foundation for **@animehub.edits_yt**. This project extends the existing repository; it does not create a second repo.

## Open the studio
- **Live Creator Studio:** https://parixit1213-creator.github.io/animehub-thumbnails/
- **Repository:** https://github.com/parixit1213-creator/animehub-thumbnails
- **Actions:** https://github.com/parixit1213-creator/animehub-thumbnails/actions

GitHub Pages is deployed from `main` / repository root. The quality-check workflow validates project files, channel configuration, HTML references and JavaScript syntax.

## Channel identity
- Channel: AnimeHub
- Handle: `@animehub.edits_yt`
- Channel ID: `UCIHLLsJeqjeDpHDE7AnH5EA`
- Tagline: `ENTER THE WORLD OF ANIME ⚡`
- Direction: mixed anime edits; vibrant visual theme.
- Content pillars: anime edits, character battles, iconic moments and audience comparisons.

## Current Creator Studio modules
- **Overview:** creator home with quick links and workflow guidance.
- **SEO Studio:** draft Shorts titles, descriptions, hashtags and tags in the browser.
- **Content Planner:** add/remove ideas, export/import JSON backups; data stays in that browser's localStorage (not synced to GitHub).
- **Thumbnail Library:** repository-hosted image assets and naming/format guidance.
- **Community Lab:** generate face-off, prediction, rating and next-edit post drafts.
- **Analytics:** YouTube Studio shortcut and performance review guidance; no live data in this static page.
- **Quality Check:** GitHub Actions validation on pushes, pull requests and manual runs.
- **Workflow checklist:** pre-publish quality and rights checks.
- **Issue templates:** structured thumbnail and SEO requests.

## Thumbnail workflow
1. Create the artwork for the exact uploaded video.
2. Commit the final image to `thumbnails/` using a descriptive filename.
3. Wait for Actions checks and Pages deployment.
4. Verify the raw GitHub image URL opens.
5. Only after verification, apply it to the matching YouTube video through the authorised integration.

Formats: Shorts 1080×1920 (9:16); standard video 1280×720 (16:9).

## Operating boundaries
Routine SEO metadata updates, thumbnail creation/storage/application, clear playlist additions, content planning and analytics review are within the requested workflow. Publishing, scheduling, deleting, unlisting, public comment replies/moderation and broad channel-setting changes require a separate confirmation.

Anime footage, music and artwork may be copyrighted. Editing, crediting or adding commentary does not automatically grant permission. Use content you own or are authorised to use.

## Important technical status
This is currently a **static GitHub Pages app**. The SEO builder and planner run in the browser. The planner uses localStorage and is not a cloud-synced database. The site does not yet provide:
- direct browser-to-GitHub thumbnail uploads;
- YouTube OAuth sign-in or secure token storage;
- live YouTube Analytics inside the page;
- automatic YouTube metadata/thumbnail API operations;
- video publishing or scheduling.

A secure backend and Google OAuth 2.0 setup are required for those integrations. Enable YouTube Data API v3 and YouTube Analytics API in Google Cloud. Store credentials only in a secure backend or GitHub Actions secrets—never in frontend code, this public repo, chat messages or logs.

## Documentation
- [Channel playbook](docs/CHANNEL-PLAYBOOK.md)
- [Workflows](docs/WORKFLOWS.md)
- [Security](docs/SECURITY.md)
- [Integration roadmap](docs/INTEGRATION-ROADMAP.md)
- [SEO templates](seo/templates.md)
- [Analytics notes](analytics/README.md)
- [Thumbnail library](thumbnails/README.md)

- [AnimeHub master playbook](docs/ANIMEHUB-MASTER-PLAYBOOK.md)
- [Shorts growth and testing system](docs/SHORTS-GROWTH-SYSTEM.md)
- [SEO and metadata library](docs/SEO-METADATA-LIBRARY.md)
- [Analytics decision engine](docs/ANALYTICS-DECISION-ENGINE.md)
- [Rights, privacy and safety](docs/RIGHTS-PRIVACY-AND-SAFETY.md)
- [Secure integration architecture](docs/INTEGRATION-ARCHITECTURE.md)
- [Structured content pillars](data/content-pillars.json)
- [Shorts performance tracker template](templates/shorts-performance-tracker.csv)

- [Context archive and historical channel data](docs/ANIMEHUB-CONTEXT-ARCHIVE.md)
- [Project status and engineering roadmap](docs/PROJECT-STATUS-AND-ROADMAP.md)
- [Creator operating checklist](docs/OPERATIONS-CHECKLIST.md)


## Asia Knowledge Hub
- [Asia knowledge base and scope](docs/ASIA-KNOWLEDGE-HUB.md)
- [Asia country and area directory](data/asia/countries.json)


## Anime Universe Explorer 🎌
- [Anime Universe Explorer guide](docs/ANIME-UNIVERSE-EXPLORER.md)
- Live title search, popularity and score sorting, format filters, synopsis and catalogue links via AniList on-demand API. No bulk mirroring.

## Global Knowledge Engine 🌍
- [Global knowledge architecture](docs/GLOBAL-KNOWLEDGE-ENGINE.md)
- [Global topic taxonomy](data/global/domains.json)
- [Trusted source registry](data/global/sources.json)
- [Asia directory baseline](data/asia/countries.json)

The global hub starts with a curated domain taxonomy and source registry. NEXUS adds multi-source retrieval, but it is not a complete world encyclopedia or live LLM agent. GitHub Actions validates the structured registries; future domain datasets should be added with provenance, licence, dates and dedicated tests.


## World Intelligence OS
- [NEXUS Knowledge Engine](docs/NEXUS-KNOWLEDGE-ENGINE.md) combines Wikipedia overview search, Wikidata entity discovery and OpenAlex scholarly-work discovery in one evidence-first query.
- [OS architecture and modules](docs/WORLD-INTELLIGENCE-OS.md)
- [World Explorer](#) uses on-demand Wikidata search and links to authoritative domain portals.
- [Anime Universe Explorer](docs/ANIME-UNIVERSE-EXPLORER.md) uses on-demand AniList search.
