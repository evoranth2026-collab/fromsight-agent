# Sending a chart to a phone? Check the fine lines
[中文步骤](#手机看图表先检查细线)

We build FromSight. If a chart looks fuzzy on a phone, open the downloaded file at 100% and compare a thin line with the same spot on the computer. If the saved image is sharp and only the thumbnail looks soft, skip the resend.

1. If the computer copy already has speckles around lines, return to the chart and export a fresh PNG at the intended pixel dimensions. Saving a damaged JPEG as PNG cannot restore lost detail. Remove private rows before capture.
2. On the same trusted local network, [open FromSight on both devices](https://fromsight.com/drop?lang=en&utm_source=github&utm_campaign=chart_lines). Windows, Mac, iPhone and Android can send and receive in a browser without installation or an account. Select the other device and confirm matching numbers. Keep both tabs in front.
3. Send just the PNG as a file. On the phone, check the saved dimensions and zoom in on a grid intersection. Send a marked copy back as `chart-notes.png` to keep the clean version.

### Windows export check

We simulated a chart with a white 320 × 160 RGB image. Draw one-pixel black lines wherever x or y is 10, 30, 50, … counting from zero. Run these optional [local CLI](../README.md) commands with unused output names.

```sh
node flow.mjs local grid.png out.png 1600
node flow.mjs local grid.png out.jpg 1600
```

| Export / 导出 | Bytes / 字节 | Pixels with changed red value / 红通道变化像素数 | Largest absolute change / 最大绝对差 |
| --- | ---: | ---: | ---: |
| PNG | 706 | 0 | 0 |
| JPEG | 9,571 | 9,312 | 21 |

Both stayed at 320 × 160. We compared decoded red values (0–255) against the source at all 51,200 positions. Even small differences count. This measures local encoding only. We did not test a phone transfer or measure perceived blur. Photos may give different size results.

## 手机看图表先检查细线

我们是 FromSight 开发者。手机上的图表看起来发虚，先打开下载的文件，按原始比例查看，和电脑对照同一条细线。如果只有缩略图模糊，可以省去重传。

1. 电脑上的线条旁已有杂点，就回到制图软件，按需要的像素尺寸重新导出 PNG。把已有损失的 JPEG 另存为 PNG 无法找回细节。截图前先移除敏感行。
2. Windows、Mac、iPhone、Android 连同一可信局域网，[两端打开网页互传](https://fromsight.com/drop?lang=zh&utm_source=github&utm_campaign=chart_lines)，免安装、免注册，均可双向收发。选中对方设备，核对数字一致再确认，两个页面都留在前台。
3. 先按文件发一张 PNG。手机保存后核对像素尺寸，放大检查网格交点。需要反馈时，在副本上圈出问题，另存为 `chart-notes.png` 回传，保留干净原图。

### Windows 本地对照

用 320 × 160 白底 RGB 图模拟图表。坐标从零算起，横坐标或纵坐标为 10、30、50 等每隔 20 像素的位置画一像素宽的黑线。按[中文说明](../README.zh-CN.md)配置后可用上方命令复现，请用新文件名。网页互传本身无需命令。

两份导出尺寸相同，原件逐字节不变。解码后逐一比较 51,200 个位置的红通道值（0–255），差 1 也计入。上表中 PNG 无变化，JPEG 有 9,312 处变化。这只测了本地导出，未做手机互传或肉眼清晰度测试，照片的文件大小排序也可能不同。

[Question on screenshot size and quality · 截图大小与质量问题](https://superuser.com/questions/1678163/cannot-explain-size-of-screenshot-png-file)
