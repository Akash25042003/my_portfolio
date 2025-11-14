import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { RouterProvider } from 'react-router-dom';
import path from './routes/path.jsx';

import { ToastProvider } from './context/ToastContext.jsx'; // ⬅️ Add this

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>        
      <RouterProvider router={path} />
    </ToastProvider>
  </StrictMode>
);
