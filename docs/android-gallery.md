# Sent a photo from Windows to Android, but it’s missing from Gallery?

[中文步骤](#安卓相册里找不到电脑传来的照片怎么办)

We build FromSight. This troubleshooting guide uses a Windows PC and Android phone. The browser transfer also works with Mac and iPhone. The file checks below are for Android. This is a walkthrough, not a device test.

## Try one edited photo

1. Keep the original on your PC. Export one JPEG with a distinct name such as `B17-front-v2.jpg`. Note its size in bytes under Properties → Size. Pick a detail you changed, such as a tighter crop.
2. On the same trusted Wi-Fi, open [FromSight Drop](https://fromsight.com/drop?lang=en&utm_source=github&utm_campaign=android_gallery) on both devices. No installation or account required. Select the phone or scan the pairing QR code and compare the digits. Keep both tabs open. If pairing fails, check whether guest Wi-Fi isolates devices.
3. Send that file and finish saving it on Android. The service exchanges connection details. Files travel directly over encrypted WebRTC. Check your phone's backup settings separately if the picture must stay local.

## Decide whether to resend

| What you see | What to do |
| --- | --- |
| No file in the phone's Downloads folder | Check the browser’s Downloads list for a pending save, a different location or a failed download. Check free space. Retry just this JPEG if the download failed. |
| A file exists but won't open | Compare its size in bytes where available. Open the PC export too. If that fails, export again. If only the phone copy is shorter, save a fresh copy with a new name. |
| The file opens and shows the right edit | Stop resending. In Google Photos, open Collections → On this device → Download or Downloads. Other galleries may list it under Albums. |
| The folder is missing in the gallery | If your file manager offers Copy to, copy just this JPEG into Internal storage → Pictures. Reopen the gallery and check Pictures. Keep the download while checking. This can create a duplicate and won't force every gallery to list it. |

For a listing, try the file picker’s Downloads view if available. Open the selected image and check the crop before attaching more photos. Matching byte counts alone can't confirm identical content.

## 安卓相册里找不到电脑传来的照片怎么办

我们是 FromSight 开发团队。以下用 Windows 回传修图成品到安卓为例。Mac 和 iPhone 也能参与网页互传，下面的下载目录与相册步骤仅适用于安卓。本文是排查指南，未经真机实测。

1. **先发一张有明显改动的图。** 电脑保留原片，把裁好边的成品另存为 `B17-front-v2.jpg`，右键查看属性，记下“大小”里的字节数。
2. **两端连同一可信 Wi-Fi。** 打开[免安装互传页](https://fromsight.com/drop?lang=zh&utm_source=github&utm_campaign=android_gallery)，无需账号。选附近设备或扫码，核对配对数字，保持两端页面在前台。连不上时先检查访客网络是否隔离设备。
3. **发送这张 JPEG，在手机上完成保存。** 服务器交换连接信息，文件通过 WebRTC 加密直传。若照片必须只留在本地，请先检查手机相册是否自动备份目标目录。

| 手机上看到的情况 | 下一步 |
| --- | --- |
| 下载目录没有文件 | 打开浏览器下载记录，检查是否等待确认、保存到了其他目录或下载失败。检查剩余空间，确认下载失败后只重试这一张。 |
| 有文件但打不开 | 若能查看字节数，先对比两端大小。电脑成品也打不开就重新导出。只有手机副本变小时，换个文件名重新保存一份。 |
| 能打开，裁边也对 | 先别重传。在 Google 相册的“合集”里进入“此设备上的内容”，查看 Download 或 Downloads。其他品牌可在“相册”分类中查找，名称可能不同。 |
| 相册里没有下载目录 | 若文件管理器支持“复制到”，只复制这一张到内部存储的 Pictures，再打开相册检查该目录。核对期间保留下载件。复制会多出一份，部分相册仍可能不显示。 |

如果只是为了刊登商品，选图器支持浏览文件时可直接从下载目录选取。打开预览确认裁边，再继续处理其余图片。字节数相同也不能单独证明内容一致。

### References / 参考资料

- [Google Photos · Find pictures in device folders / 查看设备文件夹](https://support.google.com/photos/answer/9343965?co=GENIE.Platform%3DAndroid&hl=en)
- [Files by Google · Copy to an existing folder / 复制到已有目录](https://support.google.com/files/answer/9808834)
