import type { FAQItem } from '../data/faq';
import { lineas } from '../data/lineas';
import { email, redes } from '../data/contacto';

interface Opciones {
  siteURL: string;
  description: string;
  faqs?: FAQItem[];
  /** Para páginas internas: nombre y ruta, para las migas de pan */
  pagina?: { titulo: string; ruta: string };
}

export function getSchemas({ siteURL, description, faqs, pagina }: Opciones) {
  const schemas: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'altamaquina',
      url: siteURL,
      logo: `${siteURL}/favicon.svg`,
      email,
      description,
      areaServed: { '@type': 'Country', name: 'Argentina' },
      sameAs: redes.filter((r) => r.url.startsWith('http')).map((r) => r.url),
      makesOffer: lineas.map((l) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: l.nombre, description: l.texto },
      })),
    },
  ];

  if (pagina) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: siteURL },
        { '@type': 'ListItem', position: 2, name: pagina.titulo, item: `${siteURL}${pagina.ruta}` },
      ],
    });
  }

  if (faqs?.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.pregunta,
        acceptedAnswer: { '@type': 'Answer', text: f.respuesta },
      })),
    });
  }

  return schemas;
}
