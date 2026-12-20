# World Intelligence OS

A unified interface for the existing AnimeHub Creator OS, global knowledge registries, Asia directory and anime catalogue explorer.

## Modules
- Overview: launchpad and status.
- Astra-style Copilot, SEO Studio, Script Lab, Content Planner, Community Lab, Thumbnail Library, Analytics and Creator Intelligence: AnimeHub creator tools.
- Anime Universe: on-demand AniList anime catalogue lookup.
- World Explorer: on-demand Wikidata entity search and 12 domain launchpads.
- Asia directory and global taxonomy/source registry: versioned starter datasets in `data/`.

## Architecture
- Static frontend hosted on GitHub Pages.
- Public data lookups run from the browser on demand.
- Local planning and analytics data remains in browser storage unless exported.
- GitHub Actions validates code and structured registries.
- No private account credentials are stored in the frontend.

## Data quality rules
- Separate live catalogue/API results from locally verified datasets.
- Show source, retrieval date and reference period for changing facts.
- Prefer UN agencies, national statistical offices, official institutions and peer-reviewed sources for authoritative claims.
- Wikidata is a discovery layer; verify important claims against linked primary sources.
- Never claim complete coverage or zero errors.

## Current limitations
This is a modular web OS/PWA, not a computer operating system. It has no kernel, device-level control, always-on background agent, cloud database or universal AI model. Those require a separately deployed secure backend, authentication, database, monitoring and model/API integration.
