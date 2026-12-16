import type { CSSProperties, ReactNode } from 'react'

/** Foto em WebP com versão -sm para telas pequenas. `src` sem extensão (ex.: /img/sono-vela). */
export function Foto({
  src,
  alt,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  prioridade = false,
  style,
}: {
  src: string
  alt: string
  className?: string
  sizes?: string
  prioridade?: boolean
  style?: CSSProperties
}) {
  return (
    <img
      src={`${src}.webp`}
      srcSet={`${src}-sm.webp 800w, ${src}.webp 1600w`}
      sizes={sizes}
      alt={alt}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : 'auto'}
      decoding="async"
      className={`foto ${className}`}
      style={style}
    />
  )
}

export function Rotulo({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`rotulo ${className}`}>{children}</p>
}

export function Revelar({
  children,
  atraso = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  atraso?: number
  className?: string
  as?: 'div' | 'li' | 'section' | 'article'
}) {
  return (
    <Tag data-revelar className={className} style={{ '--atraso': `${atraso}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}

export function Seta({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconeWhats({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm.01 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.23 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43s.16-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}

export function Mais({ aberto }: { aberto: boolean }) {
  return (
    <span className="relative inline-block size-4 shrink-0" aria-hidden="true">
      <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
      <span
        className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition-transform duration-500"
        style={{ transform: `translateX(-50%) scaleY(${aberto ? 0 : 1})` }}
      />
    </span>
  )
}

/** Atraso da animação de entrada (classe .entrada) ou do revelar. */
export const atraso = (ms: number) => ({ '--atraso': `${ms}ms` }) as CSSProperties
