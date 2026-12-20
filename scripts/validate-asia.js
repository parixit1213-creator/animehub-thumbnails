const fs = require('node:fs');
const path = 'data/asia/countries.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));
if (data.schema_version !== '1.0.0') throw new Error('Unexpected schema version');
if (data.entry_count !== data.records.length) throw new Error('entry_count mismatch');
if (data.records.length !== 50) throw new Error('Expected 50 UN M49 Asia country/area records');
const codes = new Set();
const names = new Set();
for (const r of data.records) {
  for (const k of ['name','iso_alpha3','un_m49_code','subregion','source','last_verified']) {
    if (!r[k]) throw new Error('Missing ' + k + ' for ' + r.name);
  }
  if (!/^[A-Z]{3}$/.test(r.iso_alpha3)) throw new Error('Invalid ISO alpha-3: ' + r.iso_alpha3);
  if (!/^\\d{3}$/.test(r.un_m49_code)) throw new Error('Invalid M49 code: ' + r.un_m49_code);
  if (codes.has(r.iso_alpha3)) throw new Error('Duplicate ISO code: ' + r.iso_alpha3);
  if (names.has(r.name)) throw new Error('Duplicate name: ' + r.name);
  codes.add(r.iso_alpha3); names.add(r.name);
}
console.log('Asia directory validation: OK (' + data.records.length + ' entries)');
