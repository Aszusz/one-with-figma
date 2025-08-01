import { wrap, unwrap, type PluginMsg } from '../common/plugin-message';
import main from '../main/code';
import type { MessagingContext } from '../ui/messaging-md';
import { vi } from 'vitest';

export interface TestContexts {
  figma: {
    showUI: ReturnType<typeof vi.fn>;
    ui: {
      onmessage: ((msg: PluginMsg) => void) | null;
      postMessage: ReturnType<typeof vi.fn>;
    };
  };

  messagingContext: MessagingContext;
}

type PluginAPI = Parameters<typeof main>[0];

export function createTestContexts(
  initialSelection: Array<{ id: string }> = [],
) {
  let pluginOnMessage: ((msg: PluginMsg) => void) | null = null;
  let uiOnMessage: ((e: MessageEvent) => void) | null = null;
  let selection = initialSelection.slice();

  const figma: PluginAPI = {
    showUI: vi.fn(),
    ui: {
      get onmessage() {
        return pluginOnMessage;
      },
      set onmessage(fn: ((msg: PluginMsg) => void) | null) {
        pluginOnMessage = fn;
      },
      postMessage: vi.fn((msg: PluginMsg) => {
        if (uiOnMessage) {
          uiOnMessage({ data: wrap(msg) } as MessageEvent);
        }
      }),
    },
    currentPage: {
      get selection() {
        return selection;
      },
      set selection(nodes: Array<{ id: string }>) {
        selection = nodes;
      },
    },
  };

  const messagingContext: MessagingContext = {
    postMessage: (message: { pluginMessage: PluginMsg }) => {
      const msg = unwrap(message);
      if (pluginOnMessage) {
        pluginOnMessage(msg);
      }
    },
    onMessage: (handler) => {
      uiOnMessage = handler;
    },
  };

  return { figma, messagingContext };
}
