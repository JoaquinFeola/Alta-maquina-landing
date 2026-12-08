# Decisiones de marca

Registro de lo que se decidió en el rediseño, por qué y qué se descartó. El libro de marca (`README.md`) dice cómo se aplica; este archivo explica de dónde sale. Cada decisión nueva suma una entrada con fecha.

Design system navegable: https://claude.ai/artifact/CxUJu3RedXKfhufEwy3p7G

## 27/11/2026

### Alcance de la web
- **Decisión:** la web vende tres líneas: altamaquina stock (ferreterías, kioscos, almacenes), altamaquina app para emprendedores con los datos guardados en su propio Google Drive (próximamente, solo se presenta como idea) y desarrollo a medida (sistemas, landing pages, integraciones con ARCA).
- **Se saca:** el servicio técnico de PC. Hoy no se puede sostener. Sale de la web, de los componentes y de los legales.
- **Pendiente:** reescribir términos y privacidad para el software de stock, la facturación con ARCA, el guardado en Google Drive y los datos de clientes que se manejan.

### Dirección visual: Mostrador
- **Decisión:** la identidad sale del mostrador del cliente: etiqueta de precio, ticket de caja, planilla de inventario y talonario de facturas.
- **Por qué:** la web tiene que parecer de una organización que vende un producto concreto, no una plantilla genérica de agencia. Los objetos del mostrador los reconoce cualquier comerciante.
- **Se saca de la web actual:** orbes difuminados, glassmorphism, texto con degradé, badge que late, estadísticas de relleno, mockup de navegador y filas de tarjetas iguales con ícono.

### Nombre
- **Decisión:** se escribe **altamaquina**: una palabra, en minúscula y sin tilde, incluso al principio de una oración. Los productos se nombran "altamaquina stock" y "altamaquina app".

### Tipografía
- **Decisión:** Sofia Sans Extra Condensed para títulos y precios, Sofia Sans para el texto. Se sirven desde el propio dominio (`fuentes/`).
- **Por qué:** la condensada recuerda a los carteles de precio y a la letra de góndola, y una sola familia en dos anchos mantiene todo coherente.

### Logo: am.
- **Decisión:** monograma **am.**: a y m con trazo parejo que comparten el palo, más un punto cuadrado rosa en la línea de base. Es la variante "con punto" original. El nombre va en display 800 y está pasado a curvas. Archivos en `logo/`.
- **Descartado:** la primera ronda de pictogramas (pila de cajas, etiqueta, ticket, cinta), porque no convencieron. Quedaron en `descartados/`. También se exploraron variantes del monograma (ver `exploraciones/logos-altamaquina.html`), pero se volvió a la original.

### Paleta: Talonario
- **Decisión:** carbónico `#33268A` como color de marca (token `tinta`) y duplicado rosa `#FF5C7A` como único acento (token `duplicado`), tomados de la copia en carbónico y el duplicado rosa del talonario.
- **Descartado:** azul marino con amarillo, por genérico. Las otras opciones evaluadas (Cartón, Almacén, Calculadora, Sello) están en `exploraciones/paletas-altamaquina.html`.
- **Regla:** el rosa no se usa como texto sobre papel, porque no llega al contraste mínimo.

### Elementos firma
- **Decisión:** tres componentes propios: Etiqueta (etiqueta colgante con punta y agujero), Ticket (los planes se muestran como ticket de caja) y Stock (lista de productos reales del rubro con nivel de stock). Se usa una sola sombra (`sombra-papel`) y radios chicos (3, 6 y 999 px).

### Voz
- **Decisión:** de vos, concreto y verificable. Ejemplos del rubro, números en formato argentino y "ARCA (ex AFIP)". Sin signos de exclamación, emoji ni frases de marketing vacías. La tabla de reemplazos está en el libro de marca.

### Orden de trabajo
- **Decisión:** primero se diseña hasta que el diseño quede aprobado. Recién después se actualizan Astro y Tailwind a la última versión y se refactoriza el código.
- **Requisito del código:** cada producto o sistema nuevo se agrega como una entrada de datos, sin tocar el diseño.

