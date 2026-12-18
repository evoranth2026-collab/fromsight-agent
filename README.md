# FromSight Agent
[中文](README.zh-CN.md) · [Skill](skills/fromsight-images/SKILL.md) · [OpenAPI](https://fromsight.com/openapi.json) · [Web workspace](https://fromsight.com/cloud)

Resize product photos, convert JPEG, PNG and WebP files locally, or share temporary review links from scripts and AI agents. This independent MIT toolkit accompanies [FromSight Flow](https://fromsight.com/transfer), which transfers photos both ways between Windows and phones (Android or iPhone using a browser QR code) and helps group seller photos by item. The desktop and mobile applications are separate.

## Start locally
Use Node.js 22.12+ and npm. From the checkout run

```sh
npm ci
node flow.mjs local input.png output.webp 1600
```

No account or upload. The last value caps the longest edge at 64–3000 px, without enlargement. EXIF rotation is applied before metadata removal. Output must be a new path. Use still images only. Local input limit is 64 megapixels.

## Optional cloud
Activate with an invitation and generate an API key in the web workspace. Provide it as FROMSIGHT_TOKEN via your secret manager. Keys expire after 30 days. Rotating or disabling the key invalidates the last one. A key can see and revoke all active links for this account.

```sh
node flow.mjs optimize input.png result.jpg 1600
node flow.mjs host input.png
node flow.mjs list
node flow.mjs revoke IMAGE_ID
```

Optimize sends bytes to the service without creating a public URL. Host publishes a resized JPEG by default. Anyone with the link can read it for 24 hours or until revoked. Do not use for permanent eBay listings. Revocation cannot remove downloaded copies. Get explicit permission before uploading. Do not share credentials with an agent in chat.

Cloud beta limits are 20 invited accounts worldwide, 200 MB each, 8 MB and 32 MP per input. Hosting and optimization share 50 calls per user and 150 across all accounts per UTC day. Avoid automatic retries. See [Agent tools](https://fromsight.com/agents) and [privacy](https://fromsight.com/privacy).

