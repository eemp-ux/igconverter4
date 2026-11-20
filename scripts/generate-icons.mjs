import sharp from 'sharp';
import { fileURLToPath } from 'url';
import path from 'path';
import { copyFileSync } from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');
const source = path.join(__dirname, 'icon-sources', 'icon-source.svg');

// Browsers/Android: served directly as a scalable favicon + manifest icon.
copyFileSync(source, path.join(publicDir, 'favicon.svg'));
console.log('copied favicon.svg');

// iOS home screen requires a raster PNG. Palette-quantize it hard —
// the design only uses ~3 flat colors, so this stays crisp at a tiny file size.
await sharp(source, { density: 384 })
  .resize(180, 180)
  .png({ palette: true, colors: 8, compressionLevel: 9 })
  .toFile(path.join(publicDir, 'apple-touch-icon.png'));
console.log('generated apple-touch-icon.png (180x180)');

// Open Graph / Twitter link-preview image.
const ogSource = path.join(__dirname, 'icon-sources', 'og-image.svg');
await sharp(ogSource, { density: 55 })
  .resize(630, 330)
  .png({ palette: true, colors: 16, compressionLevel: 9 })
  .toFile(path.join(publicDir, 'og-preview.png'));
console.log('generated og-preview.png (630x330)');
