
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import LoadingOverlay from './components/common/LoadingOverlay.tsx'

const root = createRoot(document.getElementById("root")!);
root.render(
  <>
    <LoadingOverlay />
    <App />
  </>
);