### Posicionamiento: software en general
- **Decisión:** altamaquina hace software en general, no un sistema de stock. La home presenta al mismo nivel sistemas de gestión, páginas web, integración con ARCA y apps de celular.
- **El stock es un ejemplo:** "altamaquina stock" no existe como producto. Se usa como ejemplo de un sistema que podemos hacer (stock para una ferretería), sin precio ni plan. Reemplaza a la línea "altamaquina stock" de "Alcance de la web".
- **Proyectos propios:** hay proyectos hechos que todavía no se vendieron. Se muestran como proyectos, sin precio y sin clientes inventados.
- **Sale:** el ticket "Stock Mostrador" a $ 25.000/mes. El Ticket pasa a usarse para presupuestos de ejemplo.

### Home: versión F "Collage"
- **Decisión:** de las siete versiones de la home (lienzo https://claude.ai/artifact/UCWJM1Hehbi8KQTojZAEG9), se eligió la F. Quedó aprobada después del ajuste del hero. Las anteriores se descartaron por "muy sencillas y muertas".
- **Cómo es:** hero en carbónico con un escenario de piezas del mostrador superpuestas y giradas (pantalla grande de un sistema de ejemplo, factura aprobada por ARCA, celular con la app, etiqueta rosa "A medida"); cinta rosa que corre con lo que hacemos; cuatro bloques de distinto tamaño y color para las cuatro líneas; proyectos como tarjetas giradas; números gigantes de contorno; cierre con una etiqueta rosa gigante.
- **Ajuste:** en el hero la pantalla del sistema pasó a ser grande y completa, al centro, porque no se apreciaba. Al pasar el mouse, cada pieza se endereza y pasa adelante.
- **Reglas del libro de marca que cambia (ya pasadas a `README.md` y al design system):** más de un elemento en movimiento (piezas que flotan, cinta); carbónico en el hero además de los bloques; rosa en superficies grandes (cinta y etiqueta de cierre); piezas giradas; pantallas dibujadas del sistema en lugar de capturas mientras no haya reales.

### Tema oscuro
- **Decisión:** el hero y la banda de cierre quedan en carbónico `#33268A` en los dos temas, porque con `tinta` en lila claro (`#B3A8FF`) el rosa encima pierde fuerza. Se aprobó junto con la versión F.

### Sitio en código
- **Decisión:** la home F pasa al sitio real con Astro 7 y Tailwind 4.3. Se usa el contenido que ya tenía el sitio, reordenado: tipos de página web, mantenimiento, proceso y preguntas frecuentes.
- **Sin precios:** se sacan todos los precios del sitio. Los tipos de página web se muestran como tickets con lo que incluyen y el total "A medida".
- **Preguntas frecuentes:** se mantienen, sin las de servicio técnico. `/servicio-tecnico` redirige a la home.
- **Datos:** líneas, tipos de página web, proyectos, proceso y preguntas viven en `src/data/`. Sumar uno es agregar una entrada.

## 28/11/2026

### Contacto y soporte
- **Decisión:** WhatsApp y el formulario de contacto tienen el mismo peso como vía de contacto.
- **Decisión:** se confirma la promesa "Te respondemos por WhatsApp en el día, de lunes a sábado".
- **Decisión:** altamaquina la lleva una sola persona. La web dice "nosotros" como marca, pero no inventa un equipo.

### Nueva dirección para la web: se abre el rediseño
- **Decisión:** se conservan la paleta Talonario (carbónico `#33268A` y duplicado `#FF5C7A`), el logo am. y el movimiento con collage (piezas superpuestas y giradas, cinta que corre, una home viva y con mucho color).
- **Sale de la web principal:** la idea del mostrador (tickets, etiquetas colgantes y talonario como lenguaje de la página). Esos objetos quedan para las pantallas de los sistemas de stock, no para la home.
- **Abierto:** la tipografía (Sofia Sans no se confirmó) y si se siguen usando las pantallas de sistema dibujadas. Se definen en el rediseño de la home.
- **Autoridad:** cuando exista, `DESIGN.md` (en la raíz) manda sobre este libro de marca en lo visual. Se escribe recién cuando la nueva dirección esté elegida.
- **Consecuencia:** las secciones de `README.md` sobre elementos firma, tipografía y la home F describen la dirección anterior hasta que se actualicen.

## Abiertas

- **Proyectos propios para la sección de trabajos:** faltan nombres, para qué sirve cada uno y capturas reales.
- **Número de WhatsApp:** falta cargarlo en `src/data/contacto.ts`.
