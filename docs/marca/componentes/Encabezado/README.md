Barra superior del sitio: marca, navegación por producto y un único botón de contacto.

## Qué provee el consumidor
- La lista de links sale de un archivo de datos (`src/data/nav.ts` en el sitio). Agregar un producto nuevo es agregar una entrada, sin tocar el componente.
- `aria-current="page"` en el link activo, que se subraya con `duplicado`.

## Reglas
- Máximo cinco links. Los productos van por nombre ("Stock", "A medida"), no por tecnología.
- Un solo botón, primario, a la derecha: "Pedir presupuesto".
- En móvil los links pasan a un menú; la marca y el botón quedan visibles.
- La marca es el símbolo am. con el nombre al lado (ver Marca). En móvil, si no entra, queda solo el símbolo.
