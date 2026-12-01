import { createRoot } from 'react-dom/client';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';

import './index.css';

function showFatalFallback(container: HTMLElement): void {
  const fallback = document.createElement('main');
  fallback.lang = 'es';
  fallback.style.cssText =
    'min-height:100vh;display:grid;place-items:center;padding:24px;background:#f7f5ed;color:#213d39;font-family:Arial,sans-serif;text-align:center';

  const content = document.createElement('section');
  content.style.maxWidth = '480px';

  const logo = document.createElement('img');
  logo.src = '/logo.svg';
  logo.alt = 'MEDICAREM';
  logo.width = 56;
  logo.height = 56;
  logo.style.margin = '0 auto 20px';

  const title = document.createElement('h1');
  title.textContent = 'No pudimos cargar MEDICAREM';

  const message = document.createElement('p');
  message.textContent =
    'Ocurrió un problema inesperado. Recarga la página para volver a intentarlo.';

  content.append(logo, title, message);
  fallback.append(content);
  container.replaceChildren(fallback);
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  showFatalFallback(document.body);
} else {
  createRoot(rootElement, {
    // Keep errors inside the app fallback instead of triggering a dev overlay.
    onCaughtError: (error, errorInfo) => {
      console.error(error, errorInfo.componentStack);
    },
    onUncaughtError: (error) => {
      console.error('Uncaught MEDICAREM render error:', error);
      showFatalFallback(rootElement);
    },
  }).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>,
  );
}
