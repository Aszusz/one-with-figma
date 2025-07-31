import { ofType, union } from '../lib/strict-union';

export const PluginMsgs = union('type', 'data', {
  ['plugin-ui/get-selection']: ofType<null>(),
  ['plugin-main/selection-ids']: ofType<{ ids: string[]; count: number }>(),
  ['plugin-ui/deselect']: ofType<null>(),
});

export type PluginMsg = typeof PluginMsgs.Union;

export const wrap = (msg: PluginMsg) => ({ pluginMessage: msg });

export const unwrap = (msg: { pluginMessage: PluginMsg }) => msg.pluginMessage;
