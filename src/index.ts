/**
 * @miragari/async-exec-cindy —— @miragari/async-exec 的 Cindy 插件宿主 driver（x-cindy-media）。
 *
 *   import { createExecutor, MemoryStore } from "@miragari/async-exec/core";
 *   import { cindyMediaDriver } from "@miragari/async-exec-cindy";
 *   const ex = await createExecutor({ store: new MemoryStore(), drivers: [cindyMediaDriver()] }, caps);
 *
 * 默认导出是无参工厂，所以命令行可以直接加载：async-exec validate capabilities --driver @miragari/async-exec-cindy
 * 只依赖 @miragari/async-exec/core，可在插件沙箱里运行。
 */
import { cindyMediaDriver } from "./driver.js";

export { cindyMediaDriver, CINDY_MEDIA_OPERATIONS, DRIVER_NAME, decodeHostReply, classifyHostError, type CindySend, type CindyMediaExecutionDef } from "./driver.js";
export default cindyMediaDriver;
