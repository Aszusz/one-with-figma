import { useEffect, useContext } from 'react';
import { PluginMsgs, unwrap, wrap } from '../common/plugin-message';
import { StoreContext } from './main';
import { useDispatch, useSelector } from '../lib/strict-redux/hooks';
import { selectSelectionCount, selectSelectionIds } from './selectors';
import { Actions } from './actions';

function App() {
  const store = useContext(StoreContext);
  const dispatch = useDispatch(store);
  const selectedIds = useSelector(store, selectSelectionIds);
  const selectionCount = useSelector(store, selectSelectionCount);

  useEffect(() => {
    // Listen for messages from the plugin
    window.onmessage = (event) => {
      const msg = unwrap(event.data);
      if (PluginMsgs.is['plugin-main/selection-ids'](msg)) {
        const action = Actions.create['md/selection-ids-received'](msg.data);
        dispatch(action);
      }
    };
  }, [dispatch]);

  const handleGetSelection = () => {
    const msg = PluginMsgs.create['plugin-ui/get-selection'](null);
    parent.postMessage(wrap(msg), '*');
    // const action = Actions.create['ui/get-selection-clicked'](null);
    // dispatch(action);
  };

  const handleDeselect = () => {
    const msg = PluginMsgs.create['plugin-ui/deselect'](null);
    parent.postMessage(wrap(msg), '*');
    // const action = Actions.create['ui/deselect-clicked'](null);
    // dispatch(action);
  };

  return (
    <div className="p-6 max-w-sm mx-auto bg-white rounded-xl space-y-4">
      <h2 className="text-2xl font-bold text-gray-900">Selection Inspector</h2>

      <div className="space-y-2">
        <p className="text-gray-700">
          Current selection:{' '}
          <span className="font-semibold">{selectionCount} item(s)</span>
        </p>
      </div>

      <div className="flex space-x-3">
        <button
          onClick={handleGetSelection}
          className="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-150 ease-in-out"
        >
          Get Selection
        </button>
        <button
          onClick={handleDeselect}
          className="px-4 py-2 bg-red-500 text-white font-medium rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition duration-150 ease-in-out"
        >
          Deselect
        </button>
      </div>

      {selectedIds.length > 0 && (
        <div className="mt-4 space-y-2">
          <h3 className="text-lg font-semibold text-gray-900">Selected IDs:</h3>
          <div className="max-h-40 overflow-y-auto bg-gray-50 rounded-md p-3">
            {selectedIds.map((id, index) => (
              <div
                key={index}
                className="text-sm font-mono text-gray-700 py-1 border-b border-gray-200 last:border-b-0"
              >
                {id}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
