export interface FAQItem {
  pregunta: string;
  respuesta: string;
}

/** Preguntas frecuentes. Se muestran en la home y en /preguntas-frecuentes. */
export const faq: FAQItem[] = [
  {
    pregunta: '¿Cuánto cuesta hacer una página web?',
    respuesta:
      'Depende del tipo de proyecto: no es lo mismo una landing page que una tienda online o un sistema de turnos. Contanos qué necesitás y te pasamos un presupuesto por escrito, ítem por ítem, sin cargo y sin compromiso.',
  },
  {
    pregunta: '¿Cuánto tarda en estar lista mi página web?',
    respuesta:
      'Depende de la complejidad. Una landing page puede estar lista en 1 a 2 semanas. Una web institucional o una tienda online, entre 3 y 6 semanas. Te mostramos avances en cada etapa para que puedas opinar y el resultado sea lo que necesitás.',
  },
  {
    pregunta: '¿Necesito comprar un dominio y hosting?',
    respuesta:
      'El dominio lo contrata y lo paga el cliente, a su nombre. Te ayudamos a elegirlo y configuramos el hosting para que tu sitio esté online sin que tengas que ocuparte de la parte técnica.',
  },
  {
    pregunta: '¿Qué incluye el mantenimiento web?',
    respuesta:
      'El mantenimiento básico mantiene tu sitio online y seguro: actualizaciones de seguridad, mantenimiento técnico y monitoreo. El profesional suma hasta 3 cambios por mes en textos, imágenes e información, y soporte por WhatsApp. Si necesitás una sección o una página nueva, se presupuesta aparte.',
  },
  {
    pregunta: '¿Puedo actualizar el contenido de mi web yo mismo?',
    respuesta:
      'Sí, según el tipo de página. Las tiendas online y los proyectos a medida pueden llevar un panel para que cambies textos, imágenes y productos sin conocimientos técnicos. Si preferís que lo hagamos nosotros, para eso está el mantenimiento mensual.',
  },
  {
    pregunta: '¿Atienden clientes de toda Argentina?',
    respuesta:
      'Sí, trabajamos con clientes de todo el país. Todo el proceso se puede hacer a distancia: consultas, diseño, desarrollo y entrega.',
  },
];
