import { Link } from 'react-router'
import { PILARES, PROGRAMAS, WHATS_CLINICA, whats } from '../dados/site'
import Numeros from '../componentes/Numeros'
import Orbita from '../componentes/Orbita'
import RedeNeural from '../componentes/RedeNeural'
import Sinapse from '../componentes/Sinapse'
import { QuemE, SinapsesConhecimento } from '../componentes/Secoes'
import { Foto, IconeWhats, Revelar, Rotulo, Seta, atraso } from '../componentes/ui'

function Hero() {
  return (
    <section className="escuro grao relative isolate overflow-hidden bg-noite-950 text-marfim">
      <RedeNeural />
      {/* halo atrás do retrato */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[38%] -z-0 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(169,199,154,0.16),transparent_62%)]"
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col px-5 pt-28 md:px-8 lg:block lg:pt-0">
        {/* Nome gigante, acima do retrato (nada cobre o nome) */}
        <p
          aria-hidden="true"
          className="entrada pointer-events-none z-0 select-none whitespace-nowrap text-center font-serif leading-[0.82] tracking-[-0.045em] text-marfim/[0.92] text-[19vw] lg:absolute lg:inset-x-0 lg:top-[12%] lg:text-[min(14vw,24svh)]"
          style={atraso(150)}
        >
          Keller <em className="text-salvia">Alves</em>
        </p>

        {/* Retrato + órbita */}
        <div className="relative z-10 mx-auto mt-4 h-[58svh] w-full max-w-[520px] lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:h-[80svh] lg:max-w-none">
          <img
            src="/img/keller-retrato.webp"
            srcSet="/img/keller-retrato-sm.webp 640w, /img/keller-retrato.webp 1100w"
            sizes="(max-width: 1024px) 90vw, 40vw"
            alt="Dr. Keller Alves, neurocirurgião, de braços cruzados"
            fetchPriority="high"
            width={1100}
            height={1451}
            className="entrada absolute bottom-0 left-1/2 z-[2] h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_88%,transparent_100%)]"
            style={atraso(300)}
          />
          <Orbita />
        </div>

        {/* Texto */}
        <div className="relative z-30 pb-16 pt-10 lg:absolute lg:left-8 lg:top-[48%] lg:max-w-[400px] lg:p-0 xl:left-12">
          <h1 className="entrada text-[34px] leading-[1.08] md:text-[40px]" style={atraso(550)}>
            Explore novas técnicas de otimização cognitiva para <em className="text-salvia">aprimorar sua mente</em>
          </h1>
          <p className="entrada mt-5 text-[16px] text-marfim/68" style={atraso(650)}>
            Métodos para elevar o desempenho cognitivo e maximizar seu potencial mental com o Protocolo de Otimização Cognitiva.
          </p>
          <div className="entrada mt-7 flex flex-wrap items-center gap-3" style={atraso(750)}>
            <a href="#programas" className="btn btn-salvia">
              Conhecer os programas <Seta />
            </a>
            <a href={whats(WHATS_CLINICA)} target="_blank" rel="noopener" className="btn btn-linha text-marfim/85">
              <IconeWhats className="size-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="entrada absolute right-8 top-[52%] z-30 hidden max-w-[260px] text-right xl:right-12 xl:block" style={atraso(800)}>
          <p className="rotulo text-marfim/45">Medicina para a Vida</p>
          <p className="mt-3 font-serif text-xl md:text-2xl leading-snug text-marfim/85">
            Sono, alimentação, exercício e emoções: o cérebro <em className="text-salvia">inteiro</em> em cuidado.
          </p>
        </div>
      </div>
    </section>
  )
}

