import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { SlipProvider } from './context/SlipContext.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SlipProvider>
          <App />
        </SlipProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
