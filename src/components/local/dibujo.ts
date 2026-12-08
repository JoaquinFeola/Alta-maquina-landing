/**
 * El local en miniatura isométrica, dibujado con código.
 *
 * Coordenadas del local: x va hacia la pared derecha, y hacia la izquierda,
 * z hacia arriba. El piso mide 10 × 10 y las paredes 7 de alto. Todo se proyecta
 * en 2:1 (isométrico de pixel) con `pt()`. Cada función devuelve un pedazo de
 * SVG como texto, para armar el local completo (home) o recortes (líneas, proceso).
 */
import { rubros, type RubroId } from '../../data/rubros';

export const U = 24;
const H = 7;

/** Colores del dibujo. Fijos en los dos temas: el local siempre se ve igual. */
export const C = {
  tinta: '#33268A',
  oscura: '#2A1F70',
  noche: '#1C1838',
  rosa: '#FF5C7A',
  rosaOsc: '#E0486A',
  rosaSuave: '#FBD6DE',
  rosaMed: '#F5A9BA',
  lila: '#B3A8FF',
  lilaSuave: '#E4E0F5',
  lilaMed: '#CFC8F2',
  blanco: '#FFFFFF',
  papel: '#F5F5F9',
  hundido: '#ECEBF3',
  verde: '#1E6B47',
  verdeClaro: '#6FD6A2',
};

type P3 = [number, number, number?];
const r1 = (n: number) => Math.round(n * 10) / 10;

export function pt(x: number, y: number, z = 0): [number, number] {
  return [r1((x - y) * U), r1(((x + y) * U) / 2 - z * U)];
}
const pts = (ps: P3[]) => ps.map(([x, y, z = 0]) => pt(x, y, z).join(',')).join(' ');
const pol = (ps: P3[], fill: string, extra = '') => `<polygon points="${pts(ps)}" fill="${fill}"${extra ? ' ' + extra : ''}/>`;

interface Caras { top: string; izq: string; der: string }

/** Prisma de x,y,z a x+w,y+d,z+h. Se ven la tapa, la cara izquierda (y+d) y la derecha (x+w). */
export function caja(x: number, y: number, z: number, w: number, d: number, h: number, c: Caras) {
  return (
    pol([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], c.izq) +
    pol([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], c.der) +
    pol([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], c.top)
  );
}

/** Para dibujar en 2D sobre una cara que mira hacia +y (pared derecha, frente de pantallas). Origen: esquina de arriba a la izquierda. */
const caraY = (x: number, y: number, z: number) => {
  const [a, b] = pt(x, y, z);
  return `matrix(1,0.5,0,1,${a},${b})`;
};
/** Para dibujar en 2D sobre una cara que mira hacia +x (pared izquierda, frente de estantes). Origen: (x, y mayor, z de arriba). */
const caraX = (x: number, y: number, z: number) => {
  const [a, b] = pt(x, y, z);
  return `matrix(1,-0.5,0,1,${a},${b})`;
};

