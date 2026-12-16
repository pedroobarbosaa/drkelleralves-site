import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router'
import { BIO_CURTA, GRUPO_SINAPSES, MARCOS, WHATS_REMIND, whats } from '../dados/site'
import RedeNeural from './RedeNeural'
import Sinapse from './Sinapse'
import { Foto, IconeWhats, Revelar, Rotulo, Seta, atraso } from './ui'

/** Hero escuro das páginas internas: foto à direita, texto à esquerda, dissolvendo para o marfim. */
export function HeroInterno({
  titulo,
  destaque,
  sub,
  imagem,
  alt,
  acoes,
  ilustracao,
  posicao = 'center',
  posicaoCelular,
  tratamento = false,
}: {
  titulo: string
  destaque: string
  sub: string
  imagem: string
  alt: string
  acoes: ReactNode
  ilustracao?: string
  /** object-position da foto (no celular ela fica no topo, acima do texto). */
  posicao?: string
  /** object-position só no celular, quando o recorte do desktop corta o rosto. */
  posicaoCelular?: string
  /** Tinge a foto com o sálvia e liga a rede de neurônios por cima, para casar com o resto do site. */
  tratamento?: boolean
}) {
  return (
    <section className="escuro grao relative isolate overflow-hidden bg-noite-950 text-marfim">
      <div className="absolute right-0 top-0 h-[58svh] w-full md:inset-y-0 md:h-auto md:w-[58%]">
        <Foto
            src={imagem}
            alt={alt}
            prioridade
            sizes="(max-width: 768px) 100vw, 60vw"
            className={`h-full w-full object-cover md:![object-position:var(--pos)] ${tratamento ? 'opacity-90 [filter:saturate(0.55)_contrast(1.08)]' : 'opacity-75 md:opacity-80'}`}
            style={
              { '--pos': posicao, '--pos-cel': posicaoCelular ?? posicao, objectPosition: 'var(--pos-cel)' } as CSSProperties
            }
          />
        {tratamento && (
          <>
            {/* tinge de sálvia (cor do logo) e escurece as bordas */}
            <div className="absolute inset-0 bg-salvia opacity-[0.22] mix-blend-color" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_62%_40%,transparent_35%,rgba(11,15,17,0.75)_100%)]" />
          </>
        )}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-noite-950 via-noite-950/70 to-noite-950/10 md:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-noite-950 via-transparent to-noite-950/50" />
      </div>
      <RedeNeural densidade={0.5} className="opacity-60" />
      {ilustracao && (
        <img
          src={ilustracao}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 bottom-0 hidden w-[340px] opacity-[0.13] md:block"
        />
      )}
      <div className="relative mx-auto flex max-w-[1320px] flex-col justify-end px-5 pb-16 pt-[44svh] md:min-h-[92svh] md:px-8 md:pb-28 md:pt-36">
        <h1 className="entrada max-w-[15ch] text-[38px] sm:text-6xl md:text-7xl lg:text-[88px]" style={atraso(220)}>
          {titulo} <em className="text-salvia">{destaque}</em>
        </h1>
        <p className="entrada mt-7 max-w-[46ch] text-base md:text-lg text-marfim/72" style={atraso(380)}>
          {sub}
        </p>
        <div className="entrada mt-10 flex flex-wrap items-center gap-4" style={atraso(520)}>
          {acoes}
        </div>
      </div>
    </section>
  )
}

