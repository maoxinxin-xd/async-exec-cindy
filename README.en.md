# async-exec-cindy

[![npm](https://img.shields.io/npm/v/@miragari/async-exec-cindy.svg)](https://www.npmjs.com/package/@miragari/async-exec-cindy)
[![license](https://img.shields.io/npm/l/@miragari/async-exec-cindy.svg)](https://github.com/maoxinxin-xd/async-exec-cindy/blob/main/LICENSE)

The **Cindy plugin host driver** for [@miragari/async-exec](https://github.com/maoxinxin-xd/async-exec): `x-cindy-media`.
Inside a Cindy plugin sandbox it calls models through the host's media channel (`media_request`); the gateway, credentials and billing are
managed by the host, so the plugin holds no secrets.

[中文](https://github.com/maoxinxin-xd/async-exec-cindy/blob/main/README.md)

This repository holds three things:

| What | Where | Published |
|---|---|---|
| The `x-cindy-media` driver | `src/` | npm `@miragari/async-exec-cindy` |
| Capabilities over this channel (`image.seedream-5-pro.cindy-media`) | `capabilities/` | same package (`@miragari/async-exec-cindy/capabilities`) |
| A Cindy plugin built on them (Seedream 5 Pro) | `apps/cindy-plugin/` | not on npm; packaged and installed in Cindy |

## Usage

```bash
npm install @miragari/async-exec @miragari/async-exec-cindy ajv
```

```ts
import { createExecutor, MemoryStore, precompiledEngine, setValidatorEngine } from "@miragari/async-exec/core";
import { cindyMediaDriver } from "@miragari/async-exec-cindy";
import { capabilities } from "@miragari/async-exec-cindy/capabilities";
import validators from "./validators.generated.cjs"; // generated at build time with generateStandaloneValidators() (no eval in the sandbox)

setValidatorEngine(precompiledEngine(validators));
const executor = await createExecutor({ store: new MemoryStore(), drivers: [cindyMediaDriver()] }, capabilities);
const { taskId } = await executor.submit("image.seedream-5-pro.cindy-media#generate", { prompt: "an orange cat", size: "1K" });
```

- `cindyMediaDriver()` picks up the sandbox's global `cindy.send` at run time; tests can inject `cindyMediaDriver({ send })`.
- The plugin manifest must declare `"cindy": { "models": ["media_request"] }` and be approved at install time, otherwise tasks fail with `CONFIG`.
- Precompiled validators reference small Ajv runtime modules, so a project that bundles them should list `ajv` (^8) as a direct dependency.

## In a capability definition

```jsonc
"execution": {
  "driver": "x-cindy-media",
  "submit": { "operation": "image.generate", "model": "bytedance-seed/seedream-5-pro", "body": "{{input}}" }
}
```

| Field | Meaning |
|---|---|
| `submit.operation` | Operation supported by the host: `image.generate` / `audio.speech` (both synchronous for now) |
| `submit.model` | The Cindy model id. Injected by the host, **not sent in the body** |
| `submit.body` | Body template per the model's Guide on the Cindy channel, usually `"{{input}}"` |

Only `completion.mode: "sync"` is supported. Such capabilities usually have **no `config` and no `secrets`**.

Host replies come in two kinds: `ok:true` carries the upstream `status` and body (classified exactly like http); `ok:false` carries a host error code —
permission / not declared → `CONFIG`, account / quota → `AUTH`, rate limits → `RATE_LIMIT` (retried with backoff), timeouts / unknown outcome → `unknown` (never resent).
The original code stays in `error.details.hostErrorCode`; error catalogs can match `"<code>: <message>"` with `regex`.

Loading the driver in the CLI:

```bash
npx async-exec validate capabilities --driver @miragari/async-exec-cindy
npx async-exec dry-run capabilities/<id> --driver @miragari/async-exec-cindy   # shows the rendered submit without sending it
```

## Development

```bash
npm test                     # tests for the driver and capabilities (simulated host)
npm run validate             # validate capabilities (loads this repo's driver)
npm run capabilities:build   # capability.ts → capability.json / CAPABILITY.md
npm run test:apps            # build and test the Cindy plugin (including running the bundle with eval disabled)
npm run build
```

Agents working in this repository: start with [AGENTS.md](AGENTS.md).

## License

MIT
