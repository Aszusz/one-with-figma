import { ofType, union } from '../lib/strict-union';

export const PluginMsgs = union('type', 'data', {
  ['plugin-ui/get-selection']: ofType<null>(),
  ['plugin-main/selection-ids']: ofType<{ ids: string[]; count: number }>(),
  ['plugin-ui/deselect']: ofType<null>(),
});

export type PluginMsg = typeof PluginMsgs.Union;

export type WindowMsg = { pluginMessage: PluginMsg };

export const wrap = (msg: PluginMsg) => ({ pluginMessage: msg }) as WindowMsg;

export const unwrap = (msg: WindowMsg) => msg.pluginMessage;
