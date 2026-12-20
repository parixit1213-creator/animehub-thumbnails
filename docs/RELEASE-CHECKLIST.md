# Creator OS Release Checklist

## Before merging changes
- [ ] HTML structure and module IDs are valid.
- [ ] JavaScript syntax check passes.
- [ ] Local asset paths resolve.
- [ ] PWA manifest and service worker paths are correct.
- [ ] No secrets or private data are committed.
- [ ] Mobile layout is usable at narrow widths.
- [ ] Forms have labels and keyboard focus is visible.
- [ ] Local data export/import works and invalid JSON is handled safely.

## After GitHub Pages deployment
- [ ] Actions validation run is successful.
- [ ] Pages deployment is successful.
- [ ] Open the live site on mobile and desktop.
- [ ] Test each tool with sample data.
- [ ] Confirm offline fallback after one successful load.
- [ ] Check browser console for errors.

## Before enabling any external integration
- [ ] Choose and document the backend host.
- [ ] Enable only required Google APIs.
- [ ] Configure OAuth consent and least-privilege scopes.
- [ ] Store tokens only server-side.
- [ ] Add CSRF/state validation and secure session handling.
- [ ] Add rate limits, audit logs and token revocation.
- [ ] Keep publishing and destructive actions behind explicit confirmation.
