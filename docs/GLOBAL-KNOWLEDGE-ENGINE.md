# Global Knowledge Engine 🌍

A source-first, expandable knowledge system for the AnimeHub repository.

## Scope
The engine is designed to organize public, non-sensitive knowledge across:
- Countries, territories, geography and maps
- History, civilizations, languages and culture
- Science, mathematics, technology and computing
- Space, astronomy, Earth systems, climate and environment
- Education, literature, arts and sport
- Economics, trade, development and public statistics
- Health and public-health information from authoritative sources
- International institutions, law and civic information
- Current affairs as dated, source-linked snapshots

This is a structured starting framework, not a claim that the repository already contains every fact on Earth.

## Source hierarchy
1. Primary official publishers and datasets (UN, World Bank, WHO, UNESCO, NASA, national statistical offices, government open-data portals).
2. Peer-reviewed research and recognized scientific institutions.
3. Reputable reference sources for context.
4. Community knowledge graphs (for discovery and entity linking only; verify important claims independently).

Useful starting points:
- [UN System Data Commons](https://data.un.org/)
- [World Bank Open Data](https://data.worldbank.org/)
- [World Bank Indicators API](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392)
- [Wikidata](https://www.wikidata.org/)
- [Google Data Commons](https://datacommons.org/)
- [NASA Open Data](https://data.nasa.gov/)
- [WHO Data](https://www.who.int/data)
- [UNESCO](https://www.unesco.org/en/data)

## Data contract
Every dataset should declare:
- schema version, dataset ID, title, description and domain
- publisher/source URL and licence/usage terms
- retrieval date, publication/reference period and update frequency
- units, geography, language and methodology where applicable
- confidence/verification state and known limitations

Every factual record should carry a stable ID and provenance. Time-sensitive facts must be dated. Missing values stay null; never fabricate them. Conflicting sources are recorded as conflicts, not silently merged.

## Automatic techniques
- Scheduled GitHub Actions can refresh supported public APIs.
- Pull requests and commits preserve a reviewable change history.
- JSON schema and custom validators catch malformed records, duplicate IDs and missing provenance.
- Freshness checks flag datasets beyond their declared update window.
- Source health checks report endpoint failures without replacing good cached data.
- Snapshots are stored as versioned JSON/CSV; large datasets should use external official APIs rather than copying entire portals into Git.
- Search and filters can be added to the Creator Studio UI; an actual AI answer engine requires a secure backend and model integration.

## Reliability and safety
Automation does not make a source correct. Validate publisher, definitions, dates, units, licence and methodology. Do not collect private personal data, credentials or sensitive records. For health, legal, financial and safety topics, show authoritative sources and context; do not present the system as a professional service.

## Current implementation status
- Source registry and domain taxonomy: repository files.
- Structural validation: GitHub Actions.
- Asia directory: initial UN M49 country/area index; descriptive fields remain unfilled until verified.
- Live global harvesting, semantic search, embeddings, model-powered answers and a production database: future stages, not yet active.

## Expansion workflow
1. Select a domain and an authoritative source.
2. Record licence, schema and update cadence.
3. Add a small, testable dataset.
4. Add a validator and provenance checks.
5. Run quality checks; inspect the data diff.
6. Merge only after review.
7. Monitor source health and refresh cadence.
