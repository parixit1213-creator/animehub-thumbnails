const fs = require('node:fs');
const domains = JSON.parse(fs.readFileSync('data/global/domains.json', 'utf8'));
const sources = JSON.parse(fs.readFileSync('data/global/sources.json', 'utf8'));
if (domains.schema_version !== '1.0.0' || sources.schema_version !== '1.0.0') throw new Error('Unsupported global dataset schema');
const domainIds = new Set();
for (const d of domains.domains) {
  if (!d.id || !d.name || !Array.isArray(d.subdomains)) throw new Error('Invalid domain record');
  if (domainIds.has(d.id)) throw new Error('Duplicate domain ID: ' + d.id);
  domainIds.add(d.id);
}
const sourceIds = new Set();
for (const s of sources.records) {
  if (!s.id || !s.publisher || !s.name || !s.url || !Array.isArray(s.domains)) throw new Error('Invalid source record');
  if (sourceIds.has(s.id)) throw new Error('Duplicate source ID: ' + s.id);
  if (!/^https:\/\//.test(s.url)) throw new Error('Source URL must use HTTPS: ' + s.id);
  for (const d of s.domains) if (!domainIds.has(d)) throw new Error('Unknown domain ' + d + ' in source ' + s.id);
  sourceIds.add(s.id);
}
console.log('Global knowledge registry validation: OK (' + domains.domains.length + ' domains, ' + sources.records.length + ' sources)');
