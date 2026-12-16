import type { Curso as TCurso } from '../dados/cursos'
import { PRECO } from '../dados/cursos'
import Faq from '../componentes/Faq'
import Sanfona from '../componentes/Sanfona'
import Sinapse from '../componentes/Sinapse'
import { HeroInterno, QuemE, SinapsesConhecimento } from '../componentes/Secoes'
import { Foto, Revelar, Rotulo, Seta } from '../componentes/ui'

function Matricula({ curso }: { curso: TCurso }) {
  return (
    <section id="inscricao" className="escuro grao relative isolate scroll-mt-20 overflow-hidden bg-noite-950 py-24 text-marfim md:py-32">
      <img src={curso.ilustracao} alt="" aria-hidden="true" className="pointer-events-none absolute -right-16 top-10 w-[420px] opacity-[0.08]" />
      <div className="relative mx-auto grid max-w-[1320px] gap-10 px-5 md:px-8 lg:grid-cols-12">
        <Revelar className="lg:col-span-6">
          <Rotulo className="text-salvia">Matrícula</Rotulo>
          <h2 className="mt-5 text-4xl md:text-6xl lg:text-7xl">
            Comece hoje o <em className="text-salvia">{curso.nome}</em>
          </h2>
          <div className="mt-10 flex gap-5 border-t border-white/10 pt-8">
            <span className="num shrink-0 text-5xl text-salvia">7</span>
            <div>
              <p className="font-serif text-xl md:text-2xl">dias de garantia</p>
              <p className="mt-2 max-w-[44ch] text-[15px] text-marfim/62">
                Acesse o curso por 7 dias e avalie se atende às suas expectativas. Se quiser o dinheiro de volta, basta pedir e fazemos o estorno.
              </p>
            </div>
          </div>
        </Revelar>
        <Revelar atraso={150} className="lg:col-span-5 lg:col-start-8">
          <div className="rounded-[28px] border border-white/10 bg-noite-900 p-8 md:p-10">
            <p className="rotulo text-marfim/50">Curso online · acesso pela Hotmart</p>
            <p className="mt-6 text-marfim/60">Matricule-se por apenas</p>
            <p className="num mt-1 text-7xl text-marfim md:text-8xl">{PRECO.avista}</p>
            <p className="mt-2 text-lg text-salvia">ou {PRECO.parcelas}</p>
            <a href={curso.checkout} target="_blank" rel="noopener" className="btn btn-salvia mt-9 w-full justify-center !py-5 text-base">
              Fazer minha matrícula <Seta />
            </a>
            <p className="mt-4 text-center text-[13px] text-marfim/45">Pagamento seguro pela Hotmart · cartão, Pix, boleto ou PayPal</p>
          </div>
        </Revelar>
      </div>
    </section>
  )
}

