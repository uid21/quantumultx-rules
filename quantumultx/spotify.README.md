# Spotify QX 原生移植 · 2026-12-05

基于 [devchristian1337/loon-plugins](https://github.com/devchristian1337/loon-plugins/tree/a9d979200ba633cadc79d193aef6f37d67cece96)；上游 README 声明 MIT，保留原作者署名与许可。这不是上游官方 QX 发行版。

## 安装

停用之前的 Loon Spotify、daozen 等所有重复 Spotify 重写及正则替换。QX「重写 → 资源」添加：

```text
https://raw.githubusercontent.com/uid21/quantumultx-rules/main/quantumultx/rewrite/spotify.conf
```

关闭资源解析器，保持 MitM 与重写启用。主资源包含 10 条 URL 重写、5 个活动 JS、4 个 MitM 主机名。更新资源及其脚本，退出 Spotify 账户再登录，验证 Wrapped、播放顺序、搜索、首页、滚动内容。

回退资源（仅替换核心，二选一）：

```text
https://raw.githubusercontent.com/uid21/quantumultx-rules/main/quantumultx/rewrite/spotify-classic.conf
```

可选独立域名分流：https://raw.githubusercontent.com/uid21/quantumultx-rules/main/quantumultx/filter/spotify-telemetry.list （分流资源，策略 reject）。原 Loon 的按域名 QUIC 拦截条件没有找到可靠等价 QX 规则；不修改全局 UDP。

## 变化与限制

- 原 EV3 和 Wrapped 实验版文件未修改；默认采用 Wrapped 版。Eevee 托管但不默认启用，两份重写资源都不引用它。
- NoSearchAd、NoHomeAd、NoScrollAd 改用 bodyBytes 并返回正确的 ArrayBuffer 切片，保留原广告识别逻辑；增加输入和修改字节数日志，空数据及非 200 原样放行。
- Gabo 默认不拦截：两份重写资源均移除 Gabo 模拟响应规则，保留原始事件请求，以降低误伤个性化和 Wrapped 统计的风险。适配 JS 仍保留在仓库备用。若希望尽量保留事件上报，也不要启用可选 aet 分流。
- ETag 删除 If-None-Match（不区分大小写），不记录头部值；服务器仍可能返回 304。
- Eevee 备用版加入失败回退保护；未测试有效配置修改，不要与 EV3 同时处理 bootstrap/customize。
- 三个可选 UI 隐藏规则沿用上游默认开启，不需要可单独停用；QX reject 返回 404，与 Loon 的直接关闭连接不完全等价。
- 目前不自动同步上游；后续升级应审核后移植。

## 验证

本轮实际通过：6 个新 JS 语法检查；三个广告脚本合成 protobuf 广告夹具测试（保留普通字段、带偏移的视图、空正文/304 回退）；ETag 忽略大小写删除且保留其他请求头；Gabo 平铺 HTTP 200；Eevee 304/空响应退路；此前两份配置各 11 条重写（现已移除 Gabo，各 10 条），四种域名形式与四类核心接口每个只匹配一个核心响应脚本，不直接匹配 Wrapped Party URL，回退版只换核心。

未在 iOS 真机上验证完整新模块。用户此前反馈回退解析器后 Wrapped 与自由选歌恢复，尚不能证明 Wrapped 版完全无回归。真实广告格式和年度统计影响仍须实测。

日志：`Spotify search QX: input bytes=...`、`Spotify Home QX: ...`、`Spotify scroll QX: ...`、`Spotify QX: If-None-Match removed=...`、`spotify-proto-wrapped:`（成功时）。304 表示未修改。

依据：[QX 官方配置](https://github.com/crossutility/Quantumult-X/blob/master/sample.conf)、[Spotify.lpx](https://github.com/devchristian1337/loon-plugins/blob/a9d979200ba633cadc79d193aef6f37d67cece96/Plugins/Spotify.lpx)。
