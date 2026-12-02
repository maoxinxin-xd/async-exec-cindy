# async-exec-cindy

[![npm](https://img.shields.io/npm/v/@miragari/async-exec-cindy.svg)](https://www.npmjs.com/package/@miragari/async-exec-cindy)
[![license](https://img.shields.io/npm/l/@miragari/async-exec-cindy.svg)](https://github.com/maoxinxin-xd/async-exec-cindy/blob/main/LICENSE)

[@miragari/async-exec](https://github.com/maoxinxin-xd/async-exec) 的 **Cindy 插件宿主 driver**：`x-cindy-media`。
在 Cindy 插件沙箱里，经宿主的媒体通道（`media_request`）调用模型——网关地址、凭证与计费都由宿主管理，插件里没有密钥。

[English](https://github.com/maoxinxin-xd/async-exec-cindy/blob/main/README.en.md)

仓库里有三样东西：

| 内容 | 位置 | 发布 |
|---|---|---|
| driver `x-cindy-media` | `src/` | npm `@miragari/async-exec-cindy` |
| 经这条通道的能力定义（`image.seedream-5-pro.cindy-media`） | `capabilities/` | 同一个包（`@miragari/async-exec-cindy/capabilities`） |
| 基于它们的 Cindy 插件（Seedream 5 Pro） | `apps/cindy-plugin/` | 不发布到 npm；在 Cindy 里打包安装 |

## 使用

```bash
npm install @miragari/async-exec @miragari/async-exec-cindy ajv
```

```ts
import { createExecutor, MemoryStore, precompiledEngine, setValidatorEngine } from "@miragari/async-exec/core";
import { cindyMediaDriver } from "@miragari/async-exec-cindy";
import { capabilities } from "@miragari/async-exec-cindy/capabilities";
import validators from "./validators.generated.cjs"; // 构建期用 generateStandaloneValidators() 生成（沙箱禁止 eval）

setValidatorEngine(precompiledEngine(validators));
const executor = await createExecutor({ store: new MemoryStore(), drivers: [cindyMediaDriver()] }, capabilities);
const { taskId } = await executor.submit("image.seedream-5-pro.cindy-media#generate", { prompt: "一只橘猫", size: "1K" });
```

- `cindyMediaDriver()` 在运行时取插件沙箱里的全局 `cindy.send`；测试时可注入 `cindyMediaDriver({ send })`。
- 插件清单要声明 `"cindy": { "models": ["media_request"] }` 并经用户安装审批，否则任务以 `CONFIG` 失败。
- 预编译校验器会引用 `ajv` 的运行时小模块，所以打包它的项目要把 `ajv`（^8）列为直接依赖。

## 能力定义里怎么写

```jsonc
"execution": {
  "driver": "x-cindy-media",
  "submit": { "operation": "image.generate", "model": "bytedance-seed/seedream-5-pro", "body": "{{input}}" }
}
```

| 字段 | 作用 |
|---|---|
| `submit.operation` | 宿主支持的操作：`image.generate` / `audio.speech`（目前都是同步返回） |
| `submit.model` | Cindy 里的模型 id。由宿主注入，**不进请求体** |
| `submit.body` | 请求体模板，按该模型在 Cindy 通道里的 Guide 写，通常是 `"{{input}}"` |

只支持 `completion.mode: "sync"`。这类能力通常**没有 `config` 和 `secrets`**。

宿主的回复分两类：`ok:true` 带上游的 `status` 与响应体（按与 http 相同的规则分类）；`ok:false` 带宿主错误码——
权限 / 未声明 → `CONFIG`，账号 / 额度 → `AUTH`，限流 → `RATE_LIMIT`（自动退避重试），超时 / 结果不明 → `unknown`（不重发）。
原始错误码保留在 `error.details.hostErrorCode`；错误目录可用 `regex` 匹配 `"<错误码>: <信息>"`。

命令行加载这个 driver：

```bash
npx async-exec validate capabilities --driver @miragari/async-exec-cindy
npx async-exec dry-run capabilities/<id> --driver @miragari/async-exec-cindy   # 显示渲染后的 submit，不发送
```

## 开发

```bash
npm test                     # driver 与能力定义的测试（模拟宿主）
npm run validate             # 校验能力定义（自动加载本仓库的 driver）
npm run capabilities:build   # capability.ts → capability.json / CAPABILITY.md
npm run test:apps            # 构建并测试 Cindy 插件（含在禁止 eval 的环境里运行打包产物）
npm run build
```

在本仓库工作的 Agent 先看 [AGENTS.md](AGENTS.md)。

## 许可证

MIT
