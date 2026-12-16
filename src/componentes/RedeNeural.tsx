import { useEffect, useRef } from 'react'

/**
 * Fundo vivo do hero: nós que derivam devagar e se ligam quando ficam perto, em sálvia
 * de baixa opacidade. Para quando sai da tela ou com movimento reduzido (fica um quadro parado).
 */
export default function RedeNeural({ className = '', densidade = 1 }: { className?: string; densidade?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let nos: { x: number; y: number; vx: number; vy: number; r: number }[] = []
    let frame = 0
    let visivel = true

    const montar = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const qtd = Math.round(Math.min(90, (w * h) / 16000) * densidade)
      nos = Array.from({ length: qtd }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.4 + 0.6,
      }))
    }

    const LIGA = 140
    const desenhar = () => {
      ctx.clearRect(0, 0, w, h)
      for (const n of nos) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < -20) n.x = w + 20
        if (n.x > w + 20) n.x = -20
        if (n.y < -20) n.y = h + 20
        if (n.y > h + 20) n.y = -20
      }
      ctx.lineWidth = 0.6
      for (let i = 0; i < nos.length; i++) {
        const a = nos[i]
        for (let j = i + 1; j < nos.length; j++) {
          const b = nos[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < LIGA) {
            ctx.strokeStyle = `rgba(169,199,154,${0.16 * (1 - d / LIGA)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      for (const n of nos) {
        ctx.fillStyle = 'rgba(169,199,154,0.55)'
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      if (visivel) desenhar()
      frame = requestAnimationFrame(loop)
    }

    montar()
    if (reduzido) desenhar()
    else frame = requestAnimationFrame(loop)

    const io = new IntersectionObserver(([e]) => (visivel = e.isIntersecting))
    io.observe(canvas)
    const ro = new ResizeObserver(() => {
      montar()
      if (reduzido) desenhar()
    })
    ro.observe(canvas)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      ro.disconnect()
    }
  }, [densidade])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
