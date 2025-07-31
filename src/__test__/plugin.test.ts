import { test, expect } from 'vitest';
import { createStore } from '../lib/strict-redux/store';
import { initialState } from '../ui/state';
import { reducer } from '../ui/reducer';
import { messagingMiddleware, type MessagingContext } from '../ui/messaging-md';
import { Actions } from '../ui/actions';
import { selectSelectionIds, selectSelectionCount } from '../ui/selectors';
import { main } from '../main/code';
import { unwrap, wrap, type PluginMsg } from '../common/plugin-message';

// Define minimal PluginAPI type for testing
// This matches what our code.ts actually uses
interface PluginAPI {
  showUI: (html: string, options?: { width: number; height: number }) => void;
  ui: {
    onmessage: ((msg: PluginMsg) => void) | null;
    postMessage: (msg: PluginMsg) => void;
  };
  currentPage: {
    selection: ReadonlyArray<{ id: string }>;
  };
}

test('full selection flow: UI → Plugin → UI', () => {
  // Step 1: Create a bidirectional messaging channel
  let pluginMessageHandler: ((msg: PluginMsg) => void) | null = null;
  let uiMessageHandler: ((event: MessageEvent) => void) | null = null;

  // Mock Figma API with hardcoded selection
  const mockFigma: PluginAPI = {
    showUI: () => {},
    ui: {
      onmessage: null,
      postMessage: (msg: PluginMsg) => {
        // When plugin posts a message, deliver it to UI
        if (uiMessageHandler) {
          uiMessageHandler({ data: wrap(msg) } as MessageEvent);
        }
      },
    },
    currentPage: {
      selection: [{ id: 'node-123' }, { id: 'node-456' }, { id: 'node-789' }],
    },
  };

  // Create messaging context for UI that sends to plugin
  const uiMessagingContext: MessagingContext = {
    postMessage: (message) => {
      // When UI posts a message, deliver it to plugin
      const msg = unwrap(message);
      if (pluginMessageHandler) {
        pluginMessageHandler(msg);
      }
    },
    onMessage: (handler) => {
      uiMessageHandler = handler;
    },
  };

  // Step 2: Initialize plugin side
  main(mockFigma, '');
  pluginMessageHandler = mockFigma.ui.onmessage!;

  // Step 3: Initialize UI side with store
  const store = createStore({
    initialState,
    reducers: [reducer],
    middleware: [messagingMiddleware(uiMessagingContext)],
  });

  // Verify initial state
  expect(selectSelectionIds(store.getState())).toEqual([]);
  expect(selectSelectionCount(store.getState())).toBe(0);

  // Step 4: Dispatch the action from UI
  const action = Actions.create['ui/get-selection-clicked'](null);
  store.dispatch(action);

  // Step 5: Verify the state was updated with the hardcoded IDs
  const state = store.getState();
  expect(selectSelectionIds(state)).toEqual([
    'node-123',
    'node-456',
    'node-789',
  ]);
  expect(selectSelectionCount(state)).toBe(3);
});

test('deselect flow: UI → Plugin → UI', () => {
  let pluginMessageHandler: ((msg: PluginMsg) => void) | null = null;
  let uiMessageHandler: ((event: MessageEvent) => void) | null = null;

  // Mock Figma API - selection will be cleared
  const mockFigma: PluginAPI = {
    showUI: () => {},
    ui: {
      onmessage: null,
      postMessage: (msg: PluginMsg) => {
        if (uiMessageHandler) {
          uiMessageHandler({ data: wrap(msg) } as MessageEvent);
        }
      },
    },
    currentPage: {
      selection: [{ id: 'node-will-be-cleared' }],
    },
  };

  const uiMessagingContext: MessagingContext = {
    postMessage: (message) => {
      const msg = unwrap(message);
      if (pluginMessageHandler) {
        pluginMessageHandler(msg);
      }
    },
    onMessage: (handler) => {
      uiMessageHandler = handler;
    },
  };

  // Initialize both sides
  main(mockFigma, '');
  pluginMessageHandler = mockFigma.ui.onmessage!;

  const store = createStore({
    initialState: {
      selectionIds: ['existing-selection'],
    },
    reducers: [reducer],
    middleware: [messagingMiddleware(uiMessagingContext)],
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
