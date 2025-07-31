import { test, expect } from 'vitest';
import { Actions } from '../ui/actions';
import { selectSelectionIds, selectSelectionCount } from '../ui/selectors';
import { setupTestHarness } from './test-utils';

test('full selection flow: UI → Plugin → UI', () => {
  // Setup with specific selection for this test
  const { store } = setupTestHarness({
    initialSelection: [
      { id: 'node-123' },
      { id: 'node-456' },
      { id: 'node-789' },
    ],
  });

  // Verify initial state
  expect(selectSelectionIds(store.getState())).toEqual([]);
  expect(selectSelectionCount(store.getState())).toBe(0);

  // Dispatch the action from UI
  const action = Actions.create['ui/get-selection-clicked'](null);
  store.dispatch(action);

  // Verify the state was updated with the hardcoded IDs
  const state = store.getState();
  expect(selectSelectionIds(state)).toEqual([
    'node-123',
    'node-456',
    'node-789',
  ]);
  expect(selectSelectionCount(state)).toBe(3);
});

test('deselect flow: UI → Plugin → UI', () => {
  // Setup with initial state and selection
  const { store } = setupTestHarness({
    initialSelection: [{ id: 'node-will-be-cleared' }],
    initialState: {
      selectionIds: ['existing-selection'],
    },
  });

  // Verify initial state has selection
  expect(selectSelectionIds(store.getState())).toEqual(['existing-selection']);

  // Dispatch deselect action
  const action = Actions.create['ui/deselect-clicked'](null);
  store.dispatch(action);

  // Verify selection was cleared
  expect(selectSelectionIds(store.getState())).toEqual([]);
  expect(selectSelectionCount(store.getState())).toBe(0);
});

test('dynamic selection update', () => {
  const { mockFigma, store } = setupTestHarness();

  // Start with empty selection
  expect(selectSelectionCount(store.getState())).toBe(0);

  // Update selection dynamically
  mockFigma.setSelection([{ id: 'dynamic-1' }, { id: 'dynamic-2' }]);

  // Get the updated selection
  store.dispatch(Actions.create['ui/get-selection-clicked'](null));

  // Verify dynamic selection was retrieved
  expect(selectSelectionIds(store.getState())).toEqual([
    'dynamic-1',
    'dynamic-2',
  ]);
});

test('multiple selection updates', () => {
  const { mockFigma, store } = setupTestHarness({
    initialSelection: [{ id: 'initial' }],
  });

  // First get selection
  store.dispatch(Actions.create['ui/get-selection-clicked'](null));
  expect(selectSelectionIds(store.getState())).toEqual(['initial']);

  // Update selection
  mockFigma.setSelection([
    { id: 'updated-1' },
    { id: 'updated-2' },
    { id: 'updated-3' },
  ]);

  // Get selection again
  store.dispatch(Actions.create['ui/get-selection-clicked'](null));
  expect(selectSelectionCount(store.getState())).toBe(3);

  // Deselect
  store.dispatch(Actions.create['ui/deselect-clicked'](null));
  expect(selectSelectionCount(store.getState())).toBe(0);
});
