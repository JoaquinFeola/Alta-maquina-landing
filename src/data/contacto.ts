export interface Red {
  nombre: string;
  url: string;
  /** Nombre del ícono en src/components/Icono.astro */
  icono: 'instagram' | 'facebook' | 'mail';
}

export const email = 'altamaquinassb@gmail.com';

export const redes: Red[] = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/altamaquina.software/', icono: 'instagram' },
  { nombre: 'Facebook', url: 'https://www.facebook.com/altamaquina.sb/', icono: 'facebook' },
  { nombre: 'Mail', url: `mailto:${email}?subject=Consulta desde la web`, icono: 'mail' },
];

export const nombreContacto = 'Joaquín Feola';
