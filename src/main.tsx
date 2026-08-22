import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ENV_BRAND_COLOR } from './lib/config'
import { applyBrandColor, resolveBrandColor } from './lib/theme'
import './index.css'

applyBrandColor(resolveBrandColor(null, ENV_BRAND_COLOR))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
