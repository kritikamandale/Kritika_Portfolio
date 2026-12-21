import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');
const portraitPath = path.join(publicDir, 'kritika-mandale-hero-cutout.webp');
const outPngPath = path.join(publicDir, 'kritika-mandale-og-image.png');
const outWebpPath = path.join(publicDir, 'kritika-mandale-og-image.webp');

const width = 1200;
const height = 630;
const serif = "Georgia, 'Times New Roman', 'Liberation Serif', 'DejaVu Serif', serif";
const sans = "Arial, 'Liberation Sans', 'DejaVu Sans', sans-serif";

async function generateOgImage() {
  const portrait = await sharp(portraitPath)
    .resize({ height: 560 })
    .png()
    .toBuffer({ resolveWithObject: true });

  const svg = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="#FBF6E8"/>
    <path d="M695 630V355a225 225 0 0 1 450 0v275" fill="#F5DE8F"/>
    <path d="M682 630V355a238 238 0 0 1 476 0v275" fill="none" stroke="#DCA860" stroke-width="2"/>

    <g font-family="${serif}" font-weight="bold" font-size="124" letter-spacing="-2" fill="#3A2418">
      <text x="74" y="190">Kritika</text>
      <text x="74" y="308">Mandale</text>
    </g>
    <g font-family="${sans}">
      <text x="82" y="388" font-size="41" font-weight="bold" fill="#B02618">Full Stack &amp; AI Developer</text>
      <text x="82" y="437" font-size="30" fill="#5C3D2C">Web Applications · Machine Learning</text>
      <text x="130" y="551" font-size="27" font-weight="bold" fill="#3A2418">www.kritikamandale.dev</text>
    </g>

    <!-- Small flower from the portfolio section headings. -->
    <g transform="translate(99 541)" fill="#B02618">
      ${[0, 72, 144, 216, 288].map(angle =>
        `<ellipse cy="-9" rx="6" ry="9" transform="rotate(${angle})"/>`
      ).join('')}
      <circle r="3.5" fill="#FBF6E8"/>
    </g>
  </svg>`;

  // Rasterize the typography at double resolution for smooth curves.
  const card = await sharp(Buffer.from(svg), { density: 144 })
    .resize(width, height)
    .composite([{
      input: portrait.data,
      left: 920 - Math.round(portrait.info.width / 2),
      top: height - portrait.info.height,
    }])
    .png()
    .toBuffer();

  const finalPng = await sharp(card)
    .removeAlpha()
    .toColourspace('srgb')
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toBuffer();
  const finalWebp = await sharp(finalPng).webp({ quality: 90 }).toBuffer();

  writeFileSync(outPngPath, finalPng);
  console.log('Generated PNG:', outPngPath, `(${finalPng.length} bytes)`);
  writeFileSync(outWebpPath, finalWebp);
  console.log('Generated WebP:', outWebpPath, `(${finalWebp.length} bytes)`);
}

generateOgImage().catch((err) => {
  console.error('Error generating OG image:', err);
  process.exit(1);
});
