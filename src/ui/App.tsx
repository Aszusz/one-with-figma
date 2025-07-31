import { useState } from 'react';

function App() {
  const [count, setCount] = useState(5);

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCount(Number(event.target.value));
  };

  const handleCreate = () => {
    parent.postMessage(
      {
        pluginMessage: {
          type: 'create-shapes-x',
          count,
        },
      },
      '*',
    );
  };

  const handleCancel = () => {
    parent.postMessage(
      {
        pluginMessage: {
          type: 'cancel',
        },
      },
      '*',
    );
  };

  return (
    <div className="p-6 max-w-sm mx-auto bg-white rounded-xl space-y-4">
      <h2 className="text-2xl font-bold text-gray-900">Rectangle Creator</h2>

      <div className="flex items-center space-x-2">
        <label htmlFor="count" className="text-gray-700 font-medium">
          Count:
        </label>
        <input
          id="count"
          type="number"
          value={count}
          onChange={handleOnChange}
          className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex space-x-3">
        <button
          id="create"
          onClick={handleCreate}
          className="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-150 ease-in-out"
        >
          Create
        </button>
        <button
          id="cancel"
          onClick={handleCancel}
          className="px-4 py-2 bg-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition duration-150 ease-in-out"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default App;
