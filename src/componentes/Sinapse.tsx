import { useRef } from 'react'
import type React from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'

/**
 * Elemento assinatura: uma linha fina com nós, desenhada conforme a rolagem.
 * `d` é o caminho no viewBox 0 0 100 100 (esticado ao container); `nos` são os pontos onde acendem os nós.
 */
export default function Sinapse({
  d,
  nos = [],
  className = '',
  cor = 'var(--color-salvia)',
  espessura = 1.2,
}: {
  d: string
  nos?: [number, number][]
  className?: string
  cor?: string
  espessura?: number
}) {
  const ref = useRef<SVGSVGElement>(null)
  const { scrollYProgress } = useScroll({ target: ref as unknown as React.RefObject<HTMLElement>, offset: ['start 85%', 'end 45%'] })
  const progresso = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.4 })
  const opacidadeNo = useTransform(progresso, [0, 0.15], [0, 1])

  return (
    <svg
      ref={ref}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute overflow-visible ${className}`}
    >
      <motion.path
        d={d}
        fill="none"
        stroke={cor}
        strokeWidth={espessura}
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        style={{ pathLength: progresso }}
      />
      {nos.map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r={0.9} fill={cor} style={{ opacity: opacidadeNo }} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}
