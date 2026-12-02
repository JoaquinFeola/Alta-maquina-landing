/**
 * Tipos de página web. Se muestran como tickets, sin precio:
 * cada uno se presupuesta a medida.
 * Para sumar un tipo, agregá una entrada.
 */
export interface PaginaWeb {
  id: string;
  nombre: string;
  descripcion: string;
  para: string;
  incluye: string[];
  noIncluye?: string[];
}

export const notaDominio = 'El dominio lo contrata y lo paga el cliente, a su nombre.';

export const paginasWeb: PaginaWeb[] = [
  {
    id: 'landing',
    nombre: 'Landing page',
    descripcion: 'Una página para presentar tu negocio, producto o servicio.',
    para: 'Para negocios chicos que necesitan estar en internet',
    incluye: [
      'Hasta 5 secciones',
      'Adaptada para celulares',
      'Botón de WhatsApp',
      'Formulario de contacto',
      'Sitio seguro (SSL)',
      'Optimización básica para Google',
      'Publicación online',
    ],
    noIncluye: ['Tienda online', 'Panel administrador', 'Sistema de turnos'],
  },
  {
    id: 'institucional',
    nombre: 'Web institucional',
    descripcion: 'Un sitio completo, con varias páginas, para empresas y estudios.',
    para: 'Para empresas, estudios y negocios más grandes',
    incluye: [
      'Hasta 5 páginas internas',
      'Adaptado para celulares',
      'Formulario de contacto',
      'Botón de WhatsApp',
      'Galería de imágenes',
      'Google Maps',
      'Optimización para Google',
      'Sitio seguro (SSL)',
    ],
    noIncluye: ['Tienda online', 'Sistemas a medida'],
  },
  {
    id: 'catalogo',
    nombre: 'Catálogo online',
    descripcion: 'Tus productos ordenados por categoría, con consulta por WhatsApp.',
    para: 'Para emprendimientos y tiendas chicas',
    incluye: [
      'Catálogo de productos',
      'Categorías y filtros',
      'Imágenes de cada producto',
      'Consulta por WhatsApp',
      'Adaptado para celulares',
      'Optimización básica para Google',
    ],
    noIncluye: ['Pagos online', 'Stock', 'Facturación'],
  },
  {
    id: 'turnos',
    nombre: 'Turnos online',
    descripcion: 'Tus clientes reservan solos y vos administrás la agenda.',
    para: 'Para profesionales y negocios que trabajan con turnos',
    incluye: [
      'Todo lo de la web institucional',
      'Calendario con horarios libres',
      'Reservas online',
      'Confirmación de turno',
      'Administración de turnos',
    ],
    noIncluye: ['Pagos online'],
  },
  {
    id: 'tienda',
    nombre: 'Tienda online',
    descripcion: 'Vendé las 24 horas con carrito y pagos online.',
    para: 'Para vender productos por internet',
    incluye: [
      'Carrito de compras',
      'Pagos online',
      'Panel administrador',
      'Carga de productos y categorías',
      'Seguimiento de pedidos',
      'Adaptada para celulares',
      'Optimización para Google',
    ],
    noIncluye: ['App de celular'],
  },
  {
    id: 'medida',
    nombre: 'Web a medida',
    descripcion: 'Plataformas y sistemas para ideas que necesitan algo propio.',
    para: 'Para proyectos con funciones especiales',
    incluye: [
      'Análisis del proyecto',
      'Diseño propio',
      'Funciones a medida',
      'Preparada para crecer',
    ],
  },
];

/** Mantenimiento mensual, después de publicar. Sin precio. */
export interface Mantenimiento {
  id: string;
  nombre: string;
  para: string;
  incluye: string[];
  noIncluye?: string[];
}

export const mantenimientos: Mantenimiento[] = [
  {
    id: 'basico',
    nombre: 'Mantenimiento básico',
    para: 'Tu sitio online y seguro',
    incluye: ['Sitio online 24/7', 'Mantenimiento técnico', 'Seguridad del sitio', 'Monitoreo'],
    noIncluye: ['Cambios de contenido', 'Secciones nuevas'],
  },
  {
    id: 'profesional',
    nombre: 'Mantenimiento profesional',
    para: 'Lo de básico, más cambios todos los meses',
    incluye: [
      'Todo lo del básico',
      'Hasta 3 cambios por mes',
      'Textos, imágenes e información',
      'Soporte por WhatsApp',
    ],
    noIncluye: ['Páginas nuevas', 'Rediseño'],
  },
];
