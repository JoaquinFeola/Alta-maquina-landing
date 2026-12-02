export interface NavLink {
  label: string;
  href: string;
}

/** Links del encabezado. Apuntan a secciones de la home. */
export const navPrincipal: NavLink[] = [
  { label: 'Qué hacemos', href: '/#hacemos' },
  { label: 'Páginas web', href: '/#paginas-web' },
  { label: 'Cómo trabajamos', href: '/#como' },
  { label: 'Preguntas', href: '/preguntas-frecuentes' },
];

/** Links del pie. */
export const navPie: NavLink[] = [
  { label: 'Preguntas frecuentes', href: '/preguntas-frecuentes' },
  { label: 'Términos y condiciones', href: '/terminos-y-condiciones' },
  { label: 'Privacidad', href: '/privacidad' },
];
