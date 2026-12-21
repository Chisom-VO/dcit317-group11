import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { LowBandwidthProvider } from './context/LowBandwidthContext.jsx'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <LowBandwidthProvider>
          <App />
        </LowBandwidthProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
