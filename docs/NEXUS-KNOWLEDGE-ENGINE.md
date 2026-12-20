# NEXUS Knowledge Engine

NEXUS is the multi-source research layer for World Intelligence OS.

## What it does
- Accepts a topic or question.
- Searches Wikipedia's REST summary endpoint, Wikidata's entity search and OpenAlex's scholarly works API in parallel.
- Labels each result by source and links to the original record.
- Reports unavailable sources rather than silently pretending the search succeeded.

## Evidence-first design
NEXUS is a retrieval and discovery engine, not an omniscient model. Search snippets can be incomplete or wrong. Verify important facts using primary sources, publication details and dates. It does not synthesize a definitive answer, claim exhaustive coverage, or train a model.

## Why this is different
The interface combines general encyclopedic context, structured entity discovery and scholarly literature discovery in one query flow, with source identity visible on every result. This is a useful architecture, not a claim that nobody has built similar systems.

## Current limits
- Browser-based public APIs; provider availability, rate limits and CORS policies can change.
- No API keys, private account access, background crawling, bulk harvesting or complete world-data mirror.
- No live LLM reasoning in this static app. A real AI model requires a secure backend, server-side secret management, rate limiting, usage controls and an explicit privacy policy.
- Do not send personal or confidential information into public search providers.
