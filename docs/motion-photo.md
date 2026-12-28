# Android Motion Photo looks still on Mac. Should I send it again?

[中文步骤](#安卓动态照片传到-mac-后不动了要重传吗)

A static preview alone cannot tell you whether the clip survived. Android’s Motion Photo format can store a still and a short video in one file. A viewer may display only the still. For a product demo, decide whether you need an archive or a playable clip.

1. **Check the source.** Play one original on Android. On supported Galaxy devices, open **View Motion photo**. Pick a visible cue such as a bag clasp snapping shut. If the original never moves, check the camera mode and free space before shooting again.
2. **Choose the file.** For an archive, keep the original and select it from Files before editing or resizing. For playback, use the gallery’s video export or share-as-video option if available. Save the clip locally and play it first. Check the background for private details. Keep the original separately.
3. **Send one sample.** We build FromSight. Open [FromSight Drop](https://fromsight.com/drop?lang=en&utm_source=github&utm_campaign=motion_photo) on both devices on the same trusted LAN. Windows, Mac, iPhone and Android can send in either direction without an app or account. Pair by QR or code, compare digits, then send the selected file. Keep both tabs visible until saved. Files travel directly over encrypted WebRTC without a file relay. Network isolation can block the connection.
4. **Check the saved file on Mac.** Open the downloaded video and scrub through the clasp movement. If it plays, send the remaining exports. If you received only a still preview of the original, send that downloaded file back unchanged into a separate folder. Open the returned copy in the same Android gallery. If it moves there, keep the archive and use the video for review. If it stays still, check which file was selected and whether an editor exported a flat copy. Keep the phone original until verified.

Playback checks the visible action. It cannot prove byte equality. This is a troubleshooting procedure, with no device test claimed.

## 安卓动态照片传到 Mac 后不动了，要重传吗？

先留住手机原件。安卓动态照片可以把静帧和短视频放在同一文件里。Mac 预览只显示一张图，单凭这一点还判断不了视频是否丢失。以拍包扣开合为例，先分清是要存档，还是要让对方看到动作。

1. **先看原件。** 在安卓相册播放一张原片。支持的 Galaxy 机型可点“查看动态照片”。记住包扣合上的瞬间。原片就没有动作时，先检查拍摄模式和剩余空间，再决定是否补拍。
2. **按用途选文件。** 存档时，从文件管理器选未经修图、缩放的原件。审片时，如果相册支持“导出视频”或“分享为视频”，先保存一份到本机，播放确认动作，检查背景有无隐私信息。原件另留。
3. **先发一个样本。** 我们是 FromSight 开发团队。两端接入同一可信局域网，打开 [FromSight 互传](https://fromsight.com/drop?lang=zh&utm_source=github&utm_campaign=motion_photo)。Windows、Mac、iPhone、Android 都可免安装、免注册双向发送。扫码或输入配对码，核对数字后发送。保存完成前，两端网页保持在前台。文件经 WebRTC 加密直传，无文件中继，网络隔离可能阻止连接。
4. **在 Mac 打开下载件。** 收到视频就拖动进度条，能看到包扣合上再批量导出。若收到的是原件却只见静帧，把下载件原样发回安卓，放进单独文件夹以免认错。用同一相册打开回传件。能动就保留存档，另发视频审片。仍不动就检查发送时是否误选了修图软件导出的静态副本。核实前保留手机原件。

回放只能验证动作可见，不能证明文件逐字节一致。本文提供排查步骤，未做跨设备实测。

### References / 参考资料

- [Android Developers · Motion Photo format](https://developer.android.com/media/platform/motion-photo-format)
- [Samsung Australia · Galaxy Motion Photos](https://www.samsung.com/au/support/mobile-devices/motion-photos/) — menus vary by model and region / 菜单因机型和地区而异。
