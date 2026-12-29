# A photo arrived, but the upload form rejects WebP

From the FromSight team · 2026-12-29 · [中文](#中文)

If the downloaded photo opens on your phone and the form asks for JPEG, keep the WebP original. Sending it again gives you the same format.

1. On Windows or Mac, open one opaque still photo in an editor. Choose **Save as** or **Export**, select **JPEG** and give the copy a new name. Changing the filename alone leaves the image data untouched. If transparency matters, use PNG when the form accepts it.
2. Open [FromSight in both browsers](https://fromsight.com/drop?lang=en&utm_source=github&utm_campaign=webp_return) on the same trusted local network. Windows, Mac, iPhone and Android can send and receive without installing an app or signing in. Match the pairing digits and keep both pages in front.
3. Send just the JPEG. On the phone, open the new download and check the fine detail. In the upload picker, select that file by name. If it still fails, check the form’s size limit. Our JPEG was bigger than the WebP.

**Windows test.** We used a synthetic solid-color 1200 × 900 WebP. Sharp decoded the renamed copy `renamed.jpg` as WebP. Our optional local [MCP tool](../README.md) produced `review-001.jpeg`, decoded as JPEG at the same dimensions. The original stayed byte-for-byte identical. This checks conversion only. We did not test a phone transfer or a third-party upload.

## 中文

### 手机收到图片，上传时却提示不支持 WebP，怎么办？

FromSight 开发团队 · 2026-12-29

如果手机能打开下载的照片，而上传表单要求 JPEG，先保留 WebP 原图。重传同一张图仍然是 WebP。

1. 在 Windows 或 Mac 的图片编辑器里打开一张不透明的静态照片，选「另存为」或「导出」，在格式栏选 **JPEG**，用新名字保存副本。只改后缀不会转换格式。需要透明背景时，先看表单是否接受 PNG。
2. 两台设备连到同一可信局域网，用浏览器[打开互传](https://fromsight.com/drop?lang=zh&utm_source=github&utm_campaign=webp_return)。Windows、Mac、iPhone、Android 均可免安装、免登录双向传文件。核对配对数字，让两端页面保持在前台。
3. 先只发这张 JPEG。在手机上打开新下载的文件，放大看细节，上传时按新文件名选取。如果仍然失败，再核对大小限制。这次实测的 JPEG 比原图大。

**Windows 实测**用一张 1200 × 900 的纯色模拟图。改名副本 `renamed.jpg` 经 sharp 解码仍是 WebP。可选的[本地 MCP 工具](../README.zh-CN.md)生成了同尺寸的 JPEG，原图逐字节不变。仅验证格式转换，未测试真机互传或第三方上传。

### Reproduce locally / 本地复现

Optional `convert_images` arguments for the test fixture / 可选的本地测试参数

```json
{"files":["bag.webp"],"format":"jpeg","quality":90,"prefix":"review"}
```

| File / 文件 | Decoded format / 解码格式 | Bytes / 字节 |
| --- | --- | ---: |
| bag.webp | WebP | 2032 |
| renamed.jpg | WebP | 2032 |
| review-001.jpeg | JPEG | 6697 |
