/// <reference types="@figma/plugin-typings" />

import { wrap, unwrap, type PluginMsg } from '../common/plugin-message';
import type { MessagingContext } from '../ui/messaging-md';
import { vi } from 'vitest';

export type DeepPartial<T> = {
  [P in keyof T]?: DeepPartial<T[P]>;
};

export interface TestContexts {
  figma: {
    showUI: ReturnType<typeof vi.fn>;
    ui: {
      onmessage: ((msg: PluginMsg) => void) | undefined;
      postMessage: ReturnType<typeof vi.fn>;
    };
  };

  messagingContext: MessagingContext;
}

export function createTestContexts() {
  let pluginOnMessage: ((msg: PluginMsg) => void) | undefined = undefined;
  let uiOnMessage: ((e: MessageEvent) => void) | undefined = undefined;

  const figma: DeepPartial<PluginAPI> = {
    showUI: vi.fn(),
    ui: {
      get onmessage() {
        return pluginOnMessage;
      },
      set onmessage(fn: ((msg: PluginMsg) => void) | undefined) {
        pluginOnMessage = fn;
      },
      postMessage: vi.fn((msg: PluginMsg) => {
        if (uiOnMessage) {
          uiOnMessage({ data: wrap(msg) } as MessageEvent);
        }
      }),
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
