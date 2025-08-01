import { ofType, union } from '../../lib/strict-union';

export const Actions = union('type', 'payload', {
  ['ui/get-selection-clicked']: ofType<null>(),
  ['ui/deselect-clicked']: ofType<null>(),
  ['md/selection-ids-received']: ofType<{ ids: string[] }>(),
});

export type Action = typeof Actions.Union;
