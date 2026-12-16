import { Link } from 'react-router'
import RedeNeural from '../componentes/RedeNeural'

export default function NaoEncontrada() {
  return (
    <section className="escuro relative isolate flex min-h-[90svh] items-center overflow-hidden bg-noite-950 text-marfim">
      <RedeNeural />
      <div className="relative mx-auto max-w-[1320px] px-5 md:px-8">
        <h1 className="max-w-[14ch] text-5xl md:text-8xl">
          Esta sinapse <em className="text-salvia">não se conectou</em>
        </h1>
        <p className="mt-6 text-lg text-marfim/65">O endereço acessado não existe neste site.</p>
        <Link to="/" className="btn btn-salvia mt-10">
          Voltar ao início
        </Link>
      </div>
    </section>
  )
}