export default function Curso({ curso }: { curso: TCurso }) {
  return (
    <>
      <HeroInterno
        titulo={curso.titulo}
        destaque={curso.destaque}
        sub={curso.sub}
        imagem={curso.imagemHero}
        alt=""
        ilustracao={curso.ilustracao}
        acoes={
          <>
            <a href="#inscricao" className="btn btn-salvia">
              {curso.ctaHero} <Seta />
            </a>
            <a href="#programa" className="btn btn-linha text-marfim/85">
              Ver o programa
            </a>
          </>
        }
      />

      {/* Para quem é */}
      <section className="bg-marfim py-16 md:py-32">
        <div className="mx-auto max-w-[1320px] px-5 md:px-8">
          <Revelar>
            <Rotulo className="text-salvia-700">Para quem é</Rotulo>
            <h2 className="mt-5 max-w-[20ch] text-4xl md:text-6xl">{curso.paraQuem.titulo}</h2>
          </Revelar>
          {curso.paraQuem.itens && (
            <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
              {curso.paraQuem.itens.map((it, i) => (
                <Revelar as="li" key={it} atraso={i * 90} className="border-t border-tinta/20 pb-6 pt-6">
                  <p className="font-serif text-xl md:text-2xl leading-snug">{it}</p>
                </Revelar>
              ))}
            </ul>
          )}
          {curso.paraQuem.texto && (
            <Revelar atraso={100} className="texto mt-8 text-lg md:text-xl">
              <p>{curso.paraQuem.texto}</p>
            </Revelar>
          )}
          {curso.publicos && (
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {curso.publicos.map((p, i) => (
                <Revelar key={p.titulo} atraso={i * 90} as="article" className="overflow-hidden rounded-[24px] border border-tinta/10 bg-papel">
                  <div className="relative aspect-[4/3] overflow-hidden bg-noite-950">
                    <Foto src={p.imagem} alt="" sizes="(max-width: 640px) 100vw, 25vw" className="h-full w-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl">{p.titulo}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-tinta-2">{p.texto}</p>
                  </div>
                </Revelar>
              ))}
            </div>
          )}
          {curso.paraQuem.fecho && (
            <Revelar className="mt-10">
              <p className="font-serif text-2xl md:text-3xl italic text-salvia-700">{curso.paraQuem.fecho}</p>
            </Revelar>
          )}
        </div>
      </section>

      {/* A dor */}
      <section className="relative overflow-hidden bg-papel py-16 md:py-36">
        <Sinapse d="M50 0 L50 100" nos={[[50, 0], [50, 100]]} className="left-[6%] top-24 hidden h-[70%] w-4 md:block" cor="var(--color-salvia-700)" />
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 md:px-8 lg:grid-cols-12">
          <Revelar className="lg:col-span-5 lg:col-start-2">
            <Rotulo className="text-salvia-700">Por que agora</Rotulo>
            <h2 className="mt-5 text-4xl md:text-6xl">{curso.dor.titulo}</h2>
          </Revelar>
          <Revelar atraso={120} className="texto font-serif text-[18px] leading-relaxed md:text-[22px] lg:col-span-6">
            {curso.dor.paragrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a href="#inscricao" className="btn btn-noite mt-10 font-sans text-[15px]">
              {curso.dor.cta} <Seta />
            </a>
          </Revelar>
        </div>
      </section>

      {/* Módulos */}
      <section id="programa" className="scroll-mt-20 bg-marfim py-16 md:py-36">
        <div className="mx-auto max-w-[1320px] px-5 md:px-8">
          <Revelar className="mb-14">
            <Rotulo className="text-salvia-700">O programa</Rotulo>
            <h2 className="mt-5 text-4xl md:text-6xl">{curso.modulosTitulo}</h2>
          </Revelar>
          <Sanfona itens={curso.modulos} imagens={curso.modulosImagens} />
        </div>
      </section>

      {curso.beneficios && (
        <section className="bg-papel py-16 md:py-32">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8">
            <Revelar>
              <Rotulo className="text-salvia-700">Benefícios</Rotulo>
              <h2 className="mt-5 max-w-[22ch] text-4xl md:text-6xl">
                Esses são os benefícios de <em className="text-salvia-700">uma boa noite de sono</em>
              </h2>
            </Revelar>
            <ul className="mt-14 grid grid-cols-2 gap-x-6 md:grid-cols-3 lg:grid-cols-4">
              {curso.beneficios.map((b, i) => (
                <Revelar as="li" key={b} atraso={(i % 4) * 70} className="flex items-baseline gap-3 border-t border-tinta/12 py-5">
                  <span className="size-1.5 shrink-0 translate-y-[-3px] rounded-full bg-salvia-700" />
                  <span className="text-[17px] text-tinta">{b}</span>
                </Revelar>
              ))}
            </ul>
          </div>
        </section>
      )}

      {curso.extra && (
        <section className="escuro relative overflow-hidden bg-noite-900 py-24 text-marfim md:py-32">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-5 md:px-8 lg:grid-cols-12">
            <Revelar className="lg:col-span-6">
              <h2 className="text-4xl md:text-6xl">{curso.extra.titulo}</h2>
            </Revelar>
            <Revelar atraso={120} className="texto text-base md:text-lg lg:col-span-5 lg:col-start-8">
              {curso.extra.paragrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <a href="#inscricao" className="btn btn-salvia mt-9">
                {curso.extra.cta} <Seta />
              </a>
            </Revelar>
          </div>
        </section>
      )}

      <Matricula curso={curso} />
      <SinapsesConhecimento palestras={false} />
      <QuemE />
      <Faq itens={curso.faq} />
    </>
  )
}
