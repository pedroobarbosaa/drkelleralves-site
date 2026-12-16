import { CURSOS } from '../dados/cursos'
import { EMAIL, REDES, TELEFONE_CLINICA } from '../dados/site'

/** Schema.org por rota. Médico + clínica em todas; Course nas páginas de curso. */
export function jsonLd(rota: string, base: string) {
  const medico = {
    '@type': 'Physician',
    '@id': `${base}/#medico`,
    name: 'Dr. Keller Alves',
    url: base,
    image: `${base}/img/keller-retrato.webp`,
    medicalSpecialty: ['Neurosurgery', 'Neurology'],
    description:
      'Neurocirurgião e neurologista em Brasília. Criador da abordagem Medicina para a Vida e do Programa ReMind.',
    telephone: TELEFONE_CLINICA,
    email: EMAIL,
    address: { '@type': 'PostalAddress', addressLocality: 'Brasília', addressRegion: 'DF', addressCountry: 'BR' },
    sameAs: REDES.map((r) => r.url),
    identifier: 'CRM 8550-DF',
  }
  const grafo: object[] = [medico]
  const curso = CURSOS.find((c) => c.rota === rota)
  if (curso) {
    grafo.push({
      '@type': 'Course',
      name: curso.nome,
      description: curso.sub,
      url: `${base}${curso.rota}`,
      provider: { '@id': `${base}/#medico` },
      inLanguage: 'pt-BR',
      offers: { '@type': 'Offer', price: '397.00', priceCurrency: 'BRL', url: curso.checkout, category: 'Paid' },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online' },
    })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo })
}
