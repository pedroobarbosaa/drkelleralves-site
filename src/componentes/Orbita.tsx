import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { PROGRAMAS } from '../dados/site'

const VOLTA_MS = 56000 // uma volta completa
const INCLINACAO = 0.05 // quanto o anel "deita" (fração da altura): a frente fica mais baixa, atrás mais alto

/**
 * Os nomes dos programas girando em volta do Dr. Keller, na altura do peito.
 * Só transform e opacity mudam a cada quadro (nada de left/top ou blur), então roda liso.
 * Na metade da frente a palavra fica acima da foto (z 3); na de trás, abaixo (z 1), e o corpo
 * a esconde de verdade. A troca acontece na ponta do anel, onde a palavra já saiu de cima do corpo;
 * ali ela também esmaece um pouco, como quem contorna.
 * Raio e altura vêm das variáveis --rx e --cy (em % do quadro). Pausa no hover; parado com movimento reduzido.
 */
export default function Orbita() {
  const caixa = useRef<HTMLElement>(null)
  const refs = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    const nav = caixa.current
    if (!nav) return
    const els = refs.current.filter((el): el is HTMLAnchorElement => !!el)
    const passo = (Math.PI * 2) / els.length
    let rx = 0
    let cy = 0
    let cx = 0
    let ry = 0

    const medir = () => {
      const est = getComputedStyle(nav)
      const w = nav.clientWidth
      const h = nav.clientHeight
      rx = (w * parseFloat(est.getPropertyValue('--rx'))) / 100
      cy = (h * parseFloat(est.getPropertyValue('--cy'))) / 100
      cx = w / 2
      ry = h * INCLINACAO
    }

    const posicionar = (giro: number) => {
      els.forEach((el, i) => {
        const a = giro + i * passo
        const prof = Math.cos(a) // 1 = de frente, -1 = atrás dele
        const t = (prof + 1) / 2
        const x = cx + Math.sin(a) * rx
        const y = cy + prof * ry
        const escala = 0.7 + 0.3 * t
        const borda = Math.min(1, Math.abs(prof) / 0.18) // esmaece ao contornar a ponta
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${escala.toFixed(3)})`
        el.style.opacity = ((0.4 + 0.6 * t) * (0.35 + 0.65 * borda)).toFixed(3)
        el.style.zIndex = prof > 0 ? '3' : '1'
      })
    }

    medir()
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let giro = 0.5
    posicionar(giro)

    const ro = new ResizeObserver(() => {
      medir()
      posicionar(giro)
    })
    ro.observe(nav)
    if (reduzido) return () => ro.disconnect()

    let pausado = false
    let visivel = true
    let ultimo = performance.now()
    let frame = 0
    const loop = (agora: number) => {
      const dt = Math.min(agora - ultimo, 50)
      ultimo = agora
      if (!pausado && visivel) {
        giro += (dt / VOLTA_MS) * Math.PI * 2
        posicionar(giro)
      }
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)

    const pausar = () => (pausado = true)
    const seguir = () => (pausado = false)
    els.forEach((el) => {
      el.addEventListener('pointerenter', pausar)
      el.addEventListener('pointerleave', seguir)
      el.addEventListener('focus', pausar)
      el.addEventListener('blur', seguir)
    })
    const io = new IntersectionObserver(([e]) => (visivel = e.isIntersecting))
    io.observe(nav)

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      io.disconnect()
      els.forEach((el) => {
        el.removeEventListener('pointerenter', pausar)
        el.removeEventListener('pointerleave', seguir)
        el.removeEventListener('focus', pausar)
        el.removeEventListener('blur', seguir)
      })
    }
  }, [])

  return (
    <nav
      ref={caixa}
      aria-label="Programas"
      className="pointer-events-none absolute inset-0 [--cy:72%] [--rx:34] sm:[--rx:36] lg:[--cy:77%] lg:[--rx:23]"
    >
      {PROGRAMAS.map((p, i) => (
        <Link
          key={p.slug}
          to={p.slug}
          ref={(el) => {
            refs.current[i] = el
          }}
          className="pointer-events-auto absolute left-0 top-0 whitespace-nowrap font-serif text-[22px] leading-none text-marfim opacity-0 transition-colors will-change-transform hover:text-salvia sm:text-[32px] lg:text-[34px]"
        >
          {p.nome}
        </Link>
      ))}
    </nav>
  )
}
