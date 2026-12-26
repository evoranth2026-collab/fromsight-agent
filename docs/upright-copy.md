# Upright on the phone, sideways on the listing?

[中文步骤](#竖拍商品照上传后横倒怎么办)

We build FromSight. Some viewers follow a JPEG’s EXIF orientation tag while others show the stored pixels. Check one photo before changing a whole batch.

1. Open [FromSight on both devices](https://fromsight.com/drop?lang=en&utm_source=github&utm_campaign=upright_copy) on the same trusted LAN. Windows, Mac, iPhone and Android can send either way in a browser without an account or installation. Check the pairing digits and send one original JPEG from phone to computer. Keep both pages open. Network isolation can block pairing.
2. Open the downloaded file on the computer. If it looks upright but the listing preview turns it sideways, try the optional local conversion below. If the file already looks wrong everywhere, manually rotate a copy first. The tool cannot infer which way is up from missing or incorrect tags.
3. Check a recognizable detail such as the bag handle in the new PNG. Preview that file in the listing and send it back to the phone to compare. Keep the original. PNG can be larger and the command caps the long edge at 1600 pixels.

## 竖拍商品照上传后横倒怎么办

我们是 FromSight 开发团队。有些看图软件会按 JPEG 的 EXIF 方向标记显示照片，有些网页会直接显示存储的像素。先拿一张图排查。

1. 在同一可信局域网里，两端打开[网页互传](https://fromsight.com/drop?lang=zh&utm_source=github&utm_campaign=upright_copy)。Windows、Mac、iPhone、Android 都能双向传，无需安装或注册。核对配对数字，从手机发一张 JPEG 原图到电脑。保持网页在前台，网络隔离可能导致连接失败。
2. 如果电脑打开是正的，商品页预览却横倒，可用下面的本地命令生成副本。如果各处都显示错误，先手动旋转副本。工具无法猜出缺失或错误的方向标记。
3. 看新 PNG 的包柄朝向，放到商品页预览，再回传手机对照。保留原图。PNG 可能更大，下面的命令会把长边限制在 1600 像素以内。

## Optional desktop step · 可选电脑端步骤

With Node.js and repository dependencies installed, put a test JPEG named `bag.jpg` in the repository root and choose an unused output name. Keep personal files out of version control.

在装有 Node.js 和项目依赖的电脑上，把测试图放到仓库根目录，命名为 `bag.jpg`。输出文件名须未被占用。不要提交个人照片。

```sh
node flow.mjs local bag.jpg bag-upright.png 1600
```

### Local test · 本地实测

Windows / Node.js 24.20.0. Three synthetic 1200 × 800 JPEGs had a red stripe along the left edge of the stored pixels. The stripe shows which way the pixels turned.

三张合成 JPEG 的像素尺寸均为 1200 × 800，左边缘有红条，用来确认旋转方向。

| EXIF orientation 方向 | PNG pixels 尺寸 | Red stripe 红条位置 |
| --- | --- | --- |
| 6 | 800 × 1200 | Top 上 |
| 8 | 800 × 1200 | Bottom 下 |
| 1 | 1200 × 800 | Left 左 |

All three PNGs had no orientation tag. Source bytes were unchanged. This test covered local conversion only. Device transfer and listing previews remain manual checks.

三个 PNG 均无方向标记，原文件字节未变。本次仅实测本地转换，跨端传输和商品页预览需另行验证。
