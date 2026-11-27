# altamaquina landing

Sitio de altamaquina en Astro + Tailwind, desplegado en Cloudflare.

## Marca y diseño

Antes de tocar diseño, textos o legales, leé `docs/marca/README.md` (libro de marca) y `docs/marca/DECISIONES.md` (qué se decidió, por qué y qué está abierto). Los tokens están en `docs/marca/tokens.json` y los componentes de referencia en `docs/marca/componentes/`.

Reglas que no se negocian:
- La marca se escribe **altamaquina**: minúscula, una palabra.
- Paleta Talonario: `tinta` `#33268A` y `duplicado` `#FF5C7A`. El rosa es acento y nunca va como texto sobre papel.
- Sin degradés, glassmorphism, orbes, texto con degradé ni tarjetas iguales con ícono arriba.
- Textos de vos, concretos, con números en formato argentino y "ARCA (ex AFIP)". Sin exclamaciones ni emoji.
- No hay servicio técnico de PC: no aparece en la web ni en los legales.

## Código

- Cada producto o sistema nuevo se agrega como una entrada en `src/data/`, sin tocar el diseño.
- Primero se aprueba el diseño; la actualización de Astro y Tailwind viene después.
