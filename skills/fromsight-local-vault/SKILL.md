---
name: fromsight-local-vault
description: Use a local Windows FromSight Vault instance to resize product photos, create temporary local image links, list images, and revoke links. Supports explicit uploads to a connected private S3 bucket.
---

Run npm ci at the repository root with Node.js 22.12+ and run commands there. The Vault API requires a running FromSight Flow 1.0.3 Windows instance. Prefer local processing without a service.

- Run `node vault.mjs local input.jpg copy.webp 1600` for a new local file.
- For API operations open Photo studio > Image hosting > Vault and set FLOW_LOCAL_TOKEN through secret storage. Never paste keys into chat or logs.
- Run `node vault.mjs optimize input.png copy.jpg 1600` for a local API transformation.
- Run `node vault.mjs host input.jpg` for a 24-hour local link. The configured disk may be a mapped network drive. Anyone on this PC with the link can read it while the service runs. Never use localhost links in online listings.
- Only with explicit permission to upload this file to the configured private bucket run `node vault.mjs host input.jpg s3`. S3 costs may apply. Links are still local.
- Run `node vault.mjs list` to inspect links owned by the current account. Expiry is a Unix timestamp in milliseconds. Run `node vault.mjs revoke ID` only for an authorized deletion. Revocation invalidates that link. Shared content is removed after the final reference expires or is revoked.
- Send the token only as an Authorization Bearer header to http://127.0.0.1:47836/api/v1/ without redirects. Raw image POST images or optimize, GET images, DELETE images/{id}. Use width 64–4096, quality 30–95, format jpg, png or webp. Limit parallel writes to four. Stop on HTTP 401, 409 or 429. Never retry a publication blindly.

中文说明：在图片工坊打开本机图床，安全设置 FLOW_LOCAL_TOKEN。默认托管到自选磁盘，只有明确授权才能追加 s3 上传到私有桶。链接仅限本机，24 小时后失效。独立用户密钥仅能列出和撤销该用户的链接。共享文件在最后一个链接失效并完成清理后删除。


