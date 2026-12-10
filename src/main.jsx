import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

// In development there is no backend, so start the mock API before the app asks for data.
async function startMockApi() {
  if (!import.meta.env.DEV) return;
  const { worker } = await import('./mocks/browser.js');
  await worker.start({ onUnhandledRequest: 'bypass' });
}

startMockApi()
  .catch((error) => console.error('Mock API did not start:', error))
  .then(() => {
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  });
