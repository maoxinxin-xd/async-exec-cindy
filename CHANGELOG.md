# 更新日志 / Changelog

格式参考 [Keep a Changelog](https://keepachangelog.com/)，版本号遵循 [SemVer](https://semver.org/)（0.x 阶段次版本号可能包含不兼容变更）。

## 0.1.0 — 首个版本 / First release

从 [async-exec](https://github.com/maoxinxin-xd/async-exec) 仓库拆出。需要 `@miragari/async-exec` ≥ 0.3.0。

Split out of the async-exec repository. Requires `@miragari/async-exec` ≥ 0.3.0.

- driver 从 SDK 内置的 `cindy-media` 改为独立包里的 `x-cindy-media`，行为不变：同步的 `image.generate` / `audio.speech`，宿主错误码归类、结果不明不重发。能力定义里的 `execution.driver` 要改成 `x-cindy-media`。
- 导出：`cindyMediaDriver`（也是默认导出，命令行 `--driver @miragari/async-exec-cindy` 可直接加载）、`CINDY_MEDIA_OPERATIONS`、`DRIVER_NAME`、`decodeHostReply`、`classifyHostError`、类型 `CindySend` / `CindyMediaExecutionDef`。
- 能力 `image.seedream-5-pro.cindy-media`（version 2：driver 改名，请求与行为不变），从子路径 `@miragari/async-exec-cindy/capabilities` 导出，JSON 随包发布。
- Cindy 插件（Seedream 5 Pro）随仓库迁移到 `apps/cindy-plugin/`。
