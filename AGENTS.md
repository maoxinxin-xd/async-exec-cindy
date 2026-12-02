# AGENTS.md

给在本仓库工作的 Agent（和人）的说明。仓库是 `@miragari/async-exec-cindy`：[@miragari/async-exec](https://github.com/maoxinxin-xd/async-exec) 的 Cindy 插件宿主 driver（`x-cindy-media`）、经该通道的能力定义，以及基于它们的 Cindy 插件。
文档以中文为主；`README.md` 改了要同步 `README.en.md`。

## 先看这里

- **driver 只依赖 SDK 的公开 API**（`@miragari/async-exec/core`）。需要 SDK 内部的东西时，先去 SDK 仓库把它做成公开 API 并发版，不要复制 SDK 源码。
- **能力定义**按 SDK 自带的 skill 写（`npx async-exec skill install`）；命令行都要加 `--driver ./src/index.ts`（`npm run validate` 等脚本已经带上）。
- **插件**在 `apps/cindy-plugin/`，说明见它的 README。插件的打包、安装、发布在 Cindy 里做，发布前先问用户。
- **密钥**：这条通道没有密钥；任何密钥都不要写进文件、测试、固件或提交信息。真实调用会消耗用户的 Cindy 额度，**先问用户**。
- **提交身份**：用 GitHub 的 noreply 地址提交，不要在仓库里留下个人邮箱。

## 目录

| 路径 | 内容 |
|---|---|
| `src/driver.ts` | driver 实现（宿主回复解码、宿主错误码归类） |
| `src/index.ts` | 包入口：driver（默认导出无参工厂，供命令行 `--driver` 加载） |
| `src/capabilities.ts` | 子路径入口 `./capabilities`：本仓库的能力定义 |
| `capabilities/<id>/` | 能力定义：`capability.ts` → 生成 `capability.json`、`CAPABILITY.md`；`fixtures/` 是脱敏后的真实响应 |
| `apps/cindy-plugin/` | Cindy 插件（npm workspace，私有，不发布到 npm） |
| `test/` | driver 与能力定义的测试（模拟宿主） |

## 命令

```bash
npm test
npm run typecheck
npm run validate             # 校验能力定义
npm run capabilities:build   # 改了 capability.ts 后重新生成
npm run capabilities:check   # 生成物是否过期
npm run test:apps            # 构建并测试插件
npm run build
```

改动后至少跑：`npm run typecheck && npm run capabilities:check && npm run validate && npm test && npm run test:apps`。

## 不能破坏的约定

1. **结果不明绝不重发**：宿主超时、没有上游状态、回复格式不对，一律 `OUTCOME_UNKNOWN`（任务进入 `unknown`）。
2. **model 由定义给出、宿主注入，不进请求体**；这条通道只收 Guide 列出的字段。
3. **可移植**：`src/` 不能引入 `node:*` 或原生模块，它要在插件沙箱里运行。
4. 能力定义有任何改动就升它的 `version`；改了 driver 的公开行为写进 `CHANGELOG.md`。
