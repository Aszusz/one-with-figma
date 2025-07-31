import { createStore } from '../lib/strict-redux/store';
import { initialState as defaultInitialState, type State } from '../ui/state';
import { reducer } from '../ui/reducer';
import { messagingMiddleware, type MessagingContext } from '../ui/messaging-md';
import { main } from '../main/code';
import { unwrap, wrap, type PluginMsg } from '../common/plugin-message';
import { Action } from '../ui/actions';
import { Store } from '../lib/strict-redux/types';

// Define minimal PluginAPI type for testing
export interface PluginAPI {
  showUI: (html: string, options?: { width: number; height: number }) => void;
  ui: {
    onmessage: ((msg: PluginMsg) => void) | null;
    postMessage: (msg: PluginMsg) => void;
  };
  currentPage: {
    selection: ReadonlyArray<{ id: string }>;
  };
}

export interface TestHarness {
  mockFigma: PluginAPI & {
    setSelection: (nodes: Array<{ id: string }>) => void;
  };
  store: Store<State, Action>;
  simulatePluginMessage: (msg: PluginMsg) => void;
}

interface SetupOptions {
  initialSelection?: Array<{ id: string }>;
  initialState?: State;
}

export function setupTestHarness(options: SetupOptions = {}): TestHarness {
  const { initialSelection = [], initialState = defaultInitialState } = options;

  // Message handlers that will be connected
  let pluginMessageHandler: ((msg: PluginMsg) => void) | null = null;
  let uiMessageHandler: ((event: MessageEvent) => void) | null = null;

  // Current selection state
  let currentSelection = initialSelection;

  // Mock Figma API
  const mockFigma = {
    showUI: () => {},
    ui: {
      onmessage: null as ((msg: PluginMsg) => void) | null,
      postMessage: (msg: PluginMsg) => {
        // When plugin posts a message, deliver it to UI
        if (uiMessageHandler) {
          uiMessageHandler({ data: wrap(msg) } as MessageEvent);
        }
      },
    },
    currentPage: {
      get selection() {
        return currentSelection;
      },
      set selection(newSelection: Array<{ id: string }>) {
        currentSelection = newSelection;
      },
    },
    // Test helper to update selection
    setSelection: (nodes: Array<{ id: string }>) => {
      currentSelection = nodes;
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

  // Initialize plugin side
  main(mockFigma as PluginAPI, '');
  pluginMessageHandler = mockFigma.ui.onmessage!;

  // Initialize UI side with store
  const store = createStore({
    initialState,
    reducers: [reducer],
    middleware: [messagingMiddleware(uiMessagingContext)],
  });

  return {
    mockFigma,
    store,
    simulatePluginMessage: (msg: PluginMsg) => {
      if (pluginMessageHandler) {
        pluginMessageHandler(msg);
      }
    },
  };
}
