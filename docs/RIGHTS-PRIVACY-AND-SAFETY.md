# Rights, Privacy & Account Safety

## Copyright and reused content
Anime episodes, movies, music, sound recordings, artwork, and character footage may be protected by copyright. Attribution, disclaimers, short duration, cropping, mirroring, speed changes, filters, subtitles, or edits do not automatically grant permission or make a use lawful. Fair use, fair dealing, and other exceptions depend on jurisdiction and facts; no automated checklist can guarantee legality.

Safer workflow:
1. Prefer original animation, commentary, criticism, analysis, or other clearly original creative contribution.
2. Use licensed, public-domain, or permission-cleared assets where possible.
3. Keep records of licenses and permissions.
4. Check YouTube copyright and monetization policies before publishing.
5. If rights are unclear, do not publish the material.

## Account and secret handling
- Use OAuth 2.0 for user-authorized YouTube access.
- Keep access and refresh tokens on a secure backend, never in browser JavaScript or the public repository.
- Store secrets in the hosting provider's encrypted environment/secrets.
- Never commit .env files, tokens, cookies, passwords, private keys, or personal account data.
- Use least-privilege scopes; request only what a feature needs.
- Rotate or revoke credentials if exposed.
- Redact secrets and personal data from logs and bug reports.

## Human approval gates
Require explicit human approval before publishing or scheduling, changing public/private/unlisted visibility, deleting or replacing public content, replying to or moderating public comments, changing channel-wide settings, or any irreversible/public action.

## Safe defaults
- Publish automatically: false
- Schedule automatically: false
- Delete/unlist automatically: false
- Public comment actions automatically: false
- Human review: required