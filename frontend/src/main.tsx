import React from 'react';
import ReactDOM from 'react-dom/client';
import { SHARED_CONSTANT } from '@saas-forge/shared';

function App() {
  return (
    <div>
      <h1>SaaS Forge Web (TS)</h1>
      <p>Shared Constant: {SHARED_CONSTANT}</p>
    </div>
  );
}

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(<App />);
} else {
  console.error('Failed to find root element');
}
