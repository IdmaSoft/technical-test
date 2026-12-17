import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { App } from './app/app';
import { createStore } from './app/store';
import './shared/styles/global.css';

const root = document.getElementById('root');
if (!root) {
  throw new Error('The root element is missing');
}

createRoot(root).render(
  <StrictMode>
    <Provider store={createStore()}>
      <App />
    </Provider>
  </StrictMode>,
);
