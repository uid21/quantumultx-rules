# YT AI 字幕 0.1.0（实验版）

QX / iOS 原生 YouTube，直接翻译原语言字幕，不调用 YouTube tlang 自动翻译服务。

## 安装

1. 关闭 DualSubs 和以前的字幕模块，删除此前给 timedtext 添加 tlang 的 request-header 规则。原去广告功能可保留，避免其他 timedtext 重写冲突。
2. 添加远程重写资源 https://raw.githubusercontent.com/uid21/quantumultx-rules/main/quantumultx/rewrite/youtube-ai-subtitles.conf ，关闭资源解析器，开启 MitM 与重写。
3. 在当前配置的 [http_backend] 段下添加（若无该段则新建）：

```ini
https://raw.githubusercontent.com/uid21/quantumultx-rules/main/quantumultx/scripts/youtube-ai-subtitles.js, tag=YT AI 字幕设置, path=^/yt-ai/, enabled=true
```

4. 保持 QX 隧道开启，Safari 打开 http://127.0.0.1:9999/yt-ai/ 。不通时确认 backend 条目生效并重新连接 QX。
5. 输入 API Key，保存并测试 API，开启翻译并保存。默认 Terra Low；Luna Low/None 可更快。
6. YouTube 选择原语言 CC（例如 English），不要选自动翻译。回设置页刷新运行状态。

## 限制与安全

- 支持 srv3、传统 XML、JSON3。保留原字幕事件起止时间及非字幕元素；译文合并逐字片段，因此逐字高亮/滚动效果不保证一致。
- 每批带前后各四条语境，校验译文编号。单次最多并行 1–4 批，约 7.8 秒软截止。长轨道可能只完成部分，其余原样放行；重新加载同样字幕响应可使用缓存继续。没有后台处理或无限重试。
- 原始字幕本身 429、空正文、MitM 失败、未命中或不支持格式无法翻译。QX 空正文可能不触发响应脚本。
- 缓存最多 96 批、约 280k 字符、7 天；可清除。
- Key 保存在 QX prefs，不写仓库、不回传网页、不记录日志，仅向固定 HTTPS OpenAI Responses API 发送。OpenAI 会处理待译文本与相邻语境；不发送 YouTube URL/Cookie/账户信息。QX prefs 不是系统钥匙串，其他有权访问 prefs 的脚本须可信。建议使用独立 API 项目并监控费用。设置页由 QX 本机 backend 输出，不加载外部前端资源，检查 Host/Origin 及自定义请求头。远程脚本由本仓库 main 更新，需要更强供应链隔离时可固定到审核过的 commit。
- 回退：在页面删除密钥并清除缓存，关闭重写资源，移除 backend 行。

## 测试

模拟 QX 环境：HTML and UI JS syntax；cross-origin write blocked；settings and key redaction；mock API test；srv3 cue timing and XML escaping；cache reuse；JSON3 timestamps；legacy XML；tlang skipped; source 429 pass-through；bad model output fallback；API429 cooldown；bounded parallel work and cache resume；key deletion。未使用真实密钥、未调用真实 OpenAI API、未进行 iOS 真机测试。实际字幕格式、渲染和 QX 脚本时限仍需验证。

依据：[QX 官方配置](https://github.com/crossutility/Quantumult-X/blob/master/sample.conf)、[HTTP Backend](https://github.com/crossutility/Quantumult-X/blob/master/sample-backend.js)、[OpenAI Responses API](https://developers.openai.com/api/reference/resources/responses/methods/create)。
