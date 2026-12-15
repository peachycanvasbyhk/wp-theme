import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const mountEl = document.getElementById('peachy-canvas-app') || document.getElementById('root');
if (mountEl) {
  createRoot(mountEl).render(<App />);
}
