import { Actions, type Action } from './actions';
import type { State } from './state';

export const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case Actions.type['md/selection-ids-received']:
      return {
        ...state,
        selectionIds: action.payload.ids,
      };
    default:
      return state;
  }
};
