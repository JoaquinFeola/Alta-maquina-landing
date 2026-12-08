export interface Red {
  nombre: string;
  url: string;
  /** Nombre del ícono en src/components/Icono.astro */
  icono: 'instagram' | 'facebook' | 'mail';
}

export const email = 'altamaquinassb@gmail.com';

/**
 * Número de WhatsApp con código de país y área, sin espacios ni signos
 * (por ejemplo '5491112345678'). Mientras esté vacío, los botones de WhatsApp no se muestran.
 */
export const whatsapp = '';

export const whatsappUrl = whatsapp
  ? `https://wa.me/${whatsapp}?text=${encodeURIComponent('Hola, vengo de la web de altamaquina.')}`
  : '';

export const redes: Red[] = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/altamaquina.software/', icono: 'instagram' },
  { nombre: 'Facebook', url: 'https://www.facebook.com/altamaquina.sb/', icono: 'facebook' },
  { nombre: 'Mail', url: `mailto:${email}?subject=Consulta desde la web`, icono: 'mail' },
];

export const nombreContacto = 'Joaquín Feola';

/** La promesa de respuesta, confirmada. */
export const respuesta = 'Te respondemos por WhatsApp en el día, de lunes a sábado.';
