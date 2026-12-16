import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { PROGRAMAS, WHATS_CLINICA, whats } from '../dados/site'
import { IconeWhats } from './ui'

const LINKS = [
  { to: '/', rotulo: 'Início' },
  { to: '/dr-keller', rotulo: 'Dr. Keller' },
]

export default function Nav() {
  const { pathname } = useLocation()
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => setAberto(false), [pathname])

  const item = ({ isActive }: { isActive: boolean }) =>
    `transition-colors hover:text-marfim ${isActive ? 'text-marfim' : 'text-marfim/65'}`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
        rolou || aberto ? 'border-b border-white/8 bg-noite-950/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-[1320px] items-center justify-between px-5 md:px-8" aria-label="Principal">
        <Link to="/" className="shrink-0" aria-label="Dr. Keller Alves, início">
          <img src="/img/logo.png" alt="Dr. Keller Alves, neurocirurgião, CRM 8550-DF" width={183} height={58} className="h-10 w-auto md:h-11" />
        </Link>

        <div className="hidden items-center gap-8 text-[15px] lg:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end className={item}>
              {l.rotulo}
            </NavLink>
          ))}
          <div className="group relative">
            <button className="flex items-center gap-1.5 text-marfim/65 transition-colors hover:text-marfim" aria-haspopup="true">
              Programas
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                <path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" fill="none" strokeWidth="1.4" />
              </svg>
            </button>
            <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-2xl border border-white/10 bg-noite-900/95 p-2 backdrop-blur-xl">
                {PROGRAMAS.map((p) => (
                  <li key={p.slug}>
                    <Link to={p.slug} className="block rounded-xl px-4 py-3 transition-colors hover:bg-white/5">
                      <span className="block font-serif text-xl text-marfim">{p.nome}</span>
                      <span className="rotulo text-[10.5px] text-salvia">{p.tipo}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <NavLink to="/contato" className={item}>
            Contato
          </NavLink>
          <a href={whats(WHATS_CLINICA)} target="_blank" rel="noopener" className="btn btn-salvia !py-3">
            <IconeWhats className="size-4" /> WhatsApp
          </a>
        </div>

        <button
          className="flex size-11 items-center justify-center rounded-full border border-white/15 text-marfim lg:hidden"
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          aria-controls="menu-movel"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
        >
          <span className="relative block h-3 w-4">
            <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${aberto ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${aberto ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </nav>

      {aberto && (
        <div id="menu-movel" className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-white/8 px-5 pb-8 pt-4 lg:hidden">
          <ul className="space-y-1">
            {[...LINKS, ...PROGRAMAS.map((p) => ({ to: p.slug, rotulo: p.nome })), { to: '/contato', rotulo: 'Contato' }].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="block py-2.5 font-serif text-3xl text-marfim">
                  {l.rotulo}
                </Link>
              </li>
            ))}
          </ul>
          <a href={whats(WHATS_CLINICA)} target="_blank" rel="noopener" className="btn btn-salvia mt-6 w-full justify-center">
            <IconeWhats className="size-4" /> Falar no WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
