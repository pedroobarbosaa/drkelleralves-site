import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { WHATS_REMIND, whats } from '../dados/site'
import Faq from '../componentes/Faq'
import Sinapse from '../componentes/Sinapse'
import { HeroInterno, QuemE, SinapsesConhecimento } from '../componentes/Secoes'
import { Foto, IconeWhats, Revelar, Rotulo, Seta } from '../componentes/ui'

const FASES = [
  {
    idade: '20 a 40 anos',
    titulo: 'Melhora da cognição',
    texto:
      'Para quem busca otimizar concentração, memória e aprendizado, com objetivos como passar em concursos ou impulsionar a carreira profissional.',
    imagem: '/img/fase1-estudo',
  },
  {
    idade: '40 a 75 anos',
    titulo: 'Prevenção do declínio cognitivo',
    texto:
      'Para quem deseja evitar o declínio mental associado à idade, tem histórico familiar de demência ou já percebe sinais precoces de perda de memória.',
    imagem: '/img/fase2-memoria',
  },
  {
    idade: 'Mais de 75 anos',
    titulo: 'Cuidado com o declínio cognitivo',
    texto:
      'Para quem enfrenta dificuldades nas atividades diárias por causa do declínio cognitivo. Mesmo quando os resultados possíveis são limitados, intervir é importante para a qualidade de vida.',
    imagem: '/img/fase3-idoso',
  },
]

const AVALIACOES = [
  'Avaliação nutricional',
  'Composição corporal',
  'Avaliação física',
  'Biomarcadores sanguíneos',
  'Avaliação hormonal',
  'Análise genética',
]

const FAQ = [
  {
    pergunta: 'Qual é o objetivo principal do ReMind?',
    resposta:
      'Otimizar a saúde cognitiva e emocional, prevenindo o declínio cognitivo e reduzindo o risco de demência, especialmente o Alzheimer, com uma abordagem personalizada às necessidades de cada participante.',
  },
  {
    pergunta: 'Quem pode participar?',
    resposta:
      'Pessoas de todas as idades que desejam cuidar da saúde cognitiva e emocional: de adultos jovens que querem aproveitar melhor o potencial de aprendizado a adultos mais velhos que buscam prevenir ou retardar o declínio associado à idade.',
  },
  {
    pergunta: 'Quais são os componentes do programa?',
    resposta:
      'Avaliações nutricional, de composição corporal, física, de biomarcadores sanguíneos, hormonal e genética. Com base nelas, um plano personalizado que pode incluir mudanças na alimentação, exercícios físicos, suplementação, treinamento mental e estratégias de estilo de vida.',
  },
]

const contato = (msg = 'Olá, vim pelo site e quero saber mais sobre o Programa ReMind.') => whats(WHATS_REMIND, msg)

