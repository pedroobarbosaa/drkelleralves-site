import { whats } from '../dados/site'
import { IconeWhats } from './ui'

export default function BotaoWhats({ numero }: { numero: string }) {
  return (
    <a
      href={whats(numero)}
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-salvia text-noite-950 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:-translate-y-1 md:bottom-7 md:right-7"
    >
      <IconeWhats className="size-6" />
    </a>
  )
}
