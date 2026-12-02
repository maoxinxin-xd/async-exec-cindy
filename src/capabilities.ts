/**
 * 经 Cindy 插件宿主调用的能力定义（driver: x-cindy-media）。只能在 Cindy 插件里执行。
 * JSON 同样随包发布：@miragari/async-exec-cindy/capabilities/<id>/capability.json。
 */
import type { CapabilityDef } from "@miragari/async-exec/core";
import { seedream5ProCindyMedia } from "../capabilities/image.seedream-5-pro.cindy-media/capability.js";

export { seedream5ProCindyMedia };
export { MODEL as SEEDREAM_5_PRO_CINDY_MODEL } from "../capabilities/image.seedream-5-pro.cindy-media/capability.js";

/** 本包维护的全部能力 */
export const capabilities: readonly CapabilityDef[] = [seedream5ProCindyMedia];
