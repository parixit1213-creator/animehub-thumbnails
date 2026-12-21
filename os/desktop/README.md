# AnimeHub OS — PC/Desktop track

The first PC deliverable is a secure desktop shell around CreatorOS, not a new Windows/Linux kernel or bootable distribution.

## Planned stack
- Electron desktop wrapper with context isolation, sandboxing and no Node integration in renderer.
- CreatorOS web UI loaded from the local app bundle or an explicitly trusted HTTPS origin.
- Allowlisted external navigation only.
- Future: signed installers for Windows, macOS and Linux; auto-update signing; accessibility and offline mode.

## Build
Run `npm install`, then `npm start` from this folder. Package installers only after code signing, dependency review and platform testing. Do not put API keys or OAuth client secrets in the desktop bundle.