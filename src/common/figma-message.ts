import { ofType, union } from '../lib/strict-union';

export const FigmaMsgs = union('type', 'data', {
  ['get-selection']: ofType<null>(),
  ['selection-ids']: ofType<{ ids: string[]; count: number }>(),
  ['deselect']: ofType<null>(),
});

export type FigmaMsg = typeof FigmaMsgs.Union;

export const wrap = (msg: FigmaMsg) => ({ pluginMessage: msg });

export const unwrap = (msg: { pluginMessage: FigmaMsg }) => msg.pluginMessage;
