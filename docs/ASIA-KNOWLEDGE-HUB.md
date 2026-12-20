# Asia Knowledge Hub

A source-led, versioned knowledge base for Asia. This repository is a growing dataset project, not a claim to contain every fact about the continent.

## Data principles
- Geographic baseline: United Nations Statistics Division (UNSD) M49.
- Distinguish sovereign states from separately listed areas.
- Store unknown or unverified fields as null/empty; never fill gaps with guesses.
- Every time-sensitive statistic must include its source, reference period, retrieval date and unit.
- Political status, borders and names can be disputed or change; document the source's terminology.
- Automated validation checks structure, identifiers and duplicate records; it cannot prove every fact is true.

## Current baseline
- `data/asia/countries.json`: 50 Asia country/area entries across five UN M49 subregions.
- Capital, currency, languages, population and GDP fields are intentionally unfilled until individually source-verified.
- Scope count includes Hong Kong SAR and Macao SAR as separate statistical areas; they are not counted as sovereign states in this dataset.

## Planned data domains
1. Country profiles: capital, official names, currencies, languages, administrative divisions, flags, time zones.
2. Geography: landforms, rivers, lakes, climate, ecosystems and verified map references.
3. People and society: population, demographics, education, health and urbanisation.
4. History and heritage: dated timelines with references and regional context.
5. Culture: languages, literature, foodways, festivals, arts and heritage.
6. Economy: comparable indicators with units, years and source metadata.
7. Science and technology: research institutions, infrastructure and documented milestones.
8. Travel and places: geography, heritage sites and practical details with update dates.
9. Current affairs: dated, attributed entries; never mix news with evergreen facts.

## Update workflow
1. Add facts only from authoritative sources (UN agencies, national statistical offices, central banks, official ministries, peer-reviewed research).
2. Preserve source URLs and access dates for each record.
3. Run the repository validation workflow.
4. Review country/area scope and disputed or transcontinental classifications before merging.
5. Update `as_of` and the changelog.

## Primary references
- UNSD M49 methodology: https://unstats.un.org/unsd/methodology/m49/
- UNSD M49 overview data: https://unstats.un.org/unsd/methodology/m49/overview
- World Bank Indicators API documentation: https://datahelpdesk.worldbank.org/knowledgebase/articles/889392
- World Bank API indicator queries: https://datahelpdesk.worldbank.org/knowledgebase/articles/898599

## Important limitation
"All information" is not a finite dataset. This project aims for broad coverage with explicit provenance and controlled updates. No process can honestly promise zero errors; corrections must be traceable.
