/** Os três cursos da Hotmart. Um componente de página (paginas/Curso.tsx), três conteúdos.
 *  Preço e checkout conferidos na Hotmart em 15/12/2026: R$ 397 ou 10x de R$ 39,70. */

export type Bloco = { titulo: string; paragrafos: string[] }
export type Modulo = { titulo: string; texto: string }
export type Faq = { pergunta: string; resposta: string }

export type Curso = {
  rota: string
  nome: string
  kicker: string
  titulo: string
  destaque: string
  sub: string
  ctaHero: string
  imagemHero: string
  ilustracao: string
  paraQuem: { titulo: string; itens?: string[]; texto?: string; fecho?: string }
  publicos?: { titulo: string; texto: string; imagem: string }[]
  dor: Bloco & { cta: string }
  modulosTitulo: string
  modulos: Modulo[]
  modulosImagens: string[]
  extra?: Bloco & { cta: string }
  beneficios?: string[]
  faq: Faq[]
  checkout: string
}

export const PRECO = { avista: 'R$ 397', parcelas: '10x de R$ 39,70' }

export const CURSOS: Curso[] = [
  {
    rota: '/sono-dos-sonhos',
    nome: 'Sono dos Sonhos',
    kicker: 'Curso online · Sono dos Sonhos',
    titulo: '60 a 80% das pessoas têm',
    destaque: 'algum distúrbio do sono',
    sub: 'O sono não é luxo, nem preguiça. É uma necessidade biológica não negociável.',
    ctaHero: 'Quero fazer parte',
    imagemHero: '/img/sono-quarto',
    ilustracao: '/img/cajal-purkinje-salvia.png',
    paraQuem: {
      titulo: 'O Sono dos Sonhos foi feito para você que',
      itens: [
        'Tem insônia ocasional ou crônica.',
        'Tem dificuldade para adormecer.',
        'Não consegue dormir a noite inteira.',
        'Acorda cansado mesmo depois de uma noite de sono.',
      ],
      fecho: 'Recupere o humor, a energia e a vitalidade com o Sono dos Sonhos.',
    },
    dor: {
      titulo: 'O que a falta de sono tem te causado?',
      paragrafos: [
        'Todas as manhãs você acorda cansado, às vezes mais do que quando foi dormir. Cada despertar vem com falta de energia, dores pelo corpo, mente turva e mau humor.',
        'As noites mal dormidas se acumulam: a concentração cai, a memória falha e a irritação passa a fazer parte do dia.',
        'Se você não quer conviver com isso e sabe que, a longo prazo, um sono irregular cobra caro da saúde, o Sono dos Sonhos é para você.',
        'Da importância do sono às práticas para uma rotina saudável, o programa te ajuda a ter noites tranquilas e revigorantes. Dê o primeiro passo rumo a um sono de qualidade e a uma vida mais equilibrada.',
      ],
      cta: 'Faça parte do Sono dos Sonhos',
    },
    modulosTitulo: 'O que você encontra no programa',
    modulos: [
      { titulo: 'Fundamentos do sono', texto: 'A importância do sono para a saúde física, mental e emocional.' },
      { titulo: 'Avaliação do sono', texto: 'Como avaliar a qualidade do seu sono atual e identificar o que melhorar.' },
      { titulo: 'Fisiologia do sono', texto: 'Os diferentes estágios do sono e como eles afetam a qualidade do descanso.' },
      { titulo: 'Etapas da vida e sono', texto: 'Como a necessidade de sono muda ao longo da vida, da infância à idade adulta e além.' },
      { titulo: 'Impacto do sono na saúde', texto: 'As consequências da privação de sono e os benefícios de dormir bem.' },
      { titulo: 'Estratégias para melhorar o sono', texto: 'Técnicas e hábitos saudáveis para promover um sono de qualidade.' },
      { titulo: 'Tratamento da insônia', texto: 'Abordagens para lidar com a insônia e outros distúrbios do sono.' },
      { titulo: 'Rotinas matinais e noturnas', texto: 'Como estabelecer rotinas que otimizam o sono.' },
      { titulo: 'Técnicas de relaxamento', texto: 'Métodos para relaxar a mente e o corpo antes de dormir.' },
      { titulo: 'Implementação prática', texto: 'Como aplicar as estratégias na sua vida e adaptá-las às suas necessidades.' },
    ],
    modulosImagens: ['/img/sono-vela', '/img/sono-quarto'],
    beneficios: [
      'Saúde física',
      'Tomada de decisões',
      'Habilidades sociais',
      'Aprendizado e memória',
      'Regulação do apetite',
      'Atenção e concentração',
      'Proteção contra demências',
      'Pressão arterial e coração',
      'Equilíbrio hormonal (testosterona e GH)',
      'Imunidade',
      'Equilíbrio metabólico',
      'Equilíbrio emocional',
    ],
    faq: [
      {
        pergunta: 'Quais são os benefícios de participar do Sono dos Sonhos?',
        resposta:
          'Sono de melhor qualidade, mais energia durante o dia, mais concentração e foco, um sistema imunológico mais forte e uma sensação geral de bem-estar e vitalidade.',
      },
      {
        pergunta: 'Quem pode se beneficiar do programa?',
        resposta:
          'Pessoas de todas as idades que sofrem com problemas de sono, da dificuldade para adormecer a distúrbios mais complexos. Se você quer melhorar a qualidade do seu sono e transformar sua relação com o descanso, o Sono dos Sonhos é para você.',
      },
      {
        pergunta: 'Como funciona o Sono dos Sonhos?',
        resposta:
          'O programa é dividido em módulos que tratam da importância do sono, da avaliação de problemas, da fisiologia, de técnicas de relaxamento e de rotinas matinais e noturnas. Cada módulo traz informação, dicas práticas e exercícios.',
      },
    ],
    checkout: 'https://pay.hotmart.com/N88639686I',
  },
  {
    rota: '/nutricao-3-0',
    nome: 'Nutrição 3.0',
    kicker: 'Curso online · Nutrição 3.0',
    titulo: 'Como ter a alimentação ideal',
    destaque: 'sem renunciar aos pequenos prazeres da vida?',
    sub: 'Faça parte do Nutrição 3.0 e alcance uma dieta sustentável, sem aderir a modismos.',
    ctaHero: 'Eu quero minha vaga',
    imagemHero: '/img/nutricao-prato',
    ilustracao: '/img/cajal-neuronios-salvia.png',
    paraQuem: {
      titulo: 'Para quem é',
      texto:
        'O Nutrição 3.0 foi feito para quem busca uma abordagem equilibrada e sustentável para a alimentação, sem dietas radicais, e quer aprender a fazer escolhas conscientes, com base em conhecimento sólido e evidência científica, para cuidar da saúde a longo prazo.',
    },
    dor: {
      titulo: 'Você já falhou na dieta?',
      paragrafos: [
        'Fique calmo, você não está sozinho. Todos nós já tivemos momentos em que as escolhas alimentares não acompanharam os objetivos de saúde.',
        'Cada falha é uma oportunidade de autoconhecimento. Identificar os gatilhos que levaram às escolhas erradas é a chave para lidar melhor com eles no futuro.',
        'Por isso o Nutrição 3.0 tem uma abordagem flexível e sustentável: em vez de restrição, escolhas conscientes e equilibradas, que nutrem o corpo sem comprometer a saúde a longo prazo.',
        'Transforme sua alimentação com o Nutrição 3.0. Faça escolhas conscientes e cuide da sua saúde.',
      ],
      cta: 'Fale conosco',
    },
    modulosTitulo: 'O que você terá no programa',
    modulos: [
      {
        titulo: 'Um programa feito para você',
        texto: 'Personalizado para os seus objetivos, sem precisar abrir mão dos alimentos que você consome.',
      },
      {
        titulo: 'Princípios nutricionais',
        texto: 'Informação fundamentada cientificamente sobre os tipos de alimento que melhor atendem às suas necessidades.',
      },
      {
        titulo: 'Escolhas conscientes',
        texto: 'Como fazer escolhas equilibradas, adaptadas aos seus objetivos de saúde de curto e longo prazo.',
      },
      {
        titulo: 'Estratégias para o dia a dia',
        texto: 'Como lidar com desafios comuns, como a tentação de alimentos não saudáveis.',
      },
      {
        titulo: 'Seu plano para a vida',
        texto: 'Como montar um plano nutricional personalizado e sustentável para o resto da vida.',
      },
    ],
    modulosImagens: ['/img/nutricao-prato', '/img/nutricao-peras'],
    extra: {
      titulo: 'Se você come o que quiser, quanto quiser e quando quiser... isso não vai acabar bem',
      paragrafos: [
        'Receitas milagrosas, dietas infalíveis, e a cada nova tentativa de perder peso você desiste nos primeiros dias.',
        'O dia que não terminou bem, o trânsito caótico, o chefe que te tirou do sério: as frustrações vão parar na comida.',
        'Como fazer escolhas corretas no meio desses desafios? Como priorizar a saúde e manter o controle? O primeiro passo para uma vida saudável é se conhecer.',
        'Este não é mais um programa de dieta. É um guia completo, baseado em evidências científicas, para você assumir o controle da sua saúde.',
      ],
      cta: 'Fale conosco',
    },
    faq: [
      {
        pergunta: 'Por que escolher o Nutrição 3.0 em vez de outras dietas?',
        resposta:
          'Porque é uma abordagem equilibrada e sustentável, baseada em conhecimento científico sólido e sem radicalismos, que permite manter os objetivos de saúde a longo prazo sem abrir mão dos pequenos prazeres da vida.',
      },
      {
        pergunta: 'Como saber se o programa combina comigo?',
        resposta:
          'O programa se ajusta às suas necessidades e objetivos. Ao aprender os princípios da boa alimentação e receber orientações práticas, você passa a fazer escolhas que cabem no seu estilo de vida.',
      },
      {
        pergunta: 'Quais são os benefícios de participar?',
        resposta:
          'Escolhas alimentares mais conscientes e nutritivas, com atenção à saúde metabólica, à energia e ao bem-estar, além de orientação ao longo da jornada.',
      },
    ],
    checkout: 'https://pay.hotmart.com/E89658644X',
  },
  {
    rota: '/exercicios',
    nome: 'Exercícios',
    kicker: 'Curso online · Exercícios',
    titulo: 'Exercício para viver mais:',
    destaque: '80, 90, 100 anos. Por que não?',
    sub: 'Nenhum medicamento ou suplemento tem o poder que o exercício físico, feito do jeito certo e com consistência, tem de transformar a sua vida.',
    ctaHero: 'Saiba mais',
    imagemHero: '/img/ex-atleta',
    ilustracao: '/img/cajal-cortex-salvia.png',
    paraQuem: { titulo: 'O programa foi desenvolvido para você' },
    publicos: [
      {
        titulo: 'Jovem e adulto de meia-idade',
        texto:
          'Uma base sólida para uma vida longa: mais energia, menor risco de doenças crônicas ligadas à idade, saúde mental e bem-estar, força e resistência para o dia a dia.',
        imagem: '/img/ex-corrida',
      },
      {
        titulo: 'Idoso',
        texto:
          'Independência física e mental, prevenção de quedas e lesões, saúde cardiovascular e pulmonar, densidade óssea, massa muscular e estímulo cognitivo.',
        imagem: '/img/ex-idoso',
      },
      {
        titulo: 'Iniciante na jornada fitness',
        texto:
          'Exercícios e técnicas variadas, fundamentos para treinar com segurança, consciência corporal, habilidades motoras e confiança para continuar progredindo.',
        imagem: '/img/ex-iniciante',
      },
      {
        titulo: 'Atleta',
        texto:
          'Performance, técnicas avançadas, prevenção de lesões, recuperação mais rápida, resistência, força, flexibilidade e mentalidade esportiva.',
        imagem: '/img/ex-atleta',
      },
    ],
    dor: {
      titulo: 'O exercício físico é o elixir da vida',
      paragrafos: [
        'Viver uma vida longa, saudável e plena é o que mais desejamos. Mas o que você tem feito hoje para que os próximos anos tenham qualidade?',
        'É fácil ficar preso na rotina, ceder às justificativas e adiar os esforços para o futuro, esquecendo que o tempo é um recurso que não volta.',
        'O momento de agir é agora. O exercício fortalece o corpo e nutre a mente: é a base sólida de uma vida longa e plena.',
        'Dê o primeiro passo com o programa de exercícios desenvolvido pelo Dr. Keller.',
      ],
      cta: 'Viva essa transformação',
    },
    modulosTitulo: 'O que você encontra no programa',
    modulos: [
      {
        titulo: 'Estabilidade, flexibilidade e equilíbrio',
        texto: 'Comece fortalecendo sua base: os pilares que sustentam o progresso e reduzem o risco de lesão.',
      },
      {
        titulo: 'Cardio leve a moderado',
        texto: 'Caminhadas energéticas e corridas leves para aumentar a resistência e cuidar do coração.',
      },
      {
        titulo: 'Cardio de alta intensidade, aeróbico e anaeróbico',
        texto: 'Intervalos intensos, sprints e circuitos para elevar a capacidade cardiovascular.',
      },
      {
        titulo: 'Força muscular',
        texto: 'Pesos livres, máquinas ou o peso do corpo, para postura, resistência e funcionalidade no dia a dia.',
      },
      {
        titulo: 'Hipertrofia muscular',
        texto: 'Como manipular volume, intensidade e frequência para estimular o crescimento muscular.',
      },
    ],
    modulosImagens: ['/img/ex-iniciante', '/img/ex-corrida', '/img/ex-atleta'],
    extra: {
      titulo: 'Aos 25 anos somos todos imortais',
      paragrafos: [
        'Pensar sobre o nosso declínio físico e mental parece mórbido, mas não pensar no problema não faz com que ele desapareça.',
        'Repense suas escolhas e assuma a responsabilidade pela sua saúde e pelo seu bem-estar.',
      ],
      cta: 'Eu quero viver mais e melhor',
    },
    faq: [
      {
        pergunta: 'Há requisitos para participar?',
        resposta:
          'Não. O programa atende todos os níveis de condicionamento físico, do iniciante ao atleta experiente.',
      },
      {
        pergunta: 'Preciso de equipamento?',
        resposta:
          'Não é necessário equipamento especial. Muitos exercícios usam o peso do corpo ou itens básicos de academia, como halteres, kettlebells e elásticos. Sem academia, há opções para fazer em casa ou ao ar livre.',
      },
    ],
    checkout: 'https://pay.hotmart.com/A89661114B',
  },
]

export function acharCurso(rota: string) {
  return CURSOS.find((c) => c.rota === rota)
}
