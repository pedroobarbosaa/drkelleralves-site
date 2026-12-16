import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Foto, Mais } from './ui'

/**
 * Módulos em sanfona com a imagem ao lado trocando junto (ref.: Cue Split Panel, 21st.dev).
 * Todo o texto fica no HTML (o conteúdo fechado só some visualmente).
 */
export default function Sanfona({
  itens,
  imagens,
}: {
  itens: { titulo: string; texto: string }[]
  imagens: string[]
}) {
  const [ativo, setAtivo] = useState(0)
  const imagem = imagens[ativo % imagens.length]

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <ol className="lg:col-span-7">
        {itens.map((m, i) => {
          const aberto = ativo === i
          return (
            <li key={m.titulo} className="border-t border-tinta/12 last:border-b">
              <button
                className="flex w-full items-center gap-5 py-5 text-left md:py-6"
                aria-expanded={aberto}
                onClick={() => setAtivo(i)}
                onMouseEnter={() => setAtivo(i)}
              >
                <span className="rotulo w-8 shrink-0 text-salvia-700">{String(i + 1).padStart(2, '0')}</span>
                <span className={`flex-1 font-serif text-2xl leading-tight transition-colors md:text-[28px] ${aberto ? 'text-tinta' : 'text-tinta/55'}`}>
                  {m.titulo}
                </span>
                <span className={aberto ? 'text-salvia-700' : 'text-tinta/40'}>
                  <Mais aberto={aberto} />
                </span>
              </button>
              <div
                className="grid transition-[grid-template-rows] duration-500 ease-[var(--ease-suave)]"
                style={{ gridTemplateRows: aberto ? '1fr' : '0fr' }}
              >
                <div className="overflow-hidden">
                  <p className="texto pb-6 pl-13">{m.texto}</p>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
      <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[28px] bg-noite-950 lg:col-span-5 lg:block lg:sticky lg:top-28 lg:self-start">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={imagem}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Foto src={imagem} alt="" className="h-full w-full object-cover opacity-85" sizes="40vw" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noite-950/90 to-transparent p-6">
          <p className="rotulo text-salvia">
            {String(ativo + 1).padStart(2, '0')} / {String(itens.length).padStart(2, '0')}
          </p>
          <p className="mt-2 font-serif text-xl md:text-2xl text-marfim">{itens[ativo].titulo}</p>
        </div>
      </div>
    </div>
  )
}