const T = (x: number, y: number, s: number, peso: number, color: string, texto: string, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${s}" font-weight="${peso}" fill="${color}"${extra}>${texto}</text>`;

const claro = { top: C.blanco, izq: C.lilaSuave, der: C.lilaMed };
const carton = { top: C.rosaSuave, izq: C.rosaMed, der: '#E98FA4' };
const oscuro = { top: '#2E2858', izq: C.noche, der: '#120F26' };

/* ── Estructura ──────────────────────────────────────────────────────── */

/** Losa, piso en damero y paredes. Los colores de pared y alfombra salen de variables CSS para cambiar con el rubro. */
export function base() {
  let s = '';
  // Losa rosa
  s += caja(-0.5, -0.5, -0.9, 10.5, 10.5, 0.9, { top: C.rosa, izq: C.rosa, der: C.rosaOsc });
  // Piso en damero 2 × 2
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 5; j++) {
      const x = i * 2, y = j * 2;
      s += pol([[x, y], [x + 2, y], [x + 2, y + 2], [x, y + 2]], (i + j) % 2 ? C.lilaSuave : C.blanco);
    }
  s += pol([[0, 0], [10, 0], [10, 10], [0, 10]], 'none', `stroke="${C.oscura}" stroke-width="2"`);
  // Paredes con espesor
  const paredIzq = 'var(--pared-izq, #FFFFFF)';
  const paredDer = 'var(--pared-der, #E4E0F5)';
  s += `<g stroke="${C.oscura}" stroke-width="2" stroke-linejoin="round">`;
  s += pol([[-0.5, -0.5, H], [0, -0.5, H], [0, 0, H], [-0.5, 0, H]], C.blanco);
  s += pol([[0, -0.5, 0], [10, -0.5, 0], [10, -0.5, H], [0, -0.5, H]], 'none', 'stroke="none"');
  // Pared derecha (plano y = 0)
  s += pol([[0, 0, 0], [10, 0, 0], [10, 0, H], [0, 0, H]], paredDer);
  s += pol([[10, -0.5, 0], [10, 0, 0], [10, 0, H], [10, -0.5, H]], C.lilaMed);
  s += pol([[0, -0.5, H], [10, -0.5, H], [10, 0, H], [0, 0, H]], C.blanco);
  // Pared izquierda (plano x = 0)
  s += pol([[0, 0, 0], [0, 10, 0], [0, 10, H], [0, 0, H]], paredIzq);
  s += pol([[-0.5, 10, 0], [0, 10, 0], [0, 10, H], [-0.5, 10, H]], C.lilaSuave);
  s += pol([[-0.5, 0, H], [0, 0, H], [0, 10, H], [-0.5, 10, H]], C.blanco);
  // Zócalo
  s += pol([[0, 0, 0], [10, 0, 0], [10, 0, 0.35], [0, 0, 0.35]], C.blanco);
  s += pol([[0, 0, 0], [0, 10, 0], [0, 10, 0.35], [0, 0, 0.35]], C.blanco);
  s += '</g>';
  // Guarda: una fila de baldosas rosas arriba de las dos paredes
  for (let i = 0.4; i < 9.6; i += 0.9) {
    s += pol([[i, 0, 6.25], [i + 0.45, 0, 6.5], [i + 0.9, 0, 6.25], [i + 0.45, 0, 6.0]], i % 1.8 < 0.9 ? C.rosa : C.lila);
    s += pol([[0, i, 6.25], [0, i + 0.45, 6.5], [0, i + 0.9, 6.25], [0, i + 0.45, 6.0]], i % 1.8 < 0.9 ? C.rosa : C.lila);
  }
  return s;
}

export function alfombra() {
  return (
    pol([[3.2, 3.6, 0], [7.4, 3.6, 0], [7.4, 7.8, 0], [3.2, 7.8, 0]], 'var(--alfombra, #CFC8F2)', `stroke="${C.oscura}" stroke-width="2" stroke-linejoin="round"`) +
    pol([[3.7, 4.1, 0], [6.9, 4.1, 0], [6.9, 7.3, 0], [3.7, 7.3, 0]], 'none', `stroke="${C.rosa}" stroke-width="2" stroke-dasharray="6 5"`)
  );
}

export function planta() {
  const [a, b] = pt(9.3, 0.9, 1.0);
  return (
    caja(8.9, 0.5, 0, 0.8, 0.8, 1.0, { top: C.oscura, izq: C.rosa, der: C.rosaOsc }) +
    `<g stroke="${C.oscura}" stroke-width="2">` +
    `<path d="M${a} ${b} q-2 -18 -12 -30 M${a} ${b} q4 -22 14 -34 M${a} ${b} q0 -20 1 -44" fill="none"/>` +
    `<ellipse cx="${a - 14}" cy="${b - 32}" rx="11" ry="7" transform="rotate(-30 ${a - 14} ${b - 32})" fill="${C.verdeClaro}"/>` +
    `<ellipse cx="${a + 15}" cy="${b - 36}" rx="12" ry="7" transform="rotate(30 ${a + 15} ${b - 36})" fill="${C.verde}"/>` +
    `<ellipse cx="${a + 1}" cy="${b - 47}" rx="7" ry="12" fill="${C.verdeClaro}"/>` +
    '</g>'
  );
}

/* ── Los cuatro objetos de software ──────────────────────────────────── */

export type ObjetoId = 'sistemas' | 'web' | 'arca' | 'app';

const ids = (lista: RubroId[]) => lista;
const capa = (id: RubroId, solo: boolean, cuerpo: string) => (solo ? cuerpo : `<g class="r r-${id}">${cuerpo}</g>`);

