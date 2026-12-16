import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'

/** Usado só no build (scripts/paginas.mjs): renderiza cada rota no Node para o texto vir pronto no HTML. */
export function render(rota: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={rota}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}

export { jsonLd } from './lib/jsonld'
export { PAGINAS, NAO_ENCONTRADA } from './lib/head'
