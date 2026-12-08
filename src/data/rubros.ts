/**
 * Rubros que se pueden elegir en el local de la home. Cada uno cambia el color
 * de las paredes, la alfombra, los muebles propios del rubro y lo que muestran
 * las pantallas. Sumar un rubro es agregar una entrada acá y sus muebles en
 * src/components/local/dibujo.ts (función `decorado`).
 */
export type RubroId = 'ferreteria' | 'peluqueria' | 'emprendimiento';

export interface Rubro {
  id: RubroId;
  nombre: string;
  /** Lo que muestra el sistema de ejemplo en la pantalla */
  sistema: string;
  /** Título de la página web de ejemplo */
  web: string;
  /** Lo que muestra la app de ejemplo */
  app: string;
  colores: { paredIzq: string; paredDer: string; alfombra: string };
}

export const rubros: Rubro[] = [
  {
    id: 'ferreteria',
    nombre: 'Ferretería',
    sistema: 'Stock y caja',
    web: 'Ferretería',
    app: 'Pedidos',
    colores: { paredIzq: '#FFFFFF', paredDer: '#E4E0F5', alfombra: '#CFC8F2' },
  },
  {
    id: 'peluqueria',
    nombre: 'Peluquería',
    sistema: 'Turnos',
    web: 'Peluquería',
    app: 'Mis turnos',
    colores: { paredIzq: '#FBD6DE', paredDer: '#FFFFFF', alfombra: '#FFFFFF' },
  },
  {
    id: 'emprendimiento',
    nombre: 'Emprendimiento',
    sistema: 'Pedidos y envíos',
    web: 'Velas de soja',
    app: 'Ventas',
    colores: { paredIzq: '#E4E0F5', paredDer: '#FFFFFF', alfombra: '#FBD6DE' },
  },
];
