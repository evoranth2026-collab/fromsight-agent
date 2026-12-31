# FromSight Agent
[中文](README.zh-CN.md) · [Skill](skills/fromsight-images/SKILL.md) · [OpenAPI](https://fromsight.com/openapi.json) · [Web workspace](https://fromsight.com/cloud)

## Flow 1.4 · MCP + [Skill](skills/fromsight-flow/SKILL.md)

[Download the 1.4.0 MCPB](https://github.com/evoranth2026-collab/fromsight-agent/releases/tag/v1.4.0) · [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.evoranth2026-collab%2Ffromsight-flow/versions/1.4.0)

Prepare still image copies locally. Replace both paths with absolute paths. Grant access only to a dedicated folder.

```sh
npm ci
node test.mjs
```

```json
{"mcpServers":{"fromsight":{"command":"node","args":["/absolute/fromsight-agent/server.mjs","/absolute/selected-photos"]}}}
```

`find_duplicates` · `prepare_files` · `compress_images` · `convert_images` · `prepare_transfer`

Node 22.12+. Pass leaf filenames only. Limit 100 files, 24 MP / 32 MiB each, 256 MiB total. Each batch gets a fresh Flow- folder. Review, select and pair manually to send. Copy skills/fromsight-flow to your client’s skill directory.

[Chrome / Edge preview](extension) · Use Load unpacked in extension developer mode and select extension. Right-click to share or click the icon for a visible screenshot. Restricted images fall back to a link. Staged content uses session storage with a 60-second claim window. Review sensitive data before sending.

Resize product photos, convert JPEG, PNG and WebP files locally, or share temporary review links from scripts and AI agents. This independent MIT toolkit accompanies [FromSight Flow](https://fromsight.com/transfer), which transfers photos both ways between Windows and phones (Android or iPhone using a browser QR code) and helps group seller photos by item. The desktop and mobile applications are separate.

## Send files between Windows, Mac, iPhone and Android without an app

[Pixel to Mac without an app: why did only the JPEG arrive?](docs/pixel-raw-pair.md)

[Chart looks fuzzy on a phone? Compare PNG and JPEG grid lines](docs/chart-lines.md)

[White logo looks blank on your phone? Check it against a dark background](docs/white-logo.md)

[Phone received the photo but the form rejects WebP? Send a JPEG copy](docs/webp-return.md)

[Android Motion Photo looks still on Mac. Should I send it again?](docs/motion-photo.md)

[Check a product JPEG for GPS before sending it back to a phone](docs/gps-review.md)

[Upright on the phone, sideways on the listing? Test one JPEG](docs/upright-copy.md)

[Downloaded on Android but missing from Gallery? Check before resending](docs/android-gallery.md)

[Phone proofs for mixed portrait and landscape shots](docs/phone-proofs.md)

[Check renamed photos before resending · tested example](docs/photo-copy.md)

[Video out, link back · Creator demo invitation](docs/browser-transfer.md) · [20 practical answers](https://fromsight.com/guides?utm_source=github)

[Today’s two-device test & compatibility reports](https://github.com/evoranth2026-collab/fromsight-agent/issues/1)

[Try encrypted browser transfer](https://fromsight.com/drop?lang=en&utm_source=github&utm_campaign=roundtrip) · [Transfer guide](https://fromsight.com/transfer?utm_source=github&utm_campaign=roundtrip)

Paste a product link in the encrypted chat and copy it on your other device. Two ticks indicate delivery. The chat clears when the session disconnects.

Try this with a batch of product shots. Open the page on both devices, choose the other device or scan its QR code, then compare the numbers. Send the originals to your laptop, resize them with the CLI below and send the results back in the same session. Multiple files download as a ZIP. Supported desktop browsers can save straight into a folder.

Interrupted? Reconnect in the same browsers and reselect the original files. Resume depends on available browser storage. Nearby suggestions use your network exit IP and may include strangers. Only approve devices you recognize.

## Phone → PC → phone

[Get Flow 1.1.0 for Windows and Android](https://fromsight.com/start?utm_source=github&utm_campaign=roundtrip) · [iPhone QR guide](https://fromsight.com/transfer?utm_source=github&utm_campaign=roundtrip) · [Local Vault skill](skills/fromsight-local-vault/SKILL.md)

Try five sample shots. Pick three photos of a bag, tap **Next Item**, then pick two photos of shoes. Check the boundaries on Windows and archive as BAG-101 and SHOE-102. Make a WebP copy with the command below. Use the browser transfer link above to get it back onto your phone. iPhone uses Safari in both directions without an app.

Flow 1.1.0 uses TLS for native Android–Windows transfers. Optional legacy HTTP remains unencrypted. Use a trusted private network and non-sensitive images. The free Windows beta needs a library outside C: and an online access check every seven days. No account or card for local transfer. Windows is unsigned and Android is test-signed.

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

Public links also have rate limits and stop at 1,000 reads or 1 GB per link. Cloud beta limits are 20 invited accounts worldwide, 200 MB each, 8 MB and 32 MP per input. Hosting and optimization share 50 calls per user and 150 across all accounts per UTC day. Avoid automatic retries. See [Agent tools](https://fromsight.com/agents) and [privacy](https://fromsight.com/privacy).

## Use an agent with a local vault

Open Vault in Flow on Windows. Give the agent a dedicated account key via the FLOW_LOCAL_TOKEN environment variable. Use `node vault.mjs list` to check access. With permission, run `node vault.mjs host input.png` to create a temporary link for this computer. It cannot serve a public product listing. Revoke with `node vault.mjs revoke IMAGE_ID`. Never send the local token to a cloud service. Stop on quota or rate errors.

