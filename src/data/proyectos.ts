/**
 * Proyectos propios de altamaquina. Se muestran sin precio y sin clientes inventados.
 * Para sumar uno, agregá una entrada. `captura` es la ruta de una imagen en /public;
 * si no hay, se muestra un recuadro con el nombre.
 */
export interface Proyecto {
  id: string;
  nombre: string;
  descripcion: string;
  estado: 'Terminado' | 'En desarrollo' | 'Próximamente';
  captura?: string;
  url?: string;
}

export const proyectos: Proyecto[] = [
  {
    id: 'altamaquina-app',
    nombre: 'altamaquina app',
    descripcion: 'Ventas y stock para emprendedores, con los datos en su propio Google Drive.',
    estado: 'Próximamente',
  },
];