function pantallaSistema(id: RubroId) {
  const r = rubros.find((x) => x.id === id)!;
  let s = `<rect x="4" y="4" width="68.8" height="54.4" fill="${C.blanco}"/>`;
  s += `<rect x="4" y="4" width="68.8" height="10" fill="${C.tinta}"/>`;
  s += T(7.5, 11.2, 5.6, 800, C.blanco, r.sistema);
  if (id === 'ferreteria') {
    for (let i = 0; i < 4; i++) {
      const y = 18 + i * 8;
      s += `<rect x="7.5" y="${y}" width="${30 - (i % 2) * 8}" height="4" rx="2" fill="${C.lilaMed}"/>`;
      s += `<rect x="54" y="${y}" width="13" height="4" rx="2" fill="${i === 1 ? C.rosa : C.lilaSuave}"/>`;
    }
    s += `<rect x="7.5" y="50" width="20" height="5" rx="2.5" fill="${C.tinta}"/>`;
    s += T(46, 55, 7, 900, C.noche, '$ 23.450');
  } else if (id === 'peluqueria') {
    for (let c = 0; c < 4; c++)
      for (let f = 0; f < 4; f++) {
        const ocupado = (c * 3 + f) % 4 === 1;
        const marca = c === 2 && f === 2;
        s += `<rect x="${7.5 + c * 15.5}" y="${18 + f * 9.5}" width="13" height="7.5" rx="2" fill="${marca ? C.rosa : ocupado ? C.lilaMed : C.lilaSuave}"/>`;
      }
  } else {
    for (let i = 0; i < 3; i++) {
      const x = 7.5 + i * 21;
      s += `<rect x="${x}" y="18" width="18" height="34" rx="3" fill="${i === 0 ? C.rosaSuave : C.lilaSuave}"/>`;
      s += `<rect x="${x + 3}" y="22" width="12" height="10" rx="2" fill="${i === 0 ? C.rosa : C.lilaMed}"/>`;
      s += `<rect x="${x + 3}" y="36" width="12" height="3" rx="1.5" fill="${C.lilaMed}"/>`;
      s += `<rect x="${x + 3}" y="42" width="8" height="3" rx="1.5" fill="${C.lilaMed}"/>`;
    }
  }
  return s;
}

/** Escritorio con computadora: sistemas de gestión. */
export function sistemas(lista: RubroId[] = ids(['ferreteria']), encendido = true) {
  const solo = lista.length === 1;
  let s = '';
  s += caja(4.8, 0.3, 0.5, 3.4, 0.2, 1.8, claro);
  s += caja(4.5, 0.3, 0, 0.3, 2.0, 2.3, claro);
  s += caja(8.2, 0.3, 0, 0.3, 2.0, 2.3, claro);
  s += caja(4.4, 0.3, 2.3, 4.2, 2.0, 0.3, claro);
  s += caja(6.3, 0.75, 2.6, 0.5, 0.4, 0.6, oscuro);
  s += caja(4.9, 0.9, 3.2, 3.2, 0.25, 2.6, oscuro);
  const pantalla = `<g transform="${caraY(4.9, 1.15, 5.8)}" stroke="none">`;
  if (encendido) {
    s += pantalla + lista.map((id) => capa(id, solo, pantallaSistema(id))).join('') + '</g>';
  } else {
    s += pantalla + `<rect x="4" y="4" width="68.8" height="54.4" fill="#2E2858"/></g>`;
  }
  s += caja(5.4, 1.5, 2.6, 2.0, 0.6, 0.12, claro);
  return s;
}

