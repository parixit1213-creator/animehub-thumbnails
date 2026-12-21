# AnimeHub OS — Desktop

Electron application shell for Windows/Linux/macOS. This is an application environment, not a replacement PC operating system or kernel.

## Requirements
- Node.js 20+
- npm

## Run
npm install
npm start

## Security
Renderer Node integration is disabled; context isolation and sandboxing are enabled. Navigation is restricted and the window loads a local page. Do not add credentials or OAuth tokens to renderer code. Add signed packaging and auto-update only after release signing and update hosting are configured.
