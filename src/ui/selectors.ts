import type { State } from './state';

export const selectSelectionIds = (state: State) => state.selectionIds;

export const selectSelectionCount = (state: State) => state.selectionIds.length;
