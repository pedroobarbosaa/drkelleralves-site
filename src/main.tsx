// Liga o estado escondido de [data-revelar] só quando o JS roda.
document.documentElement.classList.add('js')

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import App from './App.tsx'
import './index.css'

const raiz = document.getElementById('root')!

const arvore = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    <Analytics />
    <SpeedInsights />
  </StrictMode>
)

// No build o HTML de cada rota vem pré-renderizado; no dev a raiz está vazia.
if (raiz.hasChildNodes()) hydrateRoot(raiz, arvore)
else createRoot(raiz).render(arvore)
