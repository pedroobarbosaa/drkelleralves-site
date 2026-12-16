import { TRAJETORIA, WHATS_CLINICA, whats } from '../dados/site'
import Sinapse from '../componentes/Sinapse'
import { SinapsesConhecimento } from '../componentes/Secoes'
import RedeNeural from '../componentes/RedeNeural'
import { Foto, IconeWhats, Revelar, Rotulo, atraso } from '../componentes/ui'

export default function DrKeller() {
  return (
    <>
      <section className="escuro grao relative isolate overflow-hidden bg-noite-950 text-marfim">
        <div className="absolute inset-x-0 top-0 h-[62svh] md:inset-y-0 md:h-auto">
          <Foto
            src="/img/keller-perfil-cerebro"
            alt="Dr. Keller Alves de perfil, com a ilustração de um cérebro"
            prioridade
            sizes="100vw"
            className="h-full w-full object-cover object-[82%_center] opacity-80"
          />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-noite-950 via-noite-950/55 to-transparent md:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-noite-950 via-transparent to-transparent" />
        </div>
        <RedeNeural densidade={0.4} className="opacity-50" />
        <div className="relative mx-auto flex max-w-[1320px] flex-col justify-end px-5 pb-16 pt-[54svh] md:min-h-[92svh] md:px-8 md:pb-28 md:pt-36">
          <h1 className="entrada max-w-[13ch] text-[40px] sm:text-6xl md:text-7xl lg:text-[96px]" style={atraso(220)}>
            Neurocirurgião, esposo, pai e <em className="text-salvia">profissional</em>
          </h1>
          <p className="entrada mt-7 max-w-[48ch] text-base md:text-lg text-marfim/72" style={atraso(380)}>
            Nascido em Três Pontas/MG, filho de servidor público, passou a maior parte da vida acadêmica em Uberlândia/MG.
          </p>
        </div>
      </section>

      <section className="bg-marfim py-16 md:py-32">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 md:px-8 lg:grid-cols-12">
          <Revelar className="lg:col-span-4">
            <Rotulo className="text-salvia-700">Quem é</Rotulo>
            <p className="mt-5 font-serif text-4xl italic leading-tight text-salvia-700">Ele vive a vida que promove.</p>
          </Revelar>
          <Revelar atraso={120} className="texto font-serif text-[22px] leading-relaxed lg:col-span-7 lg:col-start-6">
            <p>
              Apaixonado por viagem e esportes, casado e pai de dois filhos adolescentes, o Dr. Keller se dedica a uma rotina rigorosa de exercícios físicos,
              estudos ininterruptos e alimentação equilibrada.
            </p>
            <p>
              Ele mantém um estilo saudável em todas as áreas, pois reconhece os benefícios dessas práticas não apenas para si mesmo, mas também para seus
              pacientes.
            </p>
          </Revelar>
        </div>
      </section>

      <section className="bg-papel py-16 md:py-36">
        <div className="mx-auto max-w-[1320px] px-5 md:px-8">
          <Revelar>
            <Rotulo className="text-salvia-700">Trajetória</Rotulo>
            <h2 className="mt-5 text-4xl md:text-6xl lg:text-7xl">
              Mais de 30 anos <em className="text-salvia-700">dedicados ao cérebro</em>
            </h2>
          </Revelar>
          <ol className="relative mt-16 md:ml-[26%]">
            <Sinapse d="M0 0 L0 100" className="left-[5px] top-2 h-[calc(100%-16px)] w-1" cor="var(--color-salvia-700)" />
            {TRAJETORIA.map((t, i) => (
              <Revelar as="li" key={t.ano + t.titulo} atraso={(i % 3) * 80} className="relative grid gap-2 pb-12 pl-10 last:pb-0 md:grid-cols-[160px_1fr] md:gap-8">
                <span className="absolute left-0 top-2 size-3 rounded-full border-2 border-salvia-700 bg-papel" />
                <p className="rotulo pt-1.5 text-salvia-700">{t.ano}</p>
                <div>
                  <h3 className="text-3xl">{t.titulo}</h3>
                  <p className="texto mt-2">{t.texto}</p>
                </div>
              </Revelar>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-marfim py-16 md:py-32">
        <div className="mx-auto grid max-w-[1320px] gap-6 px-5 md:px-8 lg:grid-cols-2">
          <Revelar className="rounded-[28px] border border-tinta/10 bg-papel p-8 md:p-10">
            <Rotulo className="text-salvia-700">Formação complementar</Rotulo>
            <ul className="mt-6 space-y-4 font-serif text-2xl md:text-3xl">
              <li>Pós-graduação em Psiquiatria</li>
              <li>Pós-graduação em Medicina Tradicional Chinesa (Acupuntura)</li>
            </ul>
          </Revelar>
          <Revelar atraso={120} className="escuro relative overflow-hidden rounded-[28px] bg-noite-950 p-8 text-marfim md:p-10">
            <img src="/img/cajal-cortex-salvia.png" alt="" aria-hidden="true" className="pointer-events-none absolute -right-10 -top-6 w-64 opacity-15" />
            <Rotulo className="text-salvia">Ensino</Rotulo>
            <p className="relative mt-6 font-serif text-2xl md:text-3xl leading-tight">
              Neurociências: <em className="text-salvia">Explorando o Cérebro</em>
            </p>
            <p className="relative mt-4 text-marfim/68">
              Curso criado e ministrado pelo Dr. Keller em Brasília e Minas Gerais, que integra neurociência básica, neuroanatomia e neurofisiologia em uma
              abordagem inovadora. Mais de 3 mil alunos.
            </p>
          </Revelar>
        </div>
        <Revelar className="mx-auto mt-14 max-w-[1320px] px-5 md:px-8">
          <a href={whats(WHATS_CLINICA)} target="_blank" rel="noopener" className="btn btn-noite">
            <IconeWhats className="size-4" /> Falar com a equipe
          </a>
        </Revelar>
      </section>

      <SinapsesConhecimento />
    </>
  )
}
