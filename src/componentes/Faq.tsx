import { useState } from 'react'
import { Mais, Revelar, Rotulo } from './ui'

export default function Faq({ itens }: { itens: { pergunta: string; resposta: string }[] }) {
  const [aberto, setAberto] = useState<number | null>(0)
  return (
    <section className="bg-papel py-16 md:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 md:px-8 lg:grid-cols-12">
        <Revelar className="lg:col-span-4">
          <Rotulo className="text-salvia-700">Perguntas frequentes</Rotulo>
          <h2 className="mt-5 text-4xl md:text-6xl">
            Ficou <em>alguma dúvida?</em>
          </h2>
        </Revelar>
        <ul className="lg:col-span-8">
          {itens.map((f, i) => {
            const ativo = aberto === i
            return (
              <li key={f.pergunta} className="border-t border-tinta/12 last:border-b">
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={ativo}
                  onClick={() => setAberto(ativo ? null : i)}
                >
                  <span className="font-serif text-xl md:text-2xl leading-snug">{f.pergunta}</span>
                  <span className={ativo ? 'text-salvia-700' : 'text-tinta/40'}>
                    <Mais aberto={ativo} />
                  </span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: ativo ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <p className="texto pb-7">{f.resposta}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
