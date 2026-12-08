/**
 * Las líneas de trabajo que muestra la home, todas al mismo nivel.
 * Para sumar una línea, agregá una entrada. `arte` elige el dibujo
 * (ver src/components/home/ArteLinea.astro) y `estilo` el color del bloque.
 */
export interface Linea {
  id: string;
  nombre: string;
  titulo: string;
  texto: string;
  arte: 'sistema' | 'web' | 'arca' | 'app';
  estilo: 'tinta' | 'papel' | 'hundido' | 'rosa';
  /** Columnas de 12 que ocupa en escritorio */
  ancho: 5 | 6 | 7 | 12;
  etiqueta?: string;
}

export const lineas: Linea[] = [
  {
    id: 'sistemas',
    nombre: 'Sistemas de gestión',
    titulo: 'Lo que hoy anotás en un cuaderno.',
    texto: 'Stock, caja, turnos, pedidos o producción, en un sistema hecho para cómo trabajás.',
    arte: 'sistema',
    estilo: 'tinta',
    ancho: 7,
  },
  {
    id: 'web',
    nombre: 'Páginas web',
    titulo: 'Que te encuentren y te escriban.',
    texto: 'Landing pages, sitios institucionales, catálogos, turnos online y tiendas. Adaptadas al celular y listas para Google.',
    arte: 'web',
    estilo: 'papel',
    ancho: 5,
  },
  {
    id: 'arca',
    nombre: 'Integración con ARCA',
    titulo: 'Facturá sin salir de tu sistema.',
    texto: 'La factura A o B sale aprobada en el momento de cobrar.',
    arte: 'arca',
    estilo: 'hundido',
    ancho: 5,
  },
  {
    id: 'apps',
    nombre: 'Apps de celular',
    titulo: 'Tu negocio en el bolsillo.',
    texto: 'Apps para vender y controlar desde el celular. Estamos terminando altamaquina app, para emprendedores.',
    arte: 'app',
    estilo: 'rosa',
    ancho: 7,
    etiqueta: 'Próximamente',
  },
];

/** Lo que corre en la cinta rosa debajo del hero. */
export const cinta: string[] = [
  'Sistemas de gestión',
  'Páginas web',
  'Integración con ARCA',
  'Apps de celular',
  'Turnos online',
  'Tiendas online',
  'Stock y caja',
];
