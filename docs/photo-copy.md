# Did I already send this photo? / 这张照片是不是传过了？

We build FromSight. [Open browser transfer](https://fromsight.com/drop?lang=en&utm_source=github&utm_campaign=photo_copy) on any two of Windows, Mac, iPhone and Android. No installation or account required. If you have the earlier batch on your computer, you can also check for renamed copies before sending again.

## Compare a previous batch with a new export

1. For a practice run, put a PNG named `front.png` in a dedicated folder. Copy it as `copy.png` and export the original as `export.jpg`. Keep all three. The optional local check requires [Flow MCP setup](../README.md#flow-14--mcp--skill) with that folder.
2. Call `find_duplicates` with the following input. Put the previously sent file first.

   ```json
   {"files":["front.png","export.jpg","copy.png"]}
   ```

3. Our Windows test returned `duplicates: [[3,1]]`. File 3 matched file 1 byte for byte. The JPEG looked the same but stayed separate. With the same list and `"deduplicate": true`, `prepare_transfer` staged **two** files and returned `sent: false`. It kept the first copy too. If the recipient already has the PNG and only needs the JPEG, select just `export.jpg` manually.
4. Use the same trusted Wi-Fi, choose the other device and compare the pairing digits. Keep both pages open and ask the recipient to open the JPEG and confirm the filename. An isolated network can block the connection.

The local test used a generated 200 × 90 green image. It checks file contents only. It cannot see transfer history or confirm delivery.

## 回传修图时，如何跳过改过名的原图

我们是 FromSight 开发团队。在 Windows、Mac、iPhone、Android 中任选两端[打开互传页](https://fromsight.com/drop?lang=zh&utm_source=github&utm_campaign=photo_copy)，无需安装或注册。若电脑还保留上一批文件，可以先在本地核对。

1. 在单独文件夹放入上次发过的 front.png，复制一份叫 copy.png，再把原图导出为 export.jpg。可选的查重步骤需要先按[中文说明](../README.zh-CN.md)配置本地 Flow MCP，指定这个文件夹。
2. 按上方 JSON 顺序调用 `find_duplicates`。我们在 Windows 用一张 200 × 90 的纯绿色测试图得到 `[[3,1]]`，表示第 3 个文件与第 1 个逐字节相同。重新导出的 JPEG 虽然看起来一样，仍单独保留。
3. 用相同列表调用 `prepare_transfer`，加上 `"deduplicate": true` 后生成两份待核对文件，返回 `sent: false`。第一份原图仍在其中。若对方已有原图，只需手动选中 export.jpg。工具无法查询发送历史或确认收件。
4. 两端接入同一可信 Wi-Fi，选择对方设备，核对配对数字。传输时保持网页在前台，请对方打开图片并回传文件名。网络隔离可能导致连接失败。
