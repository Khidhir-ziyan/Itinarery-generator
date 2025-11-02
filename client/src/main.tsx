import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css'; // Penting: memuat CSS Tailwind dan Shadcn/ui

// File ini tetap sederhana, hanya untuk me-render aplikasi
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
