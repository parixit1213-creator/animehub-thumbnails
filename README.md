# AnimeHub Creator Studio ⚡

A creator command centre for **@animehub.edits_yt**. This project extends the existing repository; it does not create a second repo.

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
- **SEO Studio:** draft Shorts titles, descriptions and tags in the browser.
- **Content Planner:** add/remove ideas; data is stored in that browser's localStorage (not synced to GitHub).
- **Thumbnail Library:** repository-hosted image assets and naming/format guidance.
- **Community Posts:** reusable polls and post prompts.
- **Analytics guide:** secure YouTube Analytics integration plan.
- **Quality Check:** GitHub Actions validation on pushes, pull requests and manual runs.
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
