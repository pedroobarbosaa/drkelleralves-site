import { useEffect, useRef, useState } from 'react'
import { NUMEROS } from '../dados/site'
import { Revelar } from './ui'

const fmt = (n: number) => n.toLocaleString('pt-BR')

/** Conta de 0 ao valor quando entra na tela, uma vez. No HTML do build já vem o valor final. */
function Contador({ valor, sufixo }: { valor: number; sufixo: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [atual, setAtual] = useState(valor)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setAtual(0)
    let frame = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const dur = 1800
        const passo = (t: number) => {
          const p = Math.min(1, (t - t0) / dur)
          const suave = 1 - Math.pow(1 - p, 4)
          setAtual(Math.round(valor * suave))
          if (p < 1) frame = requestAnimationFrame(passo)
        }
        frame = requestAnimationFrame(passo)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [valor])

  return (
    <span ref={ref}>
      {fmt(atual)}
      <span className="text-salvia">{sufixo}</span>
    </span>
  )
}

export default function Numeros() {
  return (
    <dl className="grid grid-cols-3 gap-4 sm:gap-6">
      {NUMEROS.map((n, i) => (
        <Revelar key={n.rotulo} atraso={i * 120} className="border-t border-white/12 pt-4 sm:pt-6">
          <dd className="num text-[26px] text-marfim sm:text-6xl md:text-7xl">
            <Contador valor={n.valor} sufixo={n.sufixo} />
          </dd>
          <dt className="mt-2 max-w-[22ch] text-[12px] leading-snug text-marfim/60 sm:mt-3 sm:text-[15px]">{n.rotulo}</dt>
        </Revelar>
      ))}
    </dl>
  )
}
