import { useEffect } from 'react'

/** Scroll suave com Lenis, carregado depois da pintura. Fora no toque e no movimento reduzido
 *  (no case Erycson o loop do Lenis piorou o INP no celular). Lembrete: nada de scroll-behavior smooth no CSS. */
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    let cancelado = false
    let frame = 0
    let destruir = () => {}
    const iniciar = async () => {
      const { default: Lenis } = await import('lenis')
      if (cancelado) return
      const lenis = new Lenis()
      const loop = (t: number) => {
        lenis.raf(t)
        frame = requestAnimationFrame(loop)
      }
      frame = requestAnimationFrame(loop)
      destruir = () => {
        cancelAnimationFrame(frame)
        lenis.destroy()
      }
    }
    const id = window.setTimeout(iniciar, 400)
    return () => {
      cancelado = true
      window.clearTimeout(id)
      destruir()
    }
  }, [])
}

/** Revela os [data-revelar] ao entrar na tela. O estado escondido só existe com html.js. */
export function useRevelar(chave: string) {
  useEffect(() => {
    const alvos = document.querySelectorAll<HTMLElement>('[data-revelar]:not(.revelado)')
    if (!('IntersectionObserver' in window)) {
      alvos.forEach((el) => el.classList.add('revelado'))
      return
    }
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add('revelado')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    alvos.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [chave])
}

/** Volta ao topo ao trocar de página (o Router não faz isso sozinho). */
export function useTopoAoNavegar(rota: string) {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [rota])
}
