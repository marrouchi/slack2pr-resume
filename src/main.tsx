import React from 'react';
import { createRoot } from 'react-dom/client';
import LandingPage from './components/LandingPage';
// Assuming there is some global css or tailwind
// import './index.css';

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <LandingPage />
    </React.StrictMode>
  );
}