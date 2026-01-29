import { StrictMode } from 'react';
import './index.css';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { router } from './services/routerService';
import ContextProvider from './services/contextConfig';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary fallback={<h1>Something went wrong</h1>}>
      <ContextProvider>
        <RouterProvider router={router} />
      </ContextProvider>
    </ErrorBoundary>
  </StrictMode>,
);