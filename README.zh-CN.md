# FromSight 图片工具
配合[手机与电脑双向传图](https://fromsight.com/huchuan)，用于电商商品图压缩、缩放、转格式和临时分享。仅本仓库工具开源。

## Flow 1.4 · MCP + [Skill](skills/fromsight-flow/SKILL.md)

[下载 1.4.0 MCPB 安装包](https://github.com/evoranth2026-collab/fromsight-agent/releases/tag/v1.4.0) · [MCP 官方目录](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.evoranth2026-collab%2Ffromsight-flow/versions/1.4.0)

在本地为选中的静态商品图生成副本。将下方示例中的路径改成绝对路径，只开放专门的图片文件夹。

```sh
npm ci
node test.mjs
```

```json
{"mcpServers":{"fromsight":{"command":"node","args":["/absolute/fromsight-agent/server.mjs","/absolute/selected-photos"]}}}
```

`find_duplicates` · `prepare_files` · `compress_images` · `convert_images` · `prepare_transfer`

Node 22.12+。只传文件名。单批 100 张，单张 24 MP / 32 MiB，合计 256 MiB。副本放在新的 Flow- 文件夹中，发送需要本人复核、选择文件并配对。将 skills/fromsight-flow 复制到客户端的技能目录。

[Chrome / Edge 预览扩展](extension) · 在扩展管理页开启开发者模式并加载 extension 目录。右键分享或点击图标截取当前可见区域。受限图片回退为链接。分享内容暂存在浏览器会话，60 秒内领取，请检查敏感信息后再发。

## Windows、Mac、iPhone、安卓免安装互传

[Pixel 安卓手机免安装传照片到 Mac，为什么只收到 JPEG？](docs/pixel-raw-pair.md)

[手机看图表发虚？对比 PNG 和 JPEG 的网格细线](docs/chart-lines.md)

[手机上白色标志看起来一片空白？用深色背景检查透明区](docs/white-logo.md)

[手机收到照片，上传却不支持 WebP？回传一张 JPEG 副本](docs/webp-return.md)

[安卓动态照片传到 Mac 后不动了，要重传吗？](docs/motion-photo.md)

[商品照回传手机前，检查副本里的 GPS 坐标](docs/gps-review.md)

[竖拍商品照上传后横倒怎么办？用一张 JPEG 检查方向](docs/upright-copy.md)

[安卓已下载，相册却找不到照片？重传前先查这四种情况](docs/android-gallery.md)

[横竖商品图混排，怎样做手机选片预览](docs/phone-proofs.md)

[回传修图前识别改名副本 · 实测示例](docs/photo-copy.md)

[视频传电脑，链接传回手机 · 创作者实测邀请](docs/browser-transfer.md) · [20 个问题与操作步骤](https://fromsight.com/zh-guides?utm_source=github)

[今日双屏实测与兼容性反馈](https://github.com/evoranth2026-collab/fromsight-agent/issues/1)

[打开加密互传网页版](https://fromsight.com/drop?lang=zh&utm_source=github&utm_campaign=roundtrip) · [中文指南](https://fromsight.com/huchuan?utm_source=github&utm_campaign=roundtrip)

在同一个加密对话里，把手机复制的商品链接发到电脑，再点消息旁的「复制」。送达后显示双勾，断开即清空网页对话。

把手机上的一批商品照传到电脑，用下面的 CLI 压缩，再把成品传回手机。两端打开网页，点选设备或扫码，确认两边数字一致。接收多张图片时网页会请求下载 ZIP。支持目录授权的桌面浏览器还能直接存进 FromSight 文件夹。

传输中断时，用原浏览器重新配对并选择相同文件。续传依赖浏览器本地缓存和可用空间。仅在可信网络使用，附近列表按网络出口匹配，可能包含陌生人。

## 五张照片试一次双向互传

[下载 Flow 1.1.0 中文版](https://fromsight.com/cn?utm_source=github&utm_campaign=roundtrip) · [iPhone 与安卓互传教程](https://fromsight.com/huchuan?utm_source=github&utm_campaign=roundtrip) · [本机图床 Skill](skills/fromsight-local-vault/SKILL.md)

先选三张包的照片，点「下一件商品」，再选两张鞋的照片。发到 Windows，复核分组，按两个 SKU 归档。用下方命令导出 WebP 副本，通过网页版把成品传回手机。iPhone 用 Safari 收发，免装应用。

局域网互传免费测试，免注册。Windows、安卓原生传图请同时更新至 1.1.0，使用 TLS 加密。可选旧版 HTTP 未加密。电脑图库需选择非 C 盘，每七天联网验证。Windows 程序未签名，安卓为测试签名。

安装 Node.js 22.12 或更高版本。在项目目录运行 npm ci，再执行 `node flow.mjs local 输入.png 输出.webp 1600`。本地处理无需账号，不上传图片，不覆盖已有文件。

Agent 可读 [Skill](skills/fromsight-images/SKILL.md) 和 [OpenAPI](https://fromsight.com/openapi.json)。云端调用需先在[邀请测试页](https://fromsight.com/cloud?lang=cn)激活账号并生成密钥，通过安全环境变量 FROMSIGHT_TOKEN 提供，勿发到聊天。密钥有效期 30 天，可查看和撤销本账号链接。

经授权后，optimize 仅上传处理，host 会生成任何持有链接者可访问的 24 小时公开图片，请勿用于长期商品刊登。list 列出链接，revoke 按 ID 撤销。详见[命令示例](README.md)。每人 200 MB，单图最多 8 MB、3200 万像素，每人每天最多 50 次，全站共享 150 次，按 UTC 重置。
## Agent 调用本机图床

在 Windows 打开 Flow 的本机图床，用环境变量 FLOW_LOCAL_TOKEN 设置独立账户密钥。运行 `node vault.mjs list` 检查权限，经授权后用 `node vault.mjs host input.png` 生成仅本机可用的链接。遇到限流或预算上限应停止。不要把本机密钥发送到云端。云端公开链接另有每条 1,000 次读取或 1 GB 上限。

