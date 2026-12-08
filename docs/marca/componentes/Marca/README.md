El logo de altamaquina: el símbolo am. y el logotipo con el nombre.

## Piezas
- **Logo** (`altamaquina-logo.svg`): símbolo + nombre, en `tinta` con el punto en `duplicado`. Es la versión por defecto sobre `papel` y `papel-alto`.
- **Negativo** (`altamaquina-logo-negativo.svg`): letras blancas y punto en `duplicado`, para la banda de `tinta` y fondos oscuros.
- **Una tinta** (`altamaquina-logo-una-tinta.svg`): todo en `tinta`, para sellos, impresión a un color y facturas.
- **Símbolo** (`altamaquina-simbolo.svg`): am. solo, cuando el nombre ya aparece cerca o no hay lugar.
- **Ícono de app** (`altamaquina-icono-app.svg`): am. en blanco sobre un cuadrado de `tinta`, para la app del celular, el favicon y la foto de perfil de redes.

## Construcción
- El símbolo son las letras a y m dibujadas con un trazo parejo que comparten el palo vertical, más un punto cuadrado en `duplicado` apoyado en la línea de base.
- El logotipo es "altamaquina" en `display` peso 800, ya pasado a curvas. El símbolo mide 1,25 veces la altura de las minúsculas del nombre y se apoya en la misma línea de base.
- Separación entre símbolo y nombre: un tercio de la altura del símbolo.

## Uso
- El punto siempre es `duplicado`, salvo en la versión de una tinta. Nunca otro color.
- Área de resguardo: la mitad de la altura del símbolo, alrededor de todo el logo.
- Tamaño mínimo: logo completo 20px de alto; símbolo solo 12px; debajo de eso, ícono de app.
- No se estira, no se rota, no lleva sombra, degradé ni contorno. No va sobre fotos ni sobre fondo `duplicado`.
- En código, usá el SVG inline con `currentColor` para las letras y `var(--duplicado)` para el punto, así cambia solo con el tema.
