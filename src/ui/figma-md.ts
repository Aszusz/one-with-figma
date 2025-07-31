import { type Middleware } from '../lib/strict-redux/types';
import { type Action, Actions } from './actions';
import { PluginMsgs, unwrap, wrap } from '../common/plugin-message';
import type { State } from './state';

export const figmaMd: Middleware<State, Action> = (store) => {
  window.onmessage = (event) => {
    const msg = unwrap(event.data);

    if (PluginMsgs.is['plugin-main/selection-ids'](msg)) {
      const action = Actions.create['md/selection-ids-received'](msg.data);
      store.dispatch(action);
    }
  };

  return (next) => (action) => {
    switch (action.type) {
      case 'ui/get-selection-clicked': {
        const msg = PluginMsgs.create['plugin-ui/get-selection'](null);
        parent.postMessage(wrap(msg), '*');
        break;
      }

      case 'ui/deselect-clicked': {
        const msg = PluginMsgs.create['plugin-ui/deselect'](null);
        parent.postMessage(wrap(msg), '*');
        break;
      }
    }

    return next(action);
  };
};
