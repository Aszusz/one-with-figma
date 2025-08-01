import { type Middleware } from '../../lib/strict-redux/types';
import { type Action, Actions } from '../core/actions';
import {
  PluginMsgs,
  unwrap,
  wrap,
  type PluginMsg,
} from '../../common/plugin-message';
import type { State } from '../core/state';

export interface MessagingContext {
  postMessage: (
    message: { pluginMessage: PluginMsg },
    targetOrigin: string,
  ) => void;
  onMessage: (handler: (event: MessageEvent) => void) => void;
}

export const windowMessagingContext: MessagingContext = {
  postMessage: (message, targetOrigin) =>
    window.parent.postMessage(message, targetOrigin),
  onMessage: (handler) => {
    window.onmessage = handler;
  },
};

export const messagingMiddleware =
  (ctx: MessagingContext): Middleware<State, Action> =>
  (store) => {
    // When middleware is initialized, set up message listener
    ctx.onMessage((event) => {
      const msg = unwrap(event.data);
      if (PluginMsgs.is['plugin-main/selection-ids'](msg)) {
        const action = Actions.create['md/selection-ids-received'](msg.data);
        store.dispatch(action);
      }
    });

    // Return a function that will be called for each action
    return (next) => (action) => {
      const result = next(action);
      switch (action.type) {
        case 'ui/get-selection-clicked': {
          const msg = PluginMsgs.create['plugin-ui/get-selection'](null);
          ctx.postMessage(wrap(msg), '*');
          break;
        }

        case 'ui/deselect-clicked': {
          const msg = PluginMsgs.create['plugin-ui/deselect'](null);
          ctx.postMessage(wrap(msg), '*');
          break;
        }
      }
      return result;
    };
  };
