import { createContext, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { createStore } from '../lib/strict-redux/store.ts';
import { initialState } from './state.ts';
import { reducer } from './reducer.ts';
import { messagingMiddleware, windowMessagingContext } from './messaging-md.ts';

const store = createStore({
  initialState,
  reducers: [reducer],
  middleware: [messagingMiddleware(windowMessagingContext)],
});

export const StoreContext = createContext(store);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StoreContext.Provider value={store}>
      <App />
    </StoreContext.Provider>
  </StrictMode>,
);