function paginaWeb(id: RubroId) {
  const r = rubros.find((x) => x.id === id)!;
  const fondo = id === 'peluqueria' ? C.rosaSuave : id === 'emprendimiento' ? C.papel : C.lilaSuave;
  let s = `<rect x="3" y="3" width="94.8" height="80.4" fill="${fondo}"/>`;
  s += `<rect x="3" y="3" width="94.8" height="11" fill="${C.blanco}"/>`;
  s += `<rect x="7" y="6.5" width="4" height="4" fill="${C.rosa}"/>`;
  s += `<rect x="58" y="7.5" width="10" height="2.5" rx="1.25" fill="${C.lilaMed}"/><rect x="71" y="7.5" width="10" height="2.5" rx="1.25" fill="${C.lilaMed}"/><rect x="84" y="7.5" width="8" height="2.5" rx="1.25" fill="${C.lilaMed}"/>`;
  s += T(7, 30, 9.5, 900, C.noche, r.web);
  s += `<rect x="7" y="35" width="40" height="3" rx="1.5" fill="${C.lilaMed}"/><rect x="7" y="41" width="32" height="3" rx="1.5" fill="${C.lilaMed}"/>`;
  s += `<rect x="7" y="52" width="38" height="11" rx="5.5" fill="${C.rosa}"/>`;
  s += T(12, 59.6, 5.6, 800, C.oscura, 'WhatsApp');
  s += `<rect x="54" y="20" width="38" height="44" rx="3" fill="${C.blanco}"/>`;
  s += `<rect x="60" y="30" width="26" height="24" rx="2" fill="${id === 'peluqueria' ? C.lila : C.rosaSuave}"/>`;
  s += `<rect x="7" y="70" width="85" height="9" rx="2" fill="${C.blanco}"/>`;
  return s;
}

/** Página web en la pared izquierda, como una ventana a la calle. */
export function web(lista: RubroId[] = ids(['ferreteria']), encendido = true) {
  const solo = lista.length === 1;
  let s = `<g transform="${caraX(0, 6.6, 6.2)}">`;
  s += `<rect x="-3" y="-3" width="106.8" height="92.4" rx="4" fill="${C.blanco}" stroke="${C.oscura}" stroke-width="2"/>`;
  s += '<g stroke="none">';
  s += encendido ? lista.map((id) => capa(id, solo, paginaWeb(id))).join('') : `<rect x="3" y="3" width="94.8" height="80.4" fill="${C.hundido}"/>`;
  s += '</g>';
  s += `<rect x="3" y="3" width="94.8" height="80.4" fill="none" stroke="${C.oscura}" stroke-width="1.5"/>`;
  s += '</g>';
  return s;
}

