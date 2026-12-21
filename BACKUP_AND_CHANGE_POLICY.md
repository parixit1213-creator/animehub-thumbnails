# AnimeHub — Backup-First Change Policy

This repository is the source of truth for channel creative assets and dashboard files.

## Non-negotiable rule
NEVER replace, delete, publish, upload, or otherwise mutate a live YouTube asset until a recoverable pre-change backup has been created and verified.

## Thumbnail change protocol
1. Identify the exact video by video ID, title, and current channel URL. Never rely on a title/part number alone.
2. Retrieve the current YouTube thumbnail image before any change. Save the original bytes under:
   `backups/thumbnails/<video-id>/<UTC-timestamp>-before.jpg`
   Keep the original extension and do not recompress originals.
3. Verify the backup exists in GitHub, fetch it back, and compare its SHA-256 hash with the downloaded source. Record the hash, source URL, timestamp, video ID, and title in `backups/manifest.json`.
4. Create the proposed thumbnail under `assets/thumbnails/` using a new versioned filename. Never overwrite the only copy of an existing asset.
5. Validate file type (JPEG/PNG), dimensions (target 1280x720 or greater), file size (under 2 MB for the YouTube thumbnail endpoint), and that the image opens correctly.
6. Verify the proposed public raw GitHub URL returns the exact expected file. Record its SHA-256.
7. Show the user the exact video-to-file mapping and preview. Get explicit approval for the exact batch.
8. Upload one video at a time. After each upload, verify the returned result and re-read the live thumbnail where supported. Stop immediately on any mismatch or error.
9. Keep the pre-change backup permanently. Never delete old versions as part of cleanup.
10. Provide a completion report listing each video ID, backup path, new asset path, and verification status.

## Rollback protocol
- Restore only from a verified backup that matches the video's pre-change manifest entry.
- Verify the backup file and hash before calling YouTube.
- After rollback, verify the live thumbnail again.
- If no verified original exists, STOP. Do not substitute a guessed frame, generated image, or current thumbnail. Explain the gap and ask for the original asset.

## Other channel changes
For titles, descriptions, tags, playlists, visibility, scheduling, and other metadata:
- Snapshot the exact current values before editing.
- Store a timestamped JSON snapshot under `backups/channel-state/`.
- Record target video/channel IDs and the reason for change.
- Preview the before/after diff and get approval for consequential public changes.
- Apply changes sequentially and verify each result.
- Rollback from the saved snapshot if needed.

## Redundant backup rule
Maintain:
- GitHub version history (commits),
- timestamped immutable backup copies in the repository,
- a manifest with SHA-256 checksums and restore mapping.
For critical assets, recommend a second independent copy outside this repository. GitHub alone is not an independent backup.

## Stop conditions
Stop without making changes if:
- the current state cannot be retrieved,
- the original cannot be backed up and verified,
- a video ID or mapping is ambiguous,
- the file fails validation,
- the public asset URL is not verified,
- approval is missing,
- a tool returns an unexpected result.

## Incident note
A past thumbnail batch replaced seven Black Clover video thumbnails before the original custom thumbnails had been backed up. The original files are not currently available in this repository. Do not claim those originals can be restored unless verified source files are recovered.
