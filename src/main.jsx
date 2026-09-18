import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import App from './App.jsx'
import ViewportScaler from './components/layout/ViewportScaler.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ViewportScaler>
      <App />
    </ViewportScaler>
  </StrictMode>,
)
