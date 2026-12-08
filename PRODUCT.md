# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dueños de comercios y emprendedores de Argentina, sin tiempo para leer: ferreterías, kioscos, almacenes, profesionales con turnos, estudios, y emprendedores que venden por Instagram o en ferias. Llegan con un problema concreto (lo anotan en un cuaderno, no tienen web, quieren facturar desde su sistema) y necesitan entender rápido si altamaquina se los puede resolver y cómo escribir.

## Product Purpose

altamaquina hace software a medida para comercios y emprendedores: sistemas de gestión, páginas web, integraciones con ARCA (ex AFIP) y apps de celular. La web existe para que el comerciante vea, con pantallas y objetos de su mostrador, qué se le puede hacer, y se contacte. Éxito: el visitante escribe por WhatsApp o manda el formulario con su consulta.

## Positioning

Software hecho por una persona que habla como el que te instala el sistema en el local: concreto, de vos, con ejemplos del rubro y presupuesto por escrito ítem por ítem. No es una agencia ni vende un producto empaquetado: las cuatro líneas tienen el mismo peso y el sistema de stock para ferreterías es un ejemplo de lo que se puede hacer, no un producto con precio.

## Operating Context

- Contacto: WhatsApp y formulario de contacto (`src/pages/api/contact.ts`) al mismo nivel. También mail (altamaquinassb@gmail.com), Instagram y Facebook (`src/data/contacto.ts`). Persona de contacto: Joaquín Feola.
- Promesa de soporte confirmada: "Te respondemos por WhatsApp en el día, de lunes a sábado".
- Trabajo 100 % a distancia con clientes de todo el país: consulta, diseño, desarrollo y entrega.
- Proceso en cuatro pasos (`src/data/proceso.ts`): nos contás, lo diseñamos juntos, lo hacemos, lo dejamos andando.
- El dominio lo contrata y lo paga el cliente, a su nombre. Después de publicar hay mantenimiento mensual básico o profesional.

## Capabilities and Constraints

- Líneas: Sistemas de gestión, Páginas web, Integración con ARCA, Apps de celular (`src/data/lineas.ts`). Tipos de página web y mantenimientos en `src/data/paginas-web.ts`.
- Sin precios en el sitio: todo se presupuesta a medida.
- altamaquina app: proyecto propio para emprendedores, con los datos en su propio Google Drive. Próximamente; se presenta como idea.
- Lo hace una sola persona. La web dice "nosotros" como marca, pero no inventa un equipo ni promete capacidad de agencia.
- No hay servicio técnico de PC: no aparece en la web ni en los legales. `/servicio-tecnico` redirige a la home.
- Stack existente: Astro + Tailwind, desplegado en Cloudflare. Cada línea, proyecto o sistema nuevo se suma como entrada en `src/data/`, sin tocar el diseño. Primero se aprueba el diseño; la actualización de Astro y Tailwind viene después.
- Pendiente: número de WhatsApp (no está en `src/data/contacto.ts`).
- Pendiente: reescribir términos y privacidad para software de gestión, facturación con ARCA, guardado en Google Drive y datos de clientes.

## Brand Commitments

El libro de marca vive en `docs/marca/README.md` y las decisiones en `docs/marca/DECISIONES.md`; son la fuente de verdad visual y de voz. Compromisos de producto que no se negocian:

- La marca se escribe **altamaquina**: minúscula, una palabra, sin tilde, también al principio de oración. Productos propios: "altamaquina app".
- Voz de vos, concreta y verificable. Números en formato argentino (`$ 25.000`, `1.240 u`, `27/11/2026`). "ARCA (ex AFIP)" la primera vez por página. Sin exclamaciones, emoji ni frases de marketing vacías ("soluciones", "potenciá", "innovador"). Botones con verbo.
- Logo am. y paleta Talonario según el libro de marca.

## Evidence on Hand

- Contenido real en `src/data/`: líneas, tipos de página web, mantenimientos, proceso, preguntas frecuentes.
- Logo y fuentes en `docs/marca/logo/` y `docs/marca/fuentes/`.
- No hay todavía: clientes que se puedan nombrar, testimonios, capturas reales de sistemas, fotos de comercios ni estadísticas. No se inventan. Las pantallas dibujadas de sistemas de ejemplo reemplazan a las capturas hasta que existan.
- Proyectos propios hechos y sin vender: faltan nombres, descripción y capturas. Se muestran como proyectos, sin precio y sin clientes inventados.

## Product Principles

1. Mostrar antes que explicar: el comerciante entiende con una pantalla de su rubro, no con un párrafo.
2. Cada frase se puede verificar. Si no hay dato, cliente o captura real, no se inventa.
3. Las cuatro líneas pesan lo mismo; ninguna es el producto principal.
4. Prometer lo que una persona puede cumplir.
5. Crecer por datos: sumar una línea o un proyecto no exige rediseñar.

## Accessibility & Inclusion

Texto con contraste 4,5:1 en ambos temas, foco visible en todo lo interactivo, estados que no dependen solo del color, controles de 44 px de alto como mínimo y movimiento solo con `prefers-reduced-motion: no-preference`, con botón para pausarlo.