/** Cuadro en la pared derecha con la factura electrónica autorizada. */
export function arca(encendido = true) {
  let s = `<g transform="${caraY(1.2, 0, 6.0)}">`;
  s += `<rect x="0" y="0" width="57.6" height="62.4" rx="3" fill="${C.tinta}" stroke="${C.oscura}" stroke-width="2"/>`;
  s += `<rect x="5" y="5" width="47.6" height="52.4" fill="${C.blanco}"/>`;
  if (encendido) {
    s += '<g stroke="none">';
    s += T(10, 16.5, 5.6, 700, C.tinta, 'Factura B');
    s += T(10, 31, 13, 900, C.noche, 'ARCA');
    s += `<rect x="10" y="37" width="24" height="2.5" rx="1.25" fill="${C.lilaMed}"/><rect x="10" y="42" width="18" height="2.5" rx="1.25" fill="${C.lilaMed}"/>`;
    s += `<circle cx="42" cy="44.5" r="6.5" fill="${C.verde}"/><path d="M39 44.6l2.2 2.2l4-4.4" fill="none" stroke="${C.blanco}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += T(10, 53, 5.2, 700, C.verde, 'Autorizada');
    s += '</g>';
  }
  s += '</g>';
  return s;
}

function pantallaApp(id: RubroId) {
  const r = rubros.find((x) => x.id === id)!;
  let s = `<rect x="2.5" y="3" width="23.8" height="56.4" rx="3" fill="${C.blanco}"/>`;
  s += `<rect x="2.5" y="3" width="23.8" height="11" rx="3" fill="${C.rosa}"/><rect x="2.5" y="9" width="23.8" height="5" fill="${C.rosa}"/>`;
  s += T(5, 11.4, 4.6, 800, C.oscura, r.app);
  for (let i = 0; i < 4; i++) {
    const y = 18 + i * 9.5;
    s += `<rect x="5" y="${y}" width="18.8" height="7" rx="2" fill="${i === 0 ? C.rosaSuave : C.lilaSuave}"/>`;
    s += `<rect x="7" y="${y + 2.5}" width="${9 - (i % 2) * 3}" height="2" rx="1" fill="${C.lilaMed}"/>`;
  }
  s += `<rect x="9" y="56" width="10.8" height="1.6" rx="0.8" fill="${C.lilaMed}"/>`;
  return s;
}

/** Celular sobre una mesita: apps. */
export function app(lista: RubroId[] = ids(['ferreteria']), encendido = true) {
  const solo = lista.length === 1;
  let s = caja(7.0, 6.6, 0, 1.6, 1.6, 2.0, claro);
  s += caja(7.3, 7.2, 2.0, 1.2, 0.2, 2.6, oscuro);
  s += `<g transform="${caraY(7.3, 7.4, 4.6)}" stroke="none">`;
  s += encendido ? lista.map((id) => capa(id, solo, pantallaApp(id))).join('') : `<rect x="2.5" y="3" width="23.8" height="56.4" rx="3" fill="#2E2858"/>`;
  s += '</g>';
  return s;
}

/* ── Muebles de cada rubro ───────────────────────────────────────────── */

export function decorado(id: RubroId) {
  let s = '';
  if (id === 'ferreteria') {
    s += caja(0.2, 7.0, 0, 1.4, 2.6, 5.4, claro);
    s += `<g transform="${caraX(1.6, 9.6, 5.4)}">`;
    s += `<rect x="4" y="4" width="54.4" height="121.6" fill="${C.lilaMed}" stroke="none"/>`;
    const estantes = [42, 82, 122];
    for (const y of estantes) s += `<rect x="2" y="${y}" width="58.4" height="4" fill="${C.blanco}"/>`;
    const cosas: [number, number, number, number, string][] = [
      [7, 22, 14, 20, C.rosa], [24, 28, 12, 14, C.blanco], [39, 18, 15, 24, C.tinta],
      [7, 64, 20, 18, C.blanco], [30, 58, 10, 24, C.rosa], [43, 66, 11, 16, C.lila],
      [7, 100, 12, 22, C.lila], [22, 108, 18, 14, C.rosaSuave], [43, 98, 11, 24, C.blanco],
    ];
    for (const [x, y, w, h, f] of cosas) s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${f}"/>`;
    s += '</g>';
    s += caja(2.4, 7.8, 0, 1.4, 1.4, 1.2, carton);
    s += caja(2.6, 8.0, 1.2, 1.0, 1.0, 0.9, carton);
    s += pol([[3.05, 8.0, 2.1], [3.15, 8.0, 2.1], [3.15, 9.0, 2.1], [3.05, 9.0, 2.1]], C.rosa, 'stroke="none"');
  } else if (id === 'peluqueria') {
    s += `<g transform="${caraX(0, 9.3, 6.6)}">`;
    s += `<ellipse cx="28.8" cy="44" rx="27" ry="42" fill="${C.blanco}"/>`;
    s += `<ellipse cx="28.8" cy="44" rx="20" ry="34" fill="${C.lila}" stroke-width="1.5"/>`;
    s += `<path d="M18 28 q4 -10 12 -12" fill="none" stroke="${C.blanco}" stroke-width="3" stroke-linecap="round"/>`;
    s += '</g>';
    s += caja(0, 7.3, 2.0, 0.7, 1.8, 0.2, claro);
    s += caja(0.15, 7.5, 2.2, 0.35, 0.35, 0.7, { top: C.rosa, izq: C.rosa, der: C.rosaOsc });
    s += caja(0.15, 8.1, 2.2, 0.35, 0.35, 0.5, claro);
    s += caja(0.15, 8.7, 2.2, 0.35, 0.35, 0.85, { top: C.lila, izq: C.lila, der: '#9A8DEB' });
    s += caja(1.9, 7.4, 0, 1.2, 1.2, 0.15, oscuro);
    s += caja(2.35, 7.85, 0.15, 0.3, 0.3, 1.25, oscuro);
    s += caja(1.6, 7.1, 1.4, 1.8, 1.8, 0.6, { top: C.rosa, izq: C.rosa, der: C.rosaOsc });
    s += caja(1.6, 7.1, 2.0, 0.35, 1.8, 2.0, { top: C.rosa, izq: C.rosaOsc, der: C.rosa });
    s += caja(1.95, 6.9, 2.0, 1.2, 0.2, 0.5, { top: C.rosa, izq: C.rosa, der: C.rosaOsc });
    s += caja(1.95, 8.9, 2.0, 1.2, 0.2, 0.5, { top: C.rosa, izq: C.rosa, der: C.rosaOsc });
  } else {
    s += caja(0.3, 9.0, 0, 1.2, 0.8, 0.8, carton);
    s += caja(0.4, 9.1, 0.8, 0.9, 0.6, 0.6, carton);
    for (const [x, y] of [[1.1, 6.9], [3.85, 6.9], [1.1, 8.3], [3.85, 8.3]] as const) s += caja(x, y, 0, 0.25, 0.25, 2.2, claro);
    s += caja(1.0, 6.8, 2.2, 3.2, 1.8, 0.3, claro);
    const frasco = (x: number, y: number, h: number, f: string) =>
      caja(x, y, 2.5, 0.5, 0.5, h, { top: f, izq: f, der: f }) + caja(x, y, 2.5 + h, 0.5, 0.5, 0.15, { top: C.rosa, izq: C.rosa, der: C.rosaOsc });
    s += frasco(1.4, 7.2, 0.7, C.blanco);
    s += frasco(2.1, 7.4, 0.9, C.lilaSuave);
    s += frasco(1.6, 7.9, 0.6, C.lilaMed);
    s += caja(3.0, 7.4, 2.5, 0.9, 0.9, 0.6, carton);
    s += pol([[3.4, 7.4, 3.1], [3.5, 7.4, 3.1], [3.5, 8.3, 3.1], [3.4, 8.3, 3.1]], C.rosa, 'stroke="none"');
  }
  return s;
}

