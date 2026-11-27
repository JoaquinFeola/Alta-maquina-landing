Campo de formulario con etiqueta visible, ayuda y estado de error.

## Qué provee el consumidor
- `id` estable, `label` siempre visible (nunca solo placeholder), tipo de input y `autocomplete` correcto (`name`, `email`, `tel`, `organization`).
- Texto de ayuda opcional debajo. En error, la ayuda se reemplaza por el mensaje.

## Reglas
- El error dice qué pasó y cómo arreglarlo: "Falta el arroba. Ejemplo: juan@gmail.com". No "Campo inválido".
- Sin disculpas ni signos de exclamación.
- Borde `linea-fuerte` (3:1). El error cambia el borde a `reponer` y suma texto; nunca es solo color.
