# AnimeHub Creator Studio ⚡

A creator command centre for **@animehub.edits_yt**.

## Open the studio
Visit the repository's `index.html` on GitHub Pages after enabling Pages in repository Settings → Pages (Deploy from branch: `main`, folder: `/ (root)`). Until Pages is enabled, preview the files directly in the repository.

## Included in v1
- SEO Studio: browser-side Shorts title, description and tag drafts with copy buttons.
- Content Planner: add/remove ideas; saved in the current browser using localStorage.
- Thumbnail Library: existing assets plus naming/format guidance.
- Analytics integration guide and safe automation boundaries.
- GitHub Actions validation for required files and channel configuration.

## Repository map
- `index.html`, `assets/` — creator studio UI
- `thumbnails/` — organised thumbnail asset library
- `seo/` — metadata patterns and quality checks
- `content-calendar/` — publishing plan guidance
- `community-posts/` — reusable poll/post prompts
- `analytics/` — analytics integration notes
- `config/channel.json` — AnimeHub brand and safety settings
- `.github/workflows/validate.yml` — repository validation

## Important limitations
This version does **not** connect to live YouTube analytics or publish/edit YouTube videos. Analytics requires a separately authorised YouTube Analytics API integration. Never commit OAuth tokens, API keys, cookies, or passwords. Use GitHub Actions secrets or a secure backend for future integrations.

The studio only drafts and organises. Publishing, scheduling, deleting/unlisting videos, and public comment replies remain disabled. Anime footage and artwork may be copyrighted; check permissions before use.

## Brand
- Handle: `@animehub.edits_yt`
- Tagline: `ENTER THE WORLD OF ANIME ⚡`
- Shorts artwork: 1080×1920
- Standard video artwork: 1280×720
