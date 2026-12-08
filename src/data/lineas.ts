/**
 * Las líneas de trabajo que muestra la home, todas al mismo nivel.
 * Para sumar una línea, agregá una entrada.
 *
 * - `objeto`: qué objeto del local la representa (ver src/components/local/dibujo.ts).
 * - `tono`: color del panel de la línea.
 * - `media`: imagen o video real del sistema. Mientras no haya, se muestra el objeto
 *   del local dibujado. Los archivos van en /public (por ejemplo /media/stock.mp4).
 */
import type { ObjetoId } from '../components/local/dibujo';

export interface Media {
  tipo: 'imagen' | 'video';
  src: string;
  /** Qué se ve, para quien no puede verlo */
  alt: string;
  /** Imagen fija para los videos, mientras cargan */
  poster?: string;
}

export interface Linea {
  id: string;
  nombre: string;
  titulo: string;
  texto: string;
  /** Ejemplos concretos de lo que se puede hacer */
  ejemplos: string[];
  objeto: ObjetoId;
  tono: 'tinta' | 'rosa' | 'lila' | 'papel';
  media?: Media;
  etiqueta?: string;
}

export const lineas: Linea[] = [
  {
    id: 'sistemas',
    nombre: 'Sistemas de gestión',
    titulo: 'Lo que hoy anotás en un cuaderno.',
    texto: 'Stock, caja, turnos, pedidos o producción, en un sistema hecho para cómo trabajás.',
    ejemplos: ['Te avisa cuando la cinta aisladora baja de 10 unidades', 'Cierre de caja al final del día'],
    objeto: 'sistemas',
    tono: 'tinta',
  },
  {
    id: 'web',
    nombre: 'Páginas web',
    titulo: 'Que te encuentren y te escriban.',
    texto: 'Landing pages, sitios institucionales, catálogos, turnos online y tiendas. Adaptadas al celular y listas para Google.',
    ejemplos: ['Botón de WhatsApp en cada página', 'Tus productos con foto y precio', 'Turnos que se reservan solos'],
    objeto: 'web',
    tono: 'papel',
  },
  {
    id: 'arca',
    nombre: 'Integración con ARCA',
    titulo: 'Facturá sin salir de tu sistema.',
    texto: 'La factura A o B sale aprobada por ARCA en el momento de cobrar.',
    ejemplos: ['Factura electrónica desde la misma venta', 'Factura A o B, según a quién le vendés'],
    objeto: 'arca',
    tono: 'lila',
  },
  {
    id: 'apps',
    nombre: 'Apps de celular',
    titulo: 'Tu negocio en el bolsillo.',
    texto: 'Apps para vender y controlar desde el celular. Estamos terminando altamaquina app, para emprendedores.',
    ejemplos: ['Cargás una venta en la feria y se descuenta del stock', 'Tus datos quedan en tu propio Google Drive'],
    objeto: 'app',
    tono: 'rosa',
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
