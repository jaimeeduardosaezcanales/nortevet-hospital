/* Descarga las fotos de Unsplash y las deja en public/images como WebP.
     node scripts/fotos.mjs */
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const FOTOS = [
  ["portada", "photo-1606098216818-40939b7c98ad", "qtkpOxCpl0Y", "priscilladupreez", 2400],
  ["perro-mesa", "photo-1630438994394-3deff7a591bf", "loJL4ijUobg", "_karsten", 1600],
  ["perro-pasillo", "photo-1681771766401-1b762822d5fe", "3mqJ8kymVJU", "relentlessjpg", 1600],
  ["perro-caricia", "photo-1709457671317-554beac3e2db", "IbPez-N644w", "ulfsandstrom", 1600],
  ["perro-retrato", "photo-1583132831794-fa0c99f8976b", "685yqmRbDss", "leo_visions_", 1400],
  ["cachorro-manos", "photo-1577175889968-f551f5944abd", "VW2HGWgtIfw", "theflouffy", 1600],
  ["perro-gato-casa", "photo-1718885433034-908d5bca08cf", "O36ujE4ljzQ", "kjuri", 1600],
  ["gato-perfil", "photo-1515002246390-7bf7e8f87b54", "w12NAMymqnk", "33bevanda", 1800],
  ["gato-control", "photo-1725409796872-8b41e8eca929", "5Bi6MWlWMbw", "judy_beth_morris_idaho", 1600],
  ["gato-sillon", "photo-1518791841217-8f162f1e1131", "IbPxGLgJiMI", "ejleusink", 1400],
  ["laboratorio", "photo-1727091506038-5451111dc2fb", "L1ip8dEWuzE", "indraprojects", 1600],
  ["pabellon", "photo-1685997178488-704476a80ef2", "RCh2qSZn1xc", "xbmpro", 1600],
];

const filas = await Promise.all(
  FOTOS.map(async ([nombre, id, pagina, autor, ancho]) => {
    const r = await fetch(`https://images.unsplash.com/${id}?w=${ancho}&q=85&fm=jpg&fit=max`);
    if (!r.ok) throw new Error(`${nombre}: ${r.status}`);
    const original = Buffer.from(await r.arrayBuffer());
    const { width, height, size } = await sharp(original).webp({ quality: 80 }).toFile(`public/images/${nombre}.webp`);
    console.log(nombre, `${width}x${height}`, `bajada ${Math.round(original.length / 1024)} KB`, `final ${Math.round(size / 1024)} KB`);
    return `| \`${nombre}.webp\` | [@${autor}](https://unsplash.com/@${autor}) | [ver](https://unsplash.com/photos/${pagina}) |`;
  }),
);

const recortes = (await readFile("docs/fotos.md", "utf8")).split("## Recortes de la portada")[1];
await writeFile(
  "docs/fotos.md",
  `# Fotos\n\nTodas de Unsplash, con su [licencia gratuita](https://unsplash.com/license) (uso comercial permitido).\nSe generan con \`node scripts/fotos.mjs\`.\n\n| Archivo | Autor | Página |\n|---|---|---|\n${filas.join("\n")}\n\n## Recortes de la portada${recortes}`,
);