function Fases() {
  const [ativa, setAtiva] = useState(0)
  return (
    <section className="bg-marfim py-16 md:py-36">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <Revelar>
          <Rotulo className="text-salvia-700">Em todas as etapas da vida</Rotulo>
          <h2 className="mt-5 max-w-[18ch] text-4xl md:text-6xl lg:text-7xl">
            O ReMind te acompanha <em className="text-salvia-700">em cada fase</em>
          </h2>
        </Revelar>
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <ol className="relative lg:col-span-6">
            <Sinapse d="M0 0 L0 100" nos={[[0, 0], [0, 50], [0, 100]]} className="left-[11px] top-3 h-[calc(100%-24px)] w-1" cor="var(--color-salvia-700)" />
            {FASES.map((f, i) => {
              const ok = ativa === i
              return (
                <li key={f.titulo} className="relative pb-10 pl-12 last:pb-0">
                  <span
                    className={`absolute left-0 top-1.5 flex size-6 items-center justify-center rounded-full border transition-colors ${
                      ok ? 'border-salvia-700 bg-salvia-700' : 'border-tinta/25 bg-marfim'
                    }`}
                  >
                    <span className={`size-1.5 rounded-full ${ok ? 'bg-marfim' : 'bg-tinta/30'}`} />
                  </span>
                  <button className="text-left" onClick={() => setAtiva(i)} onMouseEnter={() => setAtiva(i)} aria-pressed={ok}>
                    <span className="rotulo text-salvia-700">{f.idade}</span>
                    <span className={`mt-2 block font-serif text-3xl leading-tight transition-colors md:text-4xl ${ok ? 'text-tinta' : 'text-tinta/50'}`}>
                      {f.titulo}
                    </span>
                  </button>
                  <p className="texto mt-3">{f.texto}</p>
                  <a
                    href={contato(`Olá, vim pelo site e quero saber do ReMind para ${f.titulo.toLowerCase()} (${f.idade}).`)}
                    target="_blank"
                    rel="noopener"
                    className="link-seta mt-4 text-[15px] text-tinta hover:text-salvia-700"
                  >
                    Falar sobre esta fase <Seta className="size-3.5" />
                  </a>
                </li>
              )
            })}
          </ol>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-noite-950 lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={ativa}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <Foto src={FASES[ativa].imagem} alt="" sizes="(max-width: 1024px) 100vw, 50vw" className="h-full w-full object-cover opacity-85" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noite-950/90 to-transparent p-7">
              <p className="rotulo text-salvia">Fase 0{ativa + 1}</p>
              <p className="mt-2 font-serif text-2xl md:text-3xl text-marfim">{FASES[ativa].idade}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Remind() {
  return (
    <>
      <HeroInterno
        titulo="Combata o declínio cognitivo e otimize"
        destaque="concentração, memória e performance mental"
        sub="Aprenda a aprimorar sua concentração, sua memória e seu desempenho mental para uma vida mais produtiva."
        imagem="/img/keller-queixo"
        alt="Dr. Keller Alves, com a mão no queixo"
        ilustracao="/img/cajal-cortex-salvia.png"
        posicao="70% 30%"
        posicaoCelular="100% 30%"
        tratamento
        acoes={
          <>
            <a href={contato()} target="_blank" rel="noopener" className="btn btn-salvia">
              <IconeWhats className="size-4" /> Entre em contato
            </a>
            <a href="#avaliacoes" className="btn btn-linha text-marfim/85">
              Como funciona
            </a>
          </>
        }
      />

      <Fases />

      {/* Você tem notado */}
      <section className="escuro grao relative isolate overflow-hidden bg-noite-950 py-24 text-marfim md:py-36">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
          <Foto src="/img/fase2-memoria" alt="" sizes="50vw" className="h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-noite-950 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-[1320px] px-5 md:px-8">
          <div className="max-w-[620px]">
            <Revelar>
              <Rotulo className="text-salvia">Sinais</Rotulo>
              <h2 className="mt-5 text-4xl md:text-6xl lg:text-7xl">
                Você tem notado <em className="text-salvia">como vem agindo?</em>
              </h2>
            </Revelar>
            <Revelar atraso={120} className="mt-8 font-serif text-xl md:text-2xl leading-snug text-marfim/85">
              <p>Falhas de memória, dificuldade para se concentrar no trabalho, compromissos importantes esquecidos.</p>
            </Revelar>
            <Revelar atraso={200} className="texto mt-7 text-base md:text-lg">
              <p>São pequenas falhas, mas corriqueiras, que vêm chamando sua atenção.</p>
              <p>
                Muita gente acredita que a demência é inevitável com a idade. A ciência mostra outra coisa: uma parcela importante dos casos está ligada a
                fatores de risco que podem ser modificados.
              </p>
              <p>Invista na sua saúde cerebral com o ReMind e adote medidas preventivas contra o declínio cognitivo.</p>
            </Revelar>
            <Revelar atraso={280}>
              <a href={contato()} target="_blank" rel="noopener" className="btn btn-salvia mt-10">
                <IconeWhats className="size-4" /> Entre em contato
              </a>
            </Revelar>
          </div>
        </div>
      </section>

      {/* Avaliações */}
      <section id="avaliacoes" className="scroll-mt-20 bg-marfim py-16 md:py-36">
        <div className="mx-auto max-w-[1320px] px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <Revelar className="lg:col-span-5">
              <Rotulo className="text-salvia-700">Como funciona</Rotulo>
              <h2 className="mt-5 text-4xl md:text-6xl">
                Primeiro, <em className="text-salvia-700">entender o seu cérebro</em>
              </h2>
              <p className="texto mt-7 text-base md:text-lg">
                Com base nos resultados das avaliações, você recebe um plano personalizado, que pode incluir mudanças na alimentação, exercícios físicos,
                suplementação, treinamento mental e estratégias de estilo de vida.
              </p>
            </Revelar>
            <ul className="grid gap-x-10 self-start sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {AVALIACOES.map((a, i) => (
                <Revelar as="li" key={a} atraso={i * 70} className="border-t border-tinta/15 py-6 font-serif text-2xl leading-tight md:text-[28px]">
                  {a}
                </Revelar>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Estaremos juntos */}
      <section className="bg-papel py-16 md:py-32">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
          <Revelar className="lg:col-span-6">
            <Rotulo className="text-salvia-700">Acompanhamento</Rotulo>
            <h2 className="mt-5 text-4xl md:text-6xl">
              Nós estaremos <em className="text-salvia-700">juntos com você</em>
            </h2>
            <div className="texto mt-7 text-base md:text-lg">
              <p>
                Ao entrar no ReMind, você é guiado por uma equipe de profissionais qualificados, que simplifica cada etapa e dá orientações claras e fáceis
                de seguir.
              </p>
              <p>Da interpretação dos exames à aplicação das recomendações, estaremos ao seu lado para que você se sinta confiante em cada passo.</p>
              <p>Se você está pronto para investir na sua saúde cognitiva e emocional, o ReMind é o próximo passo para uma vida mais vibrante e enérgica.</p>
            </div>
            <a href={contato()} target="_blank" rel="noopener" className="btn btn-noite mt-9">
              <IconeWhats className="size-4" /> Entre em contato
            </a>
          </Revelar>
          <Revelar atraso={150} className="lg:col-span-5 lg:col-start-8">
            <div className="rounded-[24px] border border-salvia-700/25 bg-marfim p-8">
              <Rotulo className="text-salvia-700">Além do cérebro</Rotulo>
              <p className="mt-4 font-serif text-xl md:text-2xl leading-snug">
                As mudanças de estilo de vida trabalhadas no ReMind também estão associadas a outros benefícios para a saúde, como melhor composição corporal,
                mais disposição, humor mais estável e menor risco cardiometabólico.
              </p>
            </div>
          </Revelar>
        </div>
      </section>

      <QuemE />
      <SinapsesConhecimento />
      <Faq itens={FAQ} />
    </>
  )
}
