# AnimeHub integration roadmap

## Available now
- Static GitHub Pages Creator Studio.
- Browser-local SEO draft generator and content planner.
- Repository thumbnail library.
- Reusable community-post templates and channel playbook.
- GitHub Actions quality validation.
- Weekly Monday 8:00 AM IST analytics review automation in ChatGPT (separate from GitHub).

## Next integration stages
1. Confirm GitHub Pages deployment and custom domain choice (optional).
2. Create a Google Cloud project and enable YouTube Data API v3 and YouTube Analytics API.
3. Configure OAuth consent and OAuth client; keep secrets out of the public repository.
4. Deploy a secure backend for OAuth callback and token storage.
5. Add read-only analytics endpoints first.
6. Add a thumbnail upload endpoint that stores assets in the existing GitHub repository and returns the committed raw URL.
7. Verify the asset URL before calling the YouTube thumbnail update endpoint.
8. Add video metadata updates only after testing; keep publish/schedule/delete/unlist and public comment actions behind explicit confirmation.

## Not included in static GitHub Pages
A static website cannot safely store OAuth refresh tokens or perform privileged YouTube account operations. The backend and account authorization must be completed separately.
