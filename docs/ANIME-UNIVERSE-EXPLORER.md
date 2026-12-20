# Anime Universe Explorer

AnimeHub now includes an on-demand anime catalogue explorer powered by the public AniList GraphQL API.

## What it does
- Search anime by title.
- Filter by format and sort by match, popularity, score, trending or newest.
- Display English/Romaji/native title, format, status, year, episode count, community score, genres, synopsis and catalogue link.
- Excludes entries marked as adult by the provider.
- Loads 12 results per request and does not mirror the catalogue into GitHub or browser storage.

## Smart operating rules
1. Fetch only when the user searches or requests popular titles.
2. Never crawl pages, bulk-export, mirror or use AniList as a backup database.
3. Respect provider rate limits; on HTTP 429, stop and let the user retry later.
4. Treat scores, airing status, year, episode counts and synopsis as provider-supplied data, not independently verified facts.
5. Verify dub language, regional streaming availability and release details from the distributor before using them in video metadata.
6. Do not present popularity as a guarantee of YouTube performance.

## Provider and compliance
- API endpoint: https://graphql.anilist.co
- Getting started: https://docs.anilist.co/guide/graphql/
- Rate limiting: https://docs.anilist.co/guide/rate-limiting/
- Terms of use: https://docs.anilist.co/guide/terms-of-use/

AniList documents a public GraphQL API with a large anime catalogue and character/staff data. Its terms prohibit hoarding and mass collection and restrict using the API as a backup data store. This integration therefore performs user-triggered lookups only.

## Limits
This is a catalogue search module, not a complete local archive of every anime, character, episode, studio, soundtrack or streaming service. API availability, data completeness and terms can change. No external catalogue can guarantee literally every anime entry worldwide.