function Abordagem() {
  return (
    <section className="relative overflow-hidden bg-marfim py-16 md:py-36">
      <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Revelar>
            <Rotulo className="text-salvia-700">A abordagem</Rotulo>
            <h2 className="mt-5 text-5xl md:text-7xl lg:text-[96px]">
              Medicina <em className="text-salvia-700">para a Vida</em>
            </h2>
          </Revelar>
          <Revelar atraso={120} className="texto mt-9 text-base md:text-lg">
            <p>
              Ao longo de mais de 30 anos de prática médica, o Dr. Keller Alves atendeu mais de 40 mil pacientes, o que lhe deu uma rica experiência clínica
              e um profundo entendimento das mais variadas doenças cerebrais e neurológicas.
            </p>
            <p>
              Dessa experiência nasceu a Medicina para a Vida: uma abordagem integrada, que enfatiza a promoção da saúde e do bem-estar em vez de focar
              apenas no tratamento de doenças, por meio de mudanças viáveis no estilo de vida.
            </p>
            <p>Com a experiência de décadas de prática médica, o Dr. Keller se dedica a capacitar as pessoas a viverem vidas mais saudáveis, plenas e significativas.</p>
          </Revelar>
        </div>

        {/* Os 6 pilares em volta do desenho de neurônios do Cajal */}
        <ul className="grid grid-cols-2 gap-3 md:hidden">
          {PILARES.map((p) => (
            <li key={p} className="border-t border-tinta/15 pt-3">
              <span className="block font-serif text-lg leading-tight">{p}</span>
            </li>
          ))}
        </ul>
        <Revelar atraso={150} className="relative mx-auto hidden aspect-square w-full max-w-[560px] md:block lg:col-span-6">
          <div className="absolute inset-[6%] rounded-full border border-tinta/10" />
          <div className="absolute inset-[24%] rounded-full border border-dashed border-tinta/15" />
          <img
            src="/img/cajal-neuronios-tinta.png"
            alt="Desenho de neurônios de Santiago Ramón y Cajal"
            loading="lazy"
            className="absolute left-1/2 top-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2 opacity-80"
          />
          {PILARES.map((p, i) => {
            const ang = (i / PILARES.length) * Math.PI * 2 - Math.PI / 2
            const x = 50 + Math.cos(ang) * 44
            const y = 50 + Math.sin(ang) * 44
            return (
              <div
                key={p}
                className="absolute w-[150px] -translate-x-1/2 -translate-y-1/2 bg-marfim px-2 py-1 text-center md:w-[170px]"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                  <span className="block font-serif text-[17px] leading-tight md:text-lg">{p}</span>
              </div>
            )
          })}
        </Revelar>
      </div>
    </section>
  )
}

function Programas() {
  const [remind, ...cursos] = PROGRAMAS
  return (
    <section id="programas" className="relative scroll-mt-20 bg-marfim pb-16 md:pb-36">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <Revelar className="flex flex-col justify-between gap-6 border-t border-tinta/12 pt-12 md:flex-row md:items-end">
          <div>
            <Rotulo className="text-salvia-700">Programas</Rotulo>
            <h2 className="mt-5 text-4xl md:text-6xl lg:text-7xl">
              Quatro caminhos, <em className="text-salvia-700">um mesmo cérebro</em>
            </h2>
          </div>
          <p className="texto max-w-[38ch]">Cada programa cuida de um pilar da Medicina para a Vida. Comece pelo que mais pesa no seu dia.</p>
        </Revelar>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <Revelar className="lg:col-span-7 lg:row-span-3">
            <Link
              to={remind.slug}
              className="escuro group relative flex h-full min-h-[520px] flex-col justify-end overflow-hidden rounded-[28px] bg-noite-950 p-8 text-marfim md:p-10"
            >
              <Foto
                src={remind.imagem}
                alt="Dr. Keller Alves de perfil, com a ilustração de um cérebro"
                className="absolute inset-0 h-full w-full object-cover object-right opacity-90 transition-transform duration-[1.4s] ease-[var(--ease-suave)] group-hover:scale-[1.04]"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noite-950 via-noite-950/60 to-transparent" />
              <div className="relative">
                <Rotulo className="text-salvia">{remind.tipo}</Rotulo>
                <h3 className="mt-3 text-5xl md:text-7xl">{remind.nome}</h3>
                <p className="mt-4 max-w-[48ch] text-marfim/72">{remind.resumo}</p>
                <span className="link-seta mt-7 text-salvia">
                  Saiba mais <Seta />
                </span>
              </div>
            </Link>
          </Revelar>
          {cursos.map((c, i) => (
            <Revelar key={c.slug} atraso={i * 100} className="lg:col-span-5">
              <Link to={c.slug} className="group flex gap-5 rounded-[24px] border border-tinta/10 bg-papel p-4 transition-colors hover:border-salvia-700/40 md:p-5">
                <div className="relative w-28 shrink-0 overflow-hidden rounded-2xl bg-noite-950 md:w-36">
                  <Foto src={c.imagem} alt="" sizes="160px" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="py-1">
                  <Rotulo className="text-salvia-700">{c.tipo}</Rotulo>
                  <h3 className="mt-2 text-3xl md:text-4xl">{c.nome}</h3>
                  <p className="mt-2 text-[15px] leading-snug text-tinta-2">{c.resumo}</p>
                  <span className="link-seta mt-3 text-sm text-tinta group-hover:text-salvia-700">
                    Saiba mais <Seta className="size-3.5" />
                  </span>
                </div>
              </Link>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Inicio() {
  return (
    <>
      <Hero />
      <section className="escuro grao relative bg-noite-950 text-marfim">
        <div className="relative mx-auto max-w-[1320px] px-5 pb-14 pt-6 md:px-8 md:pb-28">
          <Sinapse d="M0 0 C 30 0, 40 100, 100 100" className="left-0 top-0 hidden h-6 w-full opacity-40 md:block" />
          <Numeros />
        </div>
      </section>
      <Abordagem />
      <Programas />
      <QuemE />
      <SinapsesConhecimento />
    </>
  )
}
