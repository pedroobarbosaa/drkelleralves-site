import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { EMAIL, REDES, TELEFONE_CLINICA, TELEFONE_REMIND, WHATS_CLINICA, WHATS_REMIND, whats } from '../dados/site'
import RedeNeural from '../componentes/RedeNeural'
import { IconeWhats, Revelar, Rotulo, Seta, atraso } from '../componentes/ui'

/**
 * O formulário antigo ia para o WordPress. Aqui ele monta a mensagem e abre o WhatsApp
 * (conversão única, sem servidor nem dado guardado no site).
 */
function Formulario() {
  const [enviado, setEnviado] = useState(false)
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const msg = [
      'Olá, vim pelo site do Dr. Keller.',
      `Nome: ${d.get('nome')}`,
      d.get('email') ? `E-mail: ${d.get('email')}` : '',
      `Assunto: ${d.get('assunto')}`,
      `${d.get('mensagem')}`,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(whats(WHATS_REMIND, msg), '_blank', 'noopener')
    setEnviado(true)
  }
  const campo =
    'w-full rounded-xl border border-tinta/15 bg-marfim px-4 py-3.5 text-tinta placeholder:text-muted focus:border-salvia-700 focus:outline-none'
  return (
    <form onSubmit={enviar} className="grid gap-4 sm:grid-cols-2">
      <label className="sm:col-span-1">
        <span className="rotulo mb-2 block text-tinta-2">Nome</span>
        <input name="nome" required autoComplete="name" className={campo} />
      </label>
      <label className="sm:col-span-1">
        <span className="rotulo mb-2 block text-tinta-2">E-mail (opcional)</span>
        <input name="email" type="email" autoComplete="email" className={campo} />
      </label>
      <label className="sm:col-span-2">
        <span className="rotulo mb-2 block text-tinta-2">Assunto</span>
        <select name="assunto" className={campo} defaultValue="Palestras e cursos">
          <option>Palestras e cursos</option>
          <option>Programa ReMind</option>
          <option>Cursos online</option>
          <option>Outro assunto</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className="rotulo mb-2 block text-tinta-2">Mensagem</span>
        <textarea name="mensagem" required rows={5} className={campo} />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-muted">
          A mensagem abre no seu WhatsApp, pronta para enviar. Nada fica guardado neste site.{' '}
          <Link to="/privacidade" className="underline">
            Privacidade
          </Link>
        </p>
        <button type="submit" className="btn btn-noite shrink-0 justify-center">
          <IconeWhats className="size-4" /> Enviar pelo WhatsApp
        </button>
      </div>
      {enviado && (
        <p role="status" className="text-[15px] text-salvia-700 sm:col-span-2">
          Abrimos o WhatsApp com a sua mensagem. Se não abriu, fale pelo {TELEFONE_REMIND}.
        </p>
      )}
    </form>
  )
}

export default function Contato() {
  return (
    <>
      <section className="escuro grao relative isolate overflow-hidden bg-noite-950 text-marfim">
        <RedeNeural />
        <div className="relative mx-auto max-w-[1320px] px-5 pb-16 pt-40 md:px-8 md:pb-24 md:pt-48">
          <h1 className="entrada max-w-[14ch] text-[40px] sm:text-6xl md:text-7xl lg:text-[96px]" style={atraso(220)}>
            Entre em contato <em className="text-salvia">conosco agora mesmo</em>
          </h1>
          <div className="entrada mt-12 grid gap-4 md:grid-cols-3" style={atraso(380)}>
            <a href={whats(WHATS_REMIND)} target="_blank" rel="noopener" className="group border-t border-white/15 pt-6 transition-colors hover:border-salvia">
              <p className="rotulo text-salvia">WhatsApp · ReMind e cursos</p>
              <p className="num mt-4 text-3xl">{TELEFONE_REMIND}</p>
              <span className="link-seta mt-5 text-sm text-marfim/75 group-hover:text-salvia">
                Abrir conversa <Seta className="size-3.5" />
              </span>
            </a>
            <a href={whats(WHATS_CLINICA)} target="_blank" rel="noopener" className="group border-t border-white/15 pt-6 transition-colors hover:border-salvia">
              <p className="rotulo text-salvia">WhatsApp · Clínica</p>
              <p className="num mt-4 text-3xl">{TELEFONE_CLINICA}</p>
              <span className="link-seta mt-5 text-sm text-marfim/75 group-hover:text-salvia">
                Abrir conversa <Seta className="size-3.5" />
              </span>
            </a>
            <a href={`mailto:${EMAIL}`} className="group border-t border-white/15 pt-6 transition-colors hover:border-salvia">
              <p className="rotulo text-salvia">E-mail</p>
              <p className="num mt-4 break-all text-3xl">{EMAIL}</p>
              <span className="link-seta mt-5 text-sm text-marfim/75 group-hover:text-salvia">
                Escrever <Seta className="size-3.5" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-marfim py-16 md:py-36">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 md:px-8 lg:grid-cols-12">
          <Revelar className="lg:col-span-4">
            <Rotulo className="text-salvia-700">Palestras e cursos</Rotulo>
            <h2 className="mt-5 text-4xl md:text-6xl">
              Preencha o <em className="text-salvia-700">formulário</em>
            </h2>
            <p className="texto mt-6">
              Para palestras, cursos, o Programa ReMind ou qualquer outro assunto. A equipe do Dr. Keller responde pelo WhatsApp.
            </p>
            <ul className="mt-8 flex gap-5">
              {REDES.map((r) => (
                <li key={r.nome}>
                  <a href={r.url} target="_blank" rel="noopener" className="link-seta text-sm text-tinta hover:text-salvia-700">
                    {r.nome}
                  </a>
                </li>
              ))}
            </ul>
          </Revelar>
          <Revelar atraso={120} className="rounded-[28px] border border-tinta/10 bg-papel p-6 md:p-10 lg:col-span-7 lg:col-start-6">
            <Formulario />
          </Revelar>
        </div>
      </section>
    </>
  )
}