/* ── Plano: lo que se ve en la etapa de diseño ───────────────────────── */

export function plano() {
  const guion = `fill="none" stroke="${C.rosa}" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"`;
  return (
    pol([[4.4, 0.3, 0], [8.6, 0.3, 0], [8.6, 2.3, 0], [4.4, 2.3, 0]], 'none', guion) +
    pol([[7.0, 6.6, 0], [8.6, 6.6, 0], [8.6, 8.2, 0], [7.0, 8.2, 0]], 'none', guion) +
    pol([[0, 2.4, 2.6], [0, 6.6, 2.6], [0, 6.6, 6.2], [0, 2.4, 6.2]], 'none', guion) +
    pol([[1.2, 0, 3.4], [3.6, 0, 3.4], [3.6, 0, 6.0], [1.2, 0, 6.0]], 'none', guion)
  );
}

/* ── Pines y encuadres ───────────────────────────────────────────────── */

export const pines: Record<ObjetoId, [number, number]> = {
  sistemas: pt(6.5, 1.0, 6.5),
  web: pt(0, 4.5, 6.9),
  arca: pt(2.4, 0, 6.6),
  app: pt(7.9, 7.3, 5.2),
};

export const numero: Record<ObjetoId, number> = { sistemas: 1, web: 2, arca: 3, app: 4 };

/** viewBox que encierra los prismas dados, con margen, estirado a la proporción pedida (ancho / alto). */
export function encuadre(prismas: [number, number, number, number, number, number][], margen = 16, proporcion = 16 / 11) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y, z, w, d, h] of prismas)
    for (const a of [x, x + w]) for (const b of [y, y + d]) for (const c of [z, z + h]) {
      const [px, py] = pt(a, b, c);
      x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py);
    }
  let w = x1 - x0 + margen * 2, h = y1 - y0 + margen * 2;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  if (proporcion > 0) { if (w / h < proporcion) w = h * proporcion; else h = w / proporcion; }
  return `${r1(cx - w / 2)} ${r1(cy - h / 2)} ${r1(w)} ${r1(h)}`;
}

/** El local entero. */
export const vistaLocal = '-264 -196 528 474';

/** Recortes del local para mostrar cada objeto de cerca. */
export const vistas: Record<ObjetoId, string> = {
  sistemas: encuadre([[4.3, 0.2, 0, 4.4, 2.4, 6.0]], 14, 0),
  web: encuadre([[0, 2.2, 2.2, 0.2, 4.6, 4.4]], 14, 0),
  arca: encuadre([[1.0, 0, 3.0, 2.8, 0.2, 3.4]], 14, 0),
  app: encuadre([[6.9, 6.5, 0, 1.8, 1.8, 4.8]], 14, 0),
};
