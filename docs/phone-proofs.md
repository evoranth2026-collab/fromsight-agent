# Send phone proofs without stretching product photos
[中文步骤](#中文步骤)

We build FromSight. For a quick phone review, cap **the longer side** at 500 pixels. Setting every photo to 500 pixels wide would leave a tall shot much taller than 500. Keep the originals for listing and zooming.

1. On a trusted local network, [open FromSight on both devices](https://fromsight.com/drop?lang=en&utm_source=github&utm_campaign=phone_proofs). Windows, Mac, iPhone and Android can send and receive in a browser without an app or account. Select the other device, compare the numbers and approve only a match. Send a landscape, portrait and small detail shot to your computer.
2. For copies, use the local commands below or your editor’s proportional fit inside 500 × 500 with enlargement disabled. If you already have previews, skip this step.
3. Send only the three `-proof.png` files back. Keep both tabs open. Extract any ZIP and check dimensions in file details. A small detail shot should stay small. If you need to inspect stitching, request just that original by name.

## 中文步骤

我们是 FromSight 开发者。把商品图发回手机选片时，用 **长边最多 500 像素** 做预览。只限宽度，竖图的高度仍可能超过 500 像素。刊登和放大看细节请保留原图。

1. 两端连同一可信局域网，[打开网页互传](https://fromsight.com/drop?lang=zh&utm_source=github&utm_campaign=phone_proofs)。Windows、Mac、iPhone、Android 均可用浏览器双向收发，免安装、免注册。选中对方设备，核对数字一致再确认。从手机发一张横图、一张竖图和一张小尺寸细节图到电脑。
2. 用下方命令生成副本，或在编辑器里设置等比缩放到 500 × 500 范围内，关闭放大。已有预览图可跳过。
3. 只勾选三张以 `-proof.png` 结尾的图片发回手机，保持两端网页在前台。收到 ZIP 先解压，在文件详情里核对尺寸。小图应保持原尺寸。想看清走线时，按文件名单独补传那张原图。

## Local example / 本地示例

Optional desktop step only. From the repository root with Node 22.12+ and dependencies installed via `npm ci`, use three PNG copies with the names below and fresh output paths.

仅本地制图需要 Node 22.12+。在仓库根目录用 `npm ci` 安装依赖，放入按下方命名的 PNG 副本。输出文件名须未被占用。

```sh
node flow.mjs local wide.png wide-proof.png 500
node flow.mjs local tall.png tall-proof.png 500
node flow.mjs local detail.png detail-proof.png 500
```

| PNG | Original 原图 (px) | Proof 预览 (px) |
| --- | ---: | ---: |
| wide | 1500 × 900 | 500 × 300 |
| tall | 900 × 1500 | 300 × 500 |
| detail | 320 × 240 | 320 × 240 |

Windows, Node 24.20.0, three synthetic PNGs. We read the output dimensions and verified all source bytes stayed unchanged. This test covered local resizing only.

实测使用 Windows、Node 24.20.0 和三张合成 PNG。已读取副本尺寸并逐字节确认原图未变。本次仅测试本地缩放，未做跨设备传输。
