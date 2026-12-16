/**
 * Fonte única de contatos, links e textos compartilhados.
 * Copy completa e decisões em ../../CONTEUDO.md (case keller-alves).
 */

/** WhatsApp como no site antigo: o fixo/clínica no botão flutuante, Home e Dr. Keller;
 *  o celular no ReMind e no Contato (mapeado em 15/12/2026). */
export const WHATS_CLINICA = '556135483035'
export const WHATS_REMIND = '5561996162434'

export const TELEFONE_CLINICA = '(61) 3548-3035'
export const TELEFONE_REMIND = '(61) 99616-2434'
export const EMAIL = 'drkeller.remind@gmail.com'

export const MSG_PADRAO = 'Olá, vim pelo site do Dr. Keller e gostaria de mais informações.'

export function whats(numero: string, mensagem = MSG_PADRAO) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
}

export const GRUPO_SINAPSES = 'https://chat.whatsapp.com/DCNLZ5VeY967FXsl5MdsWC'

export const REDES = [
  { nome: 'Instagram', url: 'https://www.instagram.com/drkelleralves' },
  { nome: 'YouTube', url: 'https://www.youtube.com/@drKellerAlves' },
  { nome: 'Facebook', url: 'https://www.facebook.com/drkelleralves' },
]

export const CRM = 'CRM 8550-DF'
/** RQE pendente com o Dr. (BRIEFING, item 3). Enquanto vazio, não aparece. */
export const RQE = ''

export const REGISTRO = [CRM, RQE].filter(Boolean).join(' · ')

export const NUMEROS = [
  { valor: 30, sufixo: '+', rotulo: 'anos de prática médica' },
  { valor: 40000, sufixo: '+', rotulo: 'pacientes atendidos' },
  { valor: 3000, sufixo: '+', rotulo: 'alunos no curso Explorando o Cérebro' },
]

export const PILARES = [
  'Sono adequado',
  'Alimentação saudável',
  'Exercício físico regular',
  'Equilíbrio emocional',
  'Relacionamentos',
  'Motivação, memória e concentração',
]

export type Programa = {
  slug: string
  nome: string
  tipo: string
  resumo: string
  imagem: string
}

export const PROGRAMAS: Programa[] = [
  {
    slug: '/remind',
    nome: 'ReMind',
    tipo: 'Consulta e acompanhamento',
    resumo:
      'Otimiza a saúde cognitiva e emocional com uma abordagem personalizada para pessoas de todas as idades. Avaliações detalhadas e intervenções específicas para melhorar a função cerebral e prevenir o declínio cognitivo.',
    imagem: '/img/keller-perfil-cerebro',
  },
  {
    slug: '/sono-dos-sonhos',
    nome: 'Sono dos Sonhos',
    tipo: 'Curso online',
    resumo:
      'Um programa com base científica para melhorar seu sono, com técnicas práticas, a fisiologia do sono e rotinas para noites de qualidade.',
    imagem: '/img/sono-vela',
  },
  {
    slug: '/nutricao-3-0',
    nome: 'Nutrição 3.0',
    tipo: 'Curso online',
    resumo:
      'Alimentação equilibrada, fundamentada em evidências, sem abrir mão dos pequenos prazeres da vida.',
    imagem: '/img/nutricao-prato',
  },
  {
    slug: '/exercicios',
    nome: 'Exercícios',
    tipo: 'Curso online',
    resumo:
      'Para todos os níveis de condicionamento: desempenho físico, prevenção de lesões e um estilo de vida duradouro.',
    imagem: '/img/ex-corrida',
  },
]

export const BIO_CURTA = [
  'Nascido em Três Pontas/MG, filho de servidor público, passou a maior parte da vida acadêmica em Uberlândia/MG.',
  'Apaixonado por viagem e esportes, casado e pai de dois filhos adolescentes, o Dr. Keller mantém uma rotina rigorosa de exercícios, estudo contínuo e alimentação equilibrada.',
]

export const MARCOS = [
  { ano: '1993', texto: 'Medicina pela UFU' },
  { ano: '1999', texto: 'Neurocirurgia, Hospital de Base do DF' },
  { ano: '2000', texto: 'Neurototal Clínica Médica' },
  { ano: '2020', texto: 'Professor titular de Neurologia, UNIEURO' },
]

export const TRAJETORIA = [
  { ano: '1987 a 1993', titulo: 'Graduação em Medicina', texto: 'Universidade Federal de Uberlândia/MG.' },
  {
    ano: '1995 a 1999',
    titulo: 'Residência em Neurologia e Neurocirurgia',
    texto: 'Fundação Hospitalar do DF, Hospital de Base. Concluída em 1999, aos 28 anos.',
  },
  {
    ano: '1998',
    titulo: 'Visiting Fellow em Pequim',
    texto: 'Centro de Neurocirurgia do Beijing Tiantan Hospital, Capital Medical University, China.',
  },
  {
    ano: '1999',
    titulo: 'Visiting Fellow em Melbourne',
    texto: 'Serviço de Neurocirurgia do The Royal Melbourne Hospital, Austrália.',
  },
  {
    ano: '1999 a 2000',
    titulo: 'Uberlândia',
    texto:
      'Coordenador da Monitoria do Serviço de Neurocirurgia do Hospital de Clínicas da UFU, neurocirurgião do Hospital Escola da UFU e professor da Pós-Graduação em Fisioterapia Neurológica da FIT, atual UNITRI.',
  },
  {
    ano: '2000 até hoje',
    titulo: 'Neurototal Clínica Médica',
    texto: 'Responsável técnico e diretor administrativo, em Brasília/DF.',
  },
  { ano: '2000 a 2005', titulo: 'Hospital Daher Lago Sul', texto: 'Neurologista e neurocirurgião.' },
  { ano: '2000 a 2019', titulo: 'Hospital Anchieta, Taguatinga', texto: 'Neurologista e neurocirurgião.' },
  {
    ano: '2002 a 2012',
    titulo: 'Hospital das Forças Armadas',
    texto: 'Neurocirurgião do HFA, aprovado em concurso.',
  },
  {
    ano: '2020 até hoje',
    titulo: 'UNIEURO',
    texto: 'Professor titular de Neurologia da Faculdade de Medicina.',
  },
]
