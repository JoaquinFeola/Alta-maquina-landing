export interface Paso {
  titulo: string;
  texto: string;
}

export const pasos: Paso[] = [
  {
    titulo: 'Nos contás',
    texto: 'Qué necesitás, qué hacés hoy a mano y qué querés cambiar. Escuchamos tu idea antes de proponer nada.',
  },
  {
    titulo: 'Lo diseñamos juntos',
    texto: 'Definimos la estructura, el estilo y las funciones. Vos participás en cada decisión.',
  },
  {
    titulo: 'Lo hacemos',
    texto: 'Te mostramos avances en cada etapa para que puedas opinar mientras se construye.',
  },
  {
    titulo: 'Lo dejamos andando',
    texto: 'Probamos todo, hacemos los ajustes finales, lo publicamos y te enseñamos a usarlo.',
  },
];
