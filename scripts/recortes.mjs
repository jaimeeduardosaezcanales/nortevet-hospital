/* Descarga las dos fotos de la portada y las recorta de su fondo de estudio.
     node scripts/recortes.mjs [carpeta con perro.jpg y gato.jpg ya descargados]
   Resta el fondo estimado desde los costados, lo inunda desde los bordes y guarda
   el resultado con transparencia en public/images. */
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const local = process.argv[2];
const FOTOS = [
  { nombre: "perro", id: "photo-1693615775522-ca918881b36b", ancho: 2600, lo: 12, hi: 44, semilla: [0.42, 0.55], final: 1500, tela: 0.6 },
  { nombre: "gato", id: "photo-1691211199481-d1570e02bdd3", ancho: 1900, lo: 16, hi: 50, semilla: [0.52, 0.55], final: 900, tela: 0.72 },
];

for (const f of FOTOS) {
  const origen = local
    ? await readFile(`${local}/${f.nombre}.jpg`)
    : Buffer.from(await (await fetch(`https://images.unsplash.com/${f.id}?w=${f.ancho}&q=92&fm=jpg`)).arrayBuffer());
  const { data: p, info } = await sharp(origen).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;

  // Fondo por fila: promedio de cada costado, interpolado a lo ancho.
  const lados = new Float32Array(h * 6);
  for (let y = 0; y < h; y++)
    for (let s = 0; s < 2; s++)
      for (let k = 0; k < 3; k++) {
        let suma = 0, n = 0;
        for (let yy = Math.max(0, y - 8); yy < Math.min(h, y + 9); yy++)
          for (let i = 0; i < 30; i++, n++) suma += p[(yy * w + (s ? w - 1 - i : i)) * 4 + k];
        lados[y * 6 + s * 3 + k] = suma / n;
      }
  const fondo = (i, y, k) => lados[y * 6 + k] * (1 - i / w) + (lados[y * 6 + 3 + k] * i) / w;

  // Distancia al fondo: pesa el color; perdona las sombras grises.
  const d = new Float32Array(w * h);
  for (let y = 0; y < h; y++)
    for (let i = 0; i < w; i++) {
      const o = (y * w + i) * 4;
      const r = p[o] - fondo(i, y, 0), g = p[o + 1] - fondo(i, y, 1), b = p[o + 2] - fondo(i, y, 2);
      const m = (r + g + b) / 3;
      d[y * w + i] = Math.hypot(r - m, g - m, b - m) * 1.6 + Math.max(0, -m) * 0.55 + Math.max(0, m) * 0.2;
    }

  const inunda = (cola, pasa) => {
    const v = new Uint8Array(w * h);
    for (const z of cola) v[z] = 1;
    while (cola.length) {
      const z = cola.pop(), i = z % w;
      for (const n of [i ? z - 1 : -1, i < w - 1 ? z + 1 : -1, z - w, z + w])
        if (n >= 0 && n < w * h && !v[n] && pasa(n)) { v[n] = 1; cola.push(n); }
    }
    return v;
  };
  const caja = (min) => {
    let x0 = w, x1 = 0, y0 = h, y1 = 0;
    for (let z = 0; z < w * h; z++)
      if (p[z * 4 + 3] > min) { const i = z % w, y = (z / w) | 0; x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return { x0, x1, y0, y1 };
  };

  const borde = [];
  for (let i = 0; i < w; i++) borde.push(i);
  for (let y = 0; y < h; y++) borde.push(y * w, y * w + w - 1);
  const afuera = inunda(borde, (n) => d[n] < f.hi);
  for (let z = 0; z < w * h; z++) {
    let a = 1;
    if (afuera[z]) { a = Math.min(1, Math.max(0, (d[z] - f.lo) / (f.hi - f.lo))); a = a * a * (3 - 2 * a); }
    if (a > 0 && a < 1) for (let k = 0; k < 3; k++) p[z * 4 + k] = Math.max(0, Math.min(255, (p[z * 4 + k] - (1 - a) * fondo(z % w, (z / w) | 0, k)) / a));
    p[z * 4 + 3] = a * 255;
  }

  // Junto al piso se quita lo claro y sin color: la sombra del perro y la tela del gato.
  if (f.tela) {
    const c = caja(150), an = c.x1 - c.x0, al = c.y1 - c.y0;
    for (let y = Math.round(c.y0 + al * f.tela); y < h; y++)
      for (let i = 0; i < w; i++) {
        const o = (y * w + i) * 4, M = Math.max(p[o], p[o + 1], p[o + 2]), N = Math.min(p[o], p[o + 1], p[o + 2]);
        const gato = f.nombre === "gato", punta = gato && (i > c.x0 + an * 0.72 || (i < c.x0 + an * 0.3 && y > c.y0 + al * 0.8));
        const tela = gato ? (M > 176 && M - N < 20) || (punta && M > 128 && M - N < 34) : afuera[y * w + i] && M > 120 && M - N < 26;
        if (tela) p[o + 3] = 0;
      }
  }

  // Solo queda la figura unida al cuerpo, más 3 px de pelo suave.
  const b = caja(150);
  const semilla = Math.round(b.y0 + (b.y1 - b.y0) * f.semilla[1]) * w + Math.round(b.x0 + (b.x1 - b.x0) * f.semilla[0]);
  const cuerpo = inunda([semilla], (n) => p[n * 4 + 3] > 60);
  const cerca = new Uint8Array(w * h);
  for (let z = 0; z < w * h; z++)
    if (cuerpo[z]) for (let y = -3; y < 4; y++) for (let i = -3; i < 4; i++) { const n = z + y * w + i; if (n >= 0 && n < w * h) cerca[n] = 1; }
  for (let z = 0; z < w * h; z++) if (!cerca[z]) p[z * 4 + 3] = 0;

  // Borde suave: desenfoca la transparencia y la vuelve a cerrar un poco hacia adentro.
  const alfa = Buffer.alloc(w * h);
  for (let z = 0; z < w * h; z++) alfa[z] = p[z * 4 + 3];
  const suave = await sharp(alfa, { raw: { width: w, height: h, channels: 1 } }).median(5).blur(1.6).extractChannel(0).raw().toBuffer();
  for (let z = 0; z < w * h; z++) p[z * 4 + 3] = Math.min(255, Math.max(0, (suave[z] - 60) * 1.45));

  const c = caja(10);
  const salida = await sharp(p, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: c.x0, top: c.y0, width: c.x1 - c.x0 + 1, height: c.y1 - c.y0 + 1 })
    .resize({ width: f.final, withoutEnlargement: true })
    .webp({ quality: 84, alphaQuality: 90 })
    .toFile(`public/images/recorte-${f.nombre}.webp`);
  console.log(f.nombre, `${salida.width}x${salida.height}`, `${Math.round(salida.size / 1024)} KB`);
}
