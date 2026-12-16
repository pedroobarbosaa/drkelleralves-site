import { Link } from 'react-router'
import { EMAIL, PROGRAMAS, REDES, REGISTRO, TELEFONE_CLINICA, TELEFONE_REMIND, WHATS_CLINICA, whats } from '../dados/site'

export default function Rodape() {
  return (
    <footer className="escuro grao relative overflow-hidden bg-noite-950 text-marfim">
      <div className="mx-auto max-w-[1320px] px-5 pt-24 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="rotulo text-salvia">Medicina para a Vida</p>
            <p className="mt-5 max-w-sm font-serif text-2xl md:text-3xl leading-tight text-marfim/90">
              Uma mente mais clara começa por escolhas que você faz <em className="text-salvia">todos os dias</em>.
            </p>
            <a href={whats(WHATS_CLINICA)} target="_blank" rel="noopener" className="btn btn-salvia mt-8">
              Falar com a equipe
            </a>
          </div>
          <div className="md:col-span-3">
            <p className="rotulo text-marfim/45">Programas</p>
            <ul className="mt-5 space-y-2.5">
              {PROGRAMAS.map((p) => (
                <li key={p.slug}>
                  <Link to={p.slug} className="text-marfim/75 transition-colors hover:text-salvia">
                    {p.nome}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/dr-keller" className="text-marfim/75 transition-colors hover:text-salvia">
                  Dr. Keller
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="rotulo text-marfim/45">Contato</p>
            <ul className="mt-5 space-y-2.5 text-marfim/75">
              <li>
                <a href={whats(WHATS_CLINICA)} target="_blank" rel="noopener" className="hover:text-salvia">
                  {TELEFONE_CLINICA}
                </a>
              </li>
              <li>
                <a href={`tel:+55${TELEFONE_REMIND.replace(/\D/g, '')}`} className="hover:text-salvia">
                  {TELEFONE_REMIND}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="break-all hover:text-salvia">
                  {EMAIL}
                </a>
              </li>
              <li className="flex gap-5 pt-2">
                {REDES.map((r) => (
                  <a key={r.nome} href={r.url} target="_blank" rel="noopener" className="link-seta text-sm hover:text-salvia">
                    {r.nome}
                  </a>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none mt-20 select-none whitespace-nowrap text-center font-serif text-[15.5vw] leading-[0.8] tracking-[-0.04em] text-marfim/[0.06] md:text-[12.5vw]"
        >
          para a <em>Vida</em>
        </p>

        <div className="flex flex-col gap-3 border-t border-white/8 py-8 text-[13px] text-marfim/45 md:flex-row md:items-center md:justify-between">
          <p>
            Dr. Keller Alves · Neurocirurgião · {REGISTRO} · Responsável técnico: Neurototal Clínica Médica, Brasília/DF
          </p>
          <p className="flex gap-5">
            <Link to="/privacidade" className="hover:text-marfim">
              Privacidade
            </Link>
            <span>© {new Date().getFullYear()}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
