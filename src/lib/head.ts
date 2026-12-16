export type Pagina = {
  rota: string
  titulo: string
  descricao: string
  indexar?: boolean
}

export const PAGINAS: Pagina[] = [
  {
    rota: '/',
    titulo: 'Dr. Keller Alves | Neurocirurgião em Brasília · Medicina para a Vida',
    descricao:
      'Dr. Keller Alves, neurocirurgião e neurologista em Brasília. Otimização cognitiva, Programa ReMind e os cursos Sono dos Sonhos, Nutrição 3.0 e Exercícios.',
  },
  {
    rota: '/dr-keller',
    titulo: 'Dr. Keller Alves | Trajetória do neurocirurgião',
    descricao:
      'Mais de 30 anos de prática médica: formação na UFU, residência no Hospital de Base do DF, passagens por Pequim e Melbourne e docência em Neurologia.',
  },
  {
    rota: '/remind',
    titulo: 'Programa ReMind | Saúde cognitiva com o Dr. Keller Alves',
    descricao:
      'Concentração, memória e performance mental em todas as fases da vida. Avaliações detalhadas e plano personalizado para prevenir o declínio cognitivo.',
  },
  {
    rota: '/sono-dos-sonhos',
    titulo: 'Sono dos Sonhos | Curso online do Dr. Keller Alves',
    descricao:
      'Curso com base científica para quem tem insônia, dificuldade para adormecer ou acorda cansado: fisiologia do sono, rotinas e técnicas práticas.',
  },
  {
    rota: '/nutricao-3-0',
    titulo: 'Nutrição 3.0 | Curso online do Dr. Keller Alves',
    descricao:
      'Alimentação equilibrada e sustentável, fundamentada em evidências, sem modismos e sem abrir mão dos pequenos prazeres da vida.',
  },
  {
    rota: '/exercicios',
    titulo: 'Programa de Exercícios | Curso online do Dr. Keller Alves',
    descricao:
      'Exercício para viver mais e melhor, para todos os níveis: estabilidade, cardio, força e hipertrofia, do iniciante ao atleta.',
  },
  {
    rota: '/contato',
    titulo: 'Contato | Dr. Keller Alves',
    descricao: 'Fale com a equipe do Dr. Keller Alves pelo WhatsApp ou e-mail. Palestras e cursos para empresas e eventos.',
  },
  {
    rota: '/privacidade',
    titulo: 'Política de privacidade | Dr. Keller Alves',
    descricao: 'Como este site trata os dados de quem o visita.',
    indexar: false,
  },
]

export const NAO_ENCONTRADA: Pagina = {
  rota: '/404',
  titulo: 'Página não encontrada | Dr. Keller Alves',
  descricao: 'O endereço acessado não existe neste site.',
  indexar: false,
}

export function acharPagina(rota: string) {
  return PAGINAS.find((p) => p.rota === rota)
}

function definirMeta(seletor: string, atributo: string, chave: string, valor: string) {
  let el = document.head.querySelector<HTMLMetaElement>(seletor)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(atributo, chave)
    document.head.appendChild(el)
  }
  el.setAttribute('content', valor)
}

/** O HTML de cada rota já sai certo do build (scripts/paginas.mjs). Isto cobre a navegação sem recarregar. */
export function aplicarHead(rota: string) {
  const pagina = acharPagina(rota) ?? NAO_ENCONTRADA
  document.title = pagina.titulo
  definirMeta('meta[name="description"]', 'name', 'description', pagina.descricao)
  definirMeta('meta[property="og:title"]', 'property', 'og:title', pagina.titulo)
  definirMeta('meta[property="og:description"]', 'property', 'og:description', pagina.descricao)
  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (canonical) canonical.href = new URL(rota, canonical.href).href
}
