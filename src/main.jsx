import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { BankeromWipeProvider } from './bankerom/BankeromWipe'
import { readStoredTheme, applySiteThemeToDocument, SiteThemeProvider } from './useSiteTheme'
import { initManualScrollRestoration } from './useScrollRestoration'
import './index.css'
import './portfolio-hybrid.css'
import './responsive.css'

const bootTheme = readStoredTheme()
if (bootTheme) applySiteThemeToDocument(bootTheme)
initManualScrollRestoration()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SiteThemeProvider>
        <BankeromWipeProvider>
          <App />
        </BankeromWipeProvider>
      </SiteThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