/** "Quem é": retrato da biblioteca, bio curta e marcos. Repete nas páginas de programa. */
export function QuemE({ completo = false }: { completo?: boolean }) {
  return (
    <section className="relative overflow-hidden bg-papel py-16 md:py-36">
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-20">
        <Revelar className="relative lg:col-span-5">
          <div className="relative overflow-hidden rounded-[28px] bg-noite-950">
            <img
              src="/img/keller-biblioteca.webp"
              alt="Dr. Keller Alves em sua biblioteca"
              loading="lazy"
              width={1000}
              height={1510}
              className="foto aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <img
            src="/img/cajal-neuronios-tinta.png"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute -bottom-10 -right-8 w-40 opacity-25 md:w-52"
          />
        </Revelar>
        <div className="relative lg:col-span-7">
          <Revelar>
            <Rotulo className="text-salvia-700">O médico</Rotulo>
            <h2 className="mt-5 text-4xl md:text-6xl lg:text-7xl">
              Neurocirurgião, esposo, pai e <em className="text-salvia-700">profissional</em>
            </h2>
          </Revelar>
          <Revelar atraso={120} className="texto mt-8 text-base md:text-lg">
            {BIO_CURTA.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Revelar>
          <Revelar atraso={200}>
            <p className="mt-8 font-serif text-2xl md:text-3xl italic leading-snug text-tinta">
              Ele vive a vida que promove.
            </p>
          </Revelar>
          <ul className="relative mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
            <Sinapse d="M0 1 L100 1" nos={[[0, 1], [33, 1], [66, 1], [100, 1]]} className="left-0 top-0 h-2 w-full" cor="var(--color-salvia-700)" />
            {MARCOS.map((m, i) => (
              <Revelar as="li" key={m.ano} atraso={i * 90} className="pt-6">
                <p className="num text-3xl text-salvia-700">{m.ano}</p>
                <p className="mt-1 text-[15px] leading-snug text-tinta-2">{m.texto}</p>
              </Revelar>
            ))}
          </ul>
          {!completo && (
            <Revelar atraso={300} className="mt-12">
              <Link to="/dr-keller" className="link-seta text-tinta hover:text-salvia-700">
                Conhecer a trajetória <Seta />
              </Link>
            </Revelar>
          )}
        </div>
      </div>
    </section>
  )
}

/** Grupo de WhatsApp "Sinapses do Conhecimento" + palestras. */
export function SinapsesConhecimento({ palestras = true }: { palestras?: boolean }) {
  return (
    <section className="escuro grao relative isolate overflow-hidden bg-noite-950 py-24 text-marfim md:py-32">
      <RedeNeural densidade={0.7} className="opacity-70" />
      <div className="relative mx-auto grid max-w-[1320px] gap-12 px-5 md:px-8 lg:grid-cols-12">
        <Revelar className="lg:col-span-7">
          <Rotulo className="text-salvia">Grupo no WhatsApp</Rotulo>
          <h2 className="mt-5 text-4xl md:text-6xl lg:text-7xl">
            Faça parte do <em className="text-salvia">Sinapses do Conhecimento</em>
          </h2>
          <p className="texto mt-7 text-base md:text-lg">
            O grupo de WhatsApp do Dr. Keller, com conteúdos exclusivos sobre cérebro, sono, alimentação e exercício.
          </p>
          <a href={GRUPO_SINAPSES} target="_blank" rel="noopener" className="btn btn-salvia mt-9">
            <IconeWhats className="size-4" /> Entrar no grupo
          </a>
        </Revelar>
        {palestras && (
          <Revelar atraso={150} className="self-end lg:col-span-4 lg:col-start-9">
            <div className="rounded-[24px] border border-white/10 bg-noite-900 p-7">
              <Rotulo className="text-marfim/50">Palestras e cursos</Rotulo>
              <p className="mt-4 font-serif text-2xl md:text-3xl leading-tight">Para empresas, eventos e instituições.</p>
              <p className="mt-3 text-[15px] text-marfim/60">
                Neurociência aplicada a performance, sono, memória e longevidade, com a experiência de quem ensinou mais de 3 mil alunos.
              </p>
              <a
                href={whats(WHATS_REMIND, 'Olá, gostaria de falar sobre uma palestra ou curso com o Dr. Keller.')}
                target="_blank"
                rel="noopener"
                className="link-seta mt-6 text-salvia"
              >
                Falar sobre palestras <Seta />
              </a>
            </div>
          </Revelar>
        )}
      </div>
    </section>
  )
}
