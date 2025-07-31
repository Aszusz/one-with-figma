import { useState } from 'react';
import './App.css';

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
    <>
      <h2>Rectangle Creator X</h2>
      <p>
        Count:{' '}
        <input
          id="count"
          type="number"
          value={count}
          onChange={handleOnChange}
        />
      </p>
      <button id="create" onClick={handleCreate}>
        Create
      </button>
      <button id="cancel" onClick={handleCancel}>
        Cancel
      </button>
    </>
  );
}

export default App;
