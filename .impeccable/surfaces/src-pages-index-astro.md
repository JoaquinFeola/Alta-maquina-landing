---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Home

Modo: Persuade. Público: dueños de comercio y emprendedores sin tiempo para leer. Acción: escribir por WhatsApp o mandar el formulario, al mismo nivel. Prueba disponible: ninguna captura ni cliente real todavía; todo lo dibujado es de ejemplo y se dice. Restricciones: paleta Talonario, logo am., movimiento y collage; sin tickets, etiquetas colgantes ni talonario; dejar lugares para imágenes o videos reales de sistemas (`media` en `src/data/lineas.ts`).

## Direction contract

THESIS: La home es el local del visitante en miniatura isométrica, y altamaquina lo amuebla con software; elegís el rubro y el local se rearma. Rechaza la landing de agencia (titular + captura + fila de tarjetas iguales) y el mundo de mostrador.

OWN-WORLD: Fondo carbónico en hero, páginas web y proceso; las secciones de lectura (líneas, proyectos, preguntas) alternan en papel para dar respiro, siempre con piezas del local encima, y el cierre va en rosa. Salas isométricas planas sin degradé: piso en damero lila y blanco, paredes blancas y lila, losa rosa, contornos en tinta oscura `#2A1F70` de 2 px redondeados. Los objetos son calcos con borde, que caen y se asientan una vez. Paneles redondeados (14 px) con sombra suave desplazada, chips de rubro, pines numerados rosas sobre los objetos. Sofia Sans en dos pesos extremos (900 para títulos, 400/650 para texto), números tabulares.

STORY: El visitante ve un local como el suyo, entiende que cada pieza de software (sistema, web, ARCA, app) se pone a medida en su negocio, ve que atiende una persona que contesta en el día y escribe.

FIRST VIEWPORT: Tres columnas sobre carbónico. Izquierda (4/12): titular "Software con la forma de tu negocio.", bajada y los dos botones (WhatsApp y Pedir presupuesto). Centro (5/12): el local isométrico grande, con los cuatro objetos de software y pines 1–4; debajo, la barra de rubros (Ferretería, Peluquería, Emprendimiento). Derecha (3/12): panel "Te contesta Joaquín" con el horario y panel "En tu local" con los cuatro objetos numerados que llevan a cada línea.

FORM: Sala isométrica decorable (challenger cyworld-minihompy-room, mano "bolder", reroll 1), seed 771d514d. Interacción firma: cambiar de rubro reamuebla el local (los muebles del rubro salen y caen los nuevos; las pantallas cambian su contenido) y cada objeto se levanta y nombra su línea al pasar o enfocar. El proceso se cuenta con el mismo local en cuatro etapas (vacío, plano, armado, encendido).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Abierto

- Número de WhatsApp: falta en `src/data/contacto.ts`; mientras falte, el botón de WhatsApp no se muestra.
- Videos o imágenes reales de sistemas para `media`.
