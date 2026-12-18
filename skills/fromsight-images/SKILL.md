---
name: fromsight-images
description: Optimize, resize and convert product photos locally or use the FromSight invite API to create, list and revoke 24-hour public image links. Use for JPEG, PNG or WebP seller images and AI agent image workflows.
---

Use Node 22+ from the root of a trusted checkout of https://github.com/evoranth2026-collab/fromsight-agent with dependencies installed via npm ci. If only this skill is available, use the published OpenAPI contract at https://fromsight.com/openapi.json for authorized cloud tasks.

- Prefer local processing. Run `node flow.mjs local input.png output.webp 1600` for a new file with metadata stripped. Never overwrite the source.
- For cloud tasks require an invitation and FROMSIGHT_TOKEN set by the user via secret storage. Never request the secret in chat, include it in a URL or reveal it in logs. Send only to https://fromsight.com/api/v1/ without redirects.
- Confirm the user wants to send the specific file off-device before using `node flow.mjs optimize input.png output.jpg 1600`. This returns an image without publishing a link.
- Only with explicit permission to publish, run `node flow.mjs host input.jpg`. Anyone with the URL can read the image for 24 hours. Report the expiry in local time. Avoid sensitive images and permanent listings.
- Run `node flow.mjs list` for the owner's active links. Only revoke a specific authorized ID via `node flow.mjs revoke ID`.
- Stop on 401, 409 or 429. Explain expired credentials, full storage or rate limits. Never blindly retry publication.

