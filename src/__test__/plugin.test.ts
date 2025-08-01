// __test__/plugin.test.ts
import { main } from '../main/code';
import { createStore } from '../lib/strict-redux/store';
import { reducer } from '../ui/core/reducer';
import { messagingMiddleware } from '../ui/shell/messaging-md';
import { Actions } from '../ui/core/actions';
import { selectSelectionIds, selectSelectionCount } from '../ui/core/selectors';
import { createTestContexts } from './test-utils';
import { expect, test } from 'vitest';
import { initialState } from '../ui/core/state';

test('full selection flow: UI → Plugin → UI', () => {
  // 1) get your fake figma & messaging bridge
  const { figma, messagingContext } = createTestContexts();

  // 2) boot the plugin UI side
  main(figma as PluginAPI, '<html placeholder>');

  // 3) create your Redux store with only messagingMiddleware
  const store = createStore({
    initialState: initialState,
    reducers: [reducer],
    middleware: [messagingMiddleware(messagingContext)],
  });

  // 4) in *this* test, override the selection as you like
  figma.currentPage = {
    selection: [{ id: 'node-123' }, { id: 'node-456' }, { id: 'node-789' }],
  };

  // 5) fire off your UI action
  store.dispatch(Actions.create['ui/get-selection-clicked'](null));

  // 6) asert that the state is updated
  expect(selectSelectionIds(store.getState())).toEqual([
    'node-123',
    'node-456',
    'node-789',
  ]);
  expect(selectSelectionCount(store.getState())).toBe(3);
});
