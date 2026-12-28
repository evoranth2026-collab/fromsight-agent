# Does the product photo you send back still contain GPS coordinates?

We build FromSight. Before sending a retouched JPEG to a seller’s phone, check the **actual file** you plan to share. A new name alone leaves the photo data intact.

1. On your computer, keep the original private. Make a separate review copy. If you already have a suitable export, skip the optional local tool below.
2. Check the copy in Windows **Properties → Details → GPS** or Mac **Preview → Tools → Show Inspector → GPS** if available. For a second check, use the command below. Inspect the picture itself for addresses, labels and reflections.
3. On the same trusted local network, [open FromSight on both devices](https://fromsight.com/drop?lang=en&utm_source=github&utm_campaign=gps_review). Windows, Mac, iPhone and Android can send either way in a browser without an account or installation. Match the pairing digits, send only the checked copy and keep both pages open. Network isolation can prevent pairing.
4. On the phone, open the download and confirm the filename and a retouched detail. If you edit it again, check the final export before posting.

## 回传商品照前，怎样检查副本里还有没有 GPS 坐标？

我们是 FromSight 开发团队。给卖家手机回传修好的商品照，先检查**准备发送的那个文件**。只改文件名，照片里的定位信息仍可能保留。

1. 原图留在电脑上，另存一份选片用的 JPEG。已有合适的副本，可跳过下方的本地转换。
2. Windows 右键查看「属性 → 详细信息」中的 GPS，Mac 在「预览 → 工具 → 显示检查器」中找 GPS。界面没有显示时，可用下方命令复核。放大检查画面里的地址、快递单和镜面反光。
3. 两端在同一可信局域网[打开网页互传](https://fromsight.com/drop?lang=zh&utm_source=github&utm_campaign=gps_review)。Windows、Mac、iPhone、Android 均可双向发送，免安装、免注册。核对配对数字，只发检查过的副本。保持两端页面在前台，网络隔离可能导致配对失败。
4. 手机上打开下载文件，核对文件名和一处修图细节。如果又做了编辑，发布前重新检查最终导出的文件。

## Optional local check / 可选本地检查

From the repository root with Node.js 22.12+, use a fresh output name. The last line checks for an EXIF block. If it prints true, inspect the tags before sharing.

在仓库根目录用 Node.js 22.12 或更高版本运行，输出文件名须未被占用。最后一行检查是否存在 EXIF 数据块。若为 true，请先检查具体标签。

~~~sh
npm ci
node flow.mjs local sample.jpg review.jpg 1600
node -e "require('sharp')('review.jpg').metadata().then(m=>console.log(Boolean(m.exif)))"
~~~

**Windows test** · A synthetic 1920 × 1200 JPEG with GPS latitude and longitude produced a 1600 × 1000 JPEG. The last check returned false. The original bytes were unchanged. This re-encodes the photo and drops other EXIF fields too. The check covers EXIF only. We did not test a phone transfer.

**Windows 实测** · 带模拟经纬度的 1920 × 1200 JPEG 生成了 1600 × 1000 副本，检查结果为 false，原图逐字节未变。转换会重新编码，也会移除其他 EXIF 字段。这项检查只覆盖 EXIF，不能保证照片匿名。本次未做真机互传。
