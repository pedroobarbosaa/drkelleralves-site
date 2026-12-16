import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { MotionConfig } from 'motion/react'
import { aplicarHead } from './lib/head'
import { useLenis, useRevelar, useTopoAoNavegar } from './lib/efeitos'
import { CURSOS } from './dados/cursos'
import Nav from './componentes/Nav'
import Rodape from './componentes/Rodape'
import BotaoWhats from './componentes/BotaoWhats'
import Inicio from './paginas/Inicio'
import DrKeller from './paginas/DrKeller'
import Remind from './paginas/Remind'
import Curso from './paginas/Curso'
import Contato from './paginas/Contato'
import Privacidade from './paginas/Privacidade'
import NaoEncontrada from './paginas/NaoEncontrada'
import { WHATS_CLINICA, WHATS_REMIND } from './dados/site'

export default function App() {
  const { pathname } = useLocation()
  useLenis()
  useRevelar(pathname)
  useTopoAoNavegar(pathname)

  useEffect(() => {
    aplicarHead(pathname)
  }, [pathname])

  // O botão flutuante segue o número de cada página do site antigo.
  const numero = pathname === '/remind' || pathname === '/contato' ? WHATS_REMIND : WHATS_CLINICA

  return (
    <MotionConfig reducedMotion="user">
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Nav />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/dr-keller" element={<DrKeller />} />
          <Route path="/remind" element={<Remind />} />
          {CURSOS.map((c) => (
            <Route key={c.rota} path={c.rota} element={<Curso curso={c} />} />
          ))}
          <Route path="/contato" element={<Contato />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
      <BotaoWhats numero={numero} />
    </MotionConfig>
  )
}
