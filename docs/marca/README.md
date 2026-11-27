altamaquina hace software para comercios y emprendedores de Argentina: sistemas de gestión a medida, páginas web, integraciones con ARCA (ex AFIP) y apps de celular. Ninguna línea va por encima de las otras. El sistema de stock para ferreterías es un ejemplo de lo que hacemos, no un producto con precio.

La identidad sale del mostrador del cliente: la etiqueta de precio, el ticket de caja, la planilla de inventario y, sobre todo, el talonario de facturas: la tinta violeta del carbónico y el rosa de la copia duplicado. La web le habla a dueños de comercio que no tienen tiempo para leer: les muestra, con pantallas y objetos de su mostrador, qué software podemos hacerles. La home es la versión F "Collage" (lienzo https://claude.ai/artifact/UCWJM1Hehbi8KQTojZAEG9): viva y con mucho color, nunca una plantilla quieta.

## Qué vendemos y cómo se nombra

| Línea | Nombre en la web | A quién le habla |
| --- | --- | --- |
| Sistemas | Sistemas de gestión | Comercios que necesitan stock, caja, turnos, pedidos o lo que hoy anotan en un cuaderno. Ejemplo de referencia: stock para una ferretería. |
| Webs | Páginas web | Negocios que necesitan una landing o un sitio con sus precios y su WhatsApp |
| ARCA | Integración con ARCA | Negocios que quieren facturar desde su propio sistema |
| Apps | Apps de celular | Emprendedores que venden por Instagram o en ferias. Proyecto propio: altamaquina app (próximamente), con los datos en su propio Google Drive. |

- Las cuatro líneas tienen el mismo peso en la web. Ninguna es "el producto principal".
- Los proyectos propios (terminados o en desarrollo, todavía sin vender) se muestran como proyectos, sin precio y sin inventar clientes.
- La marca se escribe **altamaquina**: una palabra, en minúscula, sin tilde. También al principio de una oración.
- Los productos propios se nombran como "altamaquina app", con el producto en minúscula. Cada línea o proyecto nuevo suma una fila a esta tabla y una entrada en los datos del sitio; el diseño no cambia.
- El servicio técnico de PC ya no se ofrece. No aparece en la web ni en los legales.

## Voz y textos

Hablamos como el que te instala el sistema en el local: de vos, claro, sin vueltas. Cada frase tiene que poder verificarse.

- **Decí qué hace, con un ejemplo del rubro.** "Te avisa cuando la cinta aisladora baja de 10 unidades" en lugar de "Gestión inteligente de inventario".
- **Números en formato argentino.** `$ 25.000`, `1.240 u`, `3,5 kg`, `27/11/2026`. Cuando hay precio, se ve; si es un "desde", se dice. Los ejemplos y los proyectos propios no llevan precio.
- **ARCA (ex AFIP)** la primera vez que aparece en una página; después, ARCA.
- **Mayúscula solo al principio** de títulos, botones y etiquetas. Nada en TODO MAYÚSCULAS.
- **Sin** signos de exclamación, emoji, "soluciones", "potenciá", "llevá tu negocio al siguiente nivel", "innovador", "de vanguardia" ni estadísticas de relleno ("100% satisfacción").
- **Botones con verbo:** "Probar el sistema", "Pedir presupuesto", "Escribir por WhatsApp".
- **Errores que ayudan:** qué pasó y cómo se arregla, sin pedir disculpas.

| En lugar de | Escribí |
| --- | --- |
| Potenciá tu negocio. Conquistá internet. | Sabé qué tenés, qué vendiste y qué te falta. |
| Soluciones de software a medida para tu empresa | Si tu negocio necesita un sistema que no existe, lo hacemos. |
| Integración AFIP de última generación | Facturá desde el mismo sistema donde cargás la venta. |
| Rápido. Soporte local. | Te respondemos por WhatsApp en el día, de lunes a sábado. |

## Color

La paleta sale del talonario: la copia en carbónico (violeta azulado) y el duplicado rosa. Cualquier comerciante la reconoce y no se parece a la de ningún otro software.

- La página es `papel` con texto en `texto`. Las superficies que se levantan (ticket, tabla de stock, campos) son `papel-alto`. Las bandas alternas son `hundido`.
- `tinta` (el carbónico) es la marca: logo, botón primario, links, el fondo del hero, bloques de las líneas y una banda de cierre (fondo `tinta`, texto `on-tinta`). En tema oscuro el hero y la banda quedan en carbónico `#33268A`.
- `duplicado` (el rosa) es el único acento: el punto del logo, etiquetas, la cinta que corre bajo el hero, un bloque de línea y la etiqueta gigante del cierre. Puede ocupar superficies grandes, pero una por pantalla. Sobre rosa el texto va en `tinta`. Nunca como texto sobre papel.
- `duplicado-suave` es un fondo de apoyo para piezas puntuales, como el ícono de app sobre fondo claro o un bloque de bienvenida. No se usa en bandas enteras.
- `reponer` y `ok` son estados y no decoran. Siempre van con una palabra. `reponer` también marca errores de formulario; es más oscuro y anaranjado que el rosa para no confundirse.
- Bordes de controles en `linea-fuerte`; divisores en `linea`.
- No hay degradés, vidrio esmerilado (glassmorphism), brillos ni orbes de color. Un solo color plano por superficie.

## Logo

- El símbolo es **am.**: la a y la m con un trazo parejo que comparten el palo, y un punto cuadrado en `duplicado`. El logotipo suma "altamaquina" en `display` 800, ya pasado a curvas.
- Versiones en el grupo de assets Logo: logo, negativo, una tinta, símbolo e ícono de app. Reglas de uso en el componente Marca.
- El punto siempre es `duplicado` (salvo la versión de una tinta) y nunca se separa del am.

## Tipografía

- Una familia en dos anchos: **Sofia Sans Extra Condensed** para títulos y precios (`display`) y **Sofia Sans** para el texto (`sans`). Los archivos están en `fuentes/` y en el sitio se sirven desde el propio dominio, igual que hoy con Inter.
- Escala: `display-xl` solo en el hero; `display-l` y `display-m` para secciones; `titulo` para bloques y planes; `precio` para montos. Texto en `cuerpo` (17px), bajadas en `lead`, ayudas en `chico`.
- Los títulos son grandes y apretados. Los números de sección van gigantes y en contorno.
- Cifras tabulares (`font-variant-numeric: tabular-nums`) en precios, cantidades y tablas.
- Líneas de texto de 60 a 70 caracteres como máximo. Títulos con `text-wrap: balance`.
- No resaltes una palabra del título con otro color, cursiva o subrayado.

## Espacio, forma y profundidad

- Espaciado en pasos de 4px: `space-1` a `space-24`. Secciones con `space-24` de padding vertical en escritorio y `space-16` en móvil. Gutter lateral de `space-4` en móvil y `space-12` en escritorio.
- Radios chicos, como objetos de papel: `radius-sm` en campos y etiquetas, `radius-md` en botones y ticket. `radius-pill` solo en la barra de nivel de stock.
- Una sola sombra, `sombra-papel`, para lo que está apoyado arriba de la página (ticket, menús). Las tarjetas no llevan sombra: se separan con `linea` o con un fondo distinto.
- Composición alineada a la izquierda, con una grilla de 12 columnas. No se centra todo.
- Collage: las piezas (pantalla, ticket, celular, etiqueta, tarjetas de proyecto) se superponen y van giradas entre 1,5 y 10 grados. Al pasar el mouse se enderezan y pasan adelante. En móvil se apilan derechas.
- Las cuatro líneas van en bloques de distinto tamaño y color, nunca en una fila de tarjetas iguales.

## Elementos firma

- **Etiqueta**: la etiqueta colgante de precio, con punta y agujero. Marca precios, ofertas y estados.
- **Ticket**: los planes y presupuestos se muestran como un ticket de caja, ítem por ítem, con un total.
- **Pantalla**: la pantalla dibujada de un sistema de ejemplo (menú, tabla con productos reales del rubro, total), sin barras de navegador. Se usa mientras no haya capturas reales; cuando las haya, las reemplazan.
- **Cinta**: una franja rosa que corre con lo que hacemos.

## Imágenes e íconos

- Íconos: Tabler Icons outline, trazo 1,75, en 20 o 24px, color `currentColor`. Solo cuando suman información (WhatsApp, ARCA, Drive, lector de código de barras). Nunca como decoración de cada tarjeta.
- Fotos: comercios reales de clientes (mostradores, góndolas, la caja) cuando las haya. Mientras no haya, sin fotos de stock. El componente Stock hace de imagen.
- Sin emoji, sin ilustraciones 3D, sin personas de banco de imágenes.

## Movimiento

- La home se mueve: al cargar, las piezas del hero entran a su lugar, la venta de ejemplo se arma producto por producto y el total sube; después las piezas flotan y la cinta corre.
- Al hacer scroll, los bloques suben, los tickets se imprimen, las tarjetas de proyecto caen y la etiqueta del cierre entra colgando. Son mejora progresiva: sin soporte del navegador, todo queda quieto y visible.
- Todo se activa solo con `prefers-reduced-motion: no-preference`. La cinta tiene un botón "Pausar movimiento" que frena lo que se mueve solo.
- Las transiciones que responden a lo que hace la persona (abrir un menú, pasar el mouse) duran 150 a 200 ms.

## Accesibilidad

- Todo texto cumple 4,5:1 sobre su fondo en ambos temas; las notas de cada token dicen sobre qué fondos se puede usar.
- Foco visible en todo lo interactivo: anillo `foco` de 2px sólido, separado 2px.
- Los estados nunca dependen solo del color: llevan palabra o ícono.
- Controles de 44px de alto como mínimo.

## Qué no hacemos

Sacamos estas cosas de la web actual y no vuelven: orbes de color difuminados, vidrio esmerilado, texto con degradé azul, violeta y rosa, el badge con punto que late, las estadísticas de relleno ("100% / SEO / Rápido"), el mockup de navegador con barras grises, las capturas inventadas de clientes, la fila de tarjetas iguales con ícono arriba y las flechas agregadas a cada botón.
