# Did the white logo disappear on the way to your phone?

FromSight team · 2026-12-30 · [中文](#中文)

**Before sending it again, place the saved PNG over a dark rectangle** in a slide or design editor. If the white mark appears, the preview background hid it. Keep that PNG for reuse. Send a separate dark-background preview for approval.

1. On the same trusted local network, open [FromSight in both browsers](https://fromsight.com/drop?lang=en&utm_source=github&utm_campaign=white_logo). Windows, Mac, iPhone and Android can send either way without installing an app or signing in.
2. Pair by QR code or nearby device, compare the numbers and keep both tabs visible. Send one file named `mark.png` from the computer. On the phone, save it and select that file for the dark-background check.
3. If a solid white box covers the dark rectangle, check the source on the computer too. Exporting against white can hide a white mark permanently. Go back to the transparent source. For feedback, send a screenshot of the dark preview back as `review.png` and keep it separate from the artwork.

## Local check

On Windows we made a 300 × 100 PNG with three equal vertical bands and sampled the center of each after export. The black band gives a visible reference.

| Input band | PNG copy | JPEG copy |
| --- | --- | --- |
| Transparent | Alpha 0 | White (255, 255, 255) |
| White | White, alpha 255 | White (255, 255, 255) |
| Black | Black, alpha 255 | Black (0, 0, 0) |

Both copies stayed 300 × 100. The original bytes were unchanged. This CLI fills transparency with white for JPEG. Other exporters may use a different background. We tested local exports only. Phone transfer and preview behavior remain untested.

Optional reproduction in a [configured checkout](../README.md) with your own test file and unused output names. Browser transfer needs none of these commands.

~~~sh
node flow.mjs local mark.png proof.png 1600
node flow.mjs local mark.png proof.jpg 1600
~~~

## 中文

### 白色标志传到手机后，怎么像一张空白图？

FromSight 开发团队 · 2026-12-30

**先把保存的 PNG 放到深色矩形上。** 在幻灯片或设计工具里试一次。若白色标志出现，说明白底预览遮住了图案。保留透明 PNG 供排版使用，另发一张深底效果图给同事确认。

1. Windows、Mac、iPhone、Android 在同一可信局域网内，用两端浏览器打开[四端互传](https://fromsight.com/drop?lang=zh&utm_source=github&utm_campaign=white_logo)，不用安装或登录，双向都能发。
2. 扫码或点附近设备，核对数字，两边都保持页面在前台。电脑先发一张 `mark.png`。手机保存后，选中刚收到的文件做深底检查。
3. 如果深底被一整块白色盖住，在电脑上也检查原图。导出时一旦把白色图案和白底合并，换背景也分不开了。找回透明原稿，再把深底预览截图另存为 `review.png` 回传，避免和原稿混用。

### 本地对照

在 Windows 上制作一张 300 × 100 的 PNG，等分为三个竖条。按上面的两条命令分别导出，取各条中心像素。黑条用来确认图中仍有可见内容。

| 原图区域 | PNG 副本 | JPEG 副本 |
| --- | --- | --- |
| 透明 | 透明度通道值 0 | 白色 (255, 255, 255) |
| 白色 | 白色，不透明 | 白色 (255, 255, 255) |
| 黑色 | 黑色，不透明 | 黑色 (0, 0, 0) |

两份副本尺寸均为 300 × 100，原文件逐字节不变。本工具导出 JPEG 时会填白底，其他工具的底色可能不同。仅实测本地导出，未做手机互传或真机预览测试。复现需先按[中文说明](../README.zh-CN.md)配置工具，使用新的输出文件名。网页互传无需运行命令。

[User question about white artwork in a white preview · 白底预览问题来源](https://graphicdesign.stackexchange.com/questions/74032/looking-for-a-way-to-create-a-white-logo-on-translucent-background-that-will-be)
