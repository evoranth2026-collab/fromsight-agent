# FromSight 图片工具
配合[手机与电脑双向传图](https://fromsight.com/huchuan)，用于电商商品图压缩、缩放、转格式和临时分享。仅本仓库工具开源。

安装 Node.js 22.12 或更高版本。在项目目录运行 npm ci，再执行 `node flow.mjs local 输入.png 输出.webp 1600`。本地处理无需账号，不上传图片，不覆盖已有文件。

Agent 可读 [Skill](skills/fromsight-images/SKILL.md) 和 [OpenAPI](https://fromsight.com/openapi.json)。云端调用需先在[邀请测试页](https://fromsight.com/cloud?lang=cn)激活账号并生成密钥，通过安全环境变量 FROMSIGHT_TOKEN 提供，勿发到聊天。密钥有效期 30 天，可查看和撤销本账号链接。

经授权后，optimize 仅上传处理，host 会生成任何持有链接者可访问的 24 小时公开图片，请勿用于长期商品刊登。list 列出链接，revoke 按 ID 撤销。详见[命令示例](README.md)。每人 200 MB，单图最多 8 MB、3200 万像素，每人每天最多 50 次，全站共享 150 次，按 UTC 重置。
