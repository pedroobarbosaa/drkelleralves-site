import { EMAIL } from '../dados/site'

export default function Privacidade() {
  return (
    <>
      <section className="bg-noite-950 pb-16 pt-40 text-marfim">
        <div className="mx-auto max-w-[860px] px-5 md:px-8">
          <h1 className="text-4xl md:text-6xl">Política de privacidade</h1>
        </div>
      </section>
      <section className="bg-marfim py-20">
        <div className="texto mx-auto max-w-[860px] px-5 text-base md:text-lg md:px-8">
          <p>
            Este site apresenta o trabalho do Dr. Keller Alves. Ele não pede cadastro e não guarda dados pessoais de quem o visita.
          </p>
          <p>
            <strong className="text-tinta">Formulário e WhatsApp.</strong> O formulário de contato apenas monta uma mensagem e abre o seu WhatsApp. Nada é
            enviado ao site: a conversa acontece direto no WhatsApp, sob as regras dele.
          </p>
          <p>
            <strong className="text-tinta">Compra dos cursos.</strong> As matrículas são feitas na Hotmart, que processa o pagamento e os dados da compra
            segundo a política de privacidade dela.
          </p>
          <p>
            <strong className="text-tinta">Medição de audiência.</strong> Usamos o Vercel Web Analytics e o Speed Insights, que medem visitas e desempenho de
            forma agregada, sem cookies e sem identificar você.
          </p>
          <p>
            <strong className="text-tinta">Seus direitos.</strong> Para qualquer pedido relacionado à Lei Geral de Proteção de Dados (LGPD), escreva para{' '}
            <a className="underline" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  )
}
