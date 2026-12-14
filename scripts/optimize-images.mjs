import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PIECES_DIR = path.join(ROOT, 'public', 'assets', 'pieces');
const EDITORIAL_DIR = path.join(ROOT, 'public', 'assets', 'editorial');
const MANIFEST_PATH = path.join(ROOT, 'src', 'content', 'image-manifest.json');
const AVATAR_SRC = '/Users/ahmedissamramadan/.gemini/antigravity/scratch/NAFIS_Rebranding_2026/02_Visual_Identity_System/assets/Nun_Needle_Logo_Kit/05_Social_Avatars_1024px/NAFIS_Nun_Avatar_Obsidian_Gold.png';

const manifest = {};

async function processPieces() {
  const dirs = fs.readdirSync(PIECES_DIR, { withFileTypes: true }).filter((d) => d.isDirectory());
  for (const dir of dirs) {
    const dirPath = path.join(PIECES_DIR, dir.name);
    const files = fs
      .readdirSync(dirPath)
      .filter((f) => f.endsWith('.jpg') && !/-\d+\.jpg$/.test(f));

    for (const file of files) {
      const fullPath = path.join(dirPath, file);
      const baseName = file.replace(/\.jpg$/, '');
      const meta = await sharp(fullPath).metadata();
      const srcW = meta.width || 1200;
      const srcH = meta.height || 1200;

      const widths = [...new Set([480, 768, srcW].filter((w) => w <= srcW))].sort((a, b) => a - b);

      for (const w of widths) {
        await sharp(fullPath)
          .resize({ width: w })
          .webp({ quality: 78 })
          .toFile(path.join(dirPath, `${baseName}-${w}.webp`));

        await sharp(fullPath)
          .resize({ width: w })
          .jpeg({ quality: 80, mozjpeg: true })
          .toFile(path.join(dirPath, `${baseName}-${w}.jpg`));
      }

      const key = `/assets/pieces/${dir.name}/${baseName}`;
      manifest[key] = { w: srcW, h: srcH, widths };
    }
  }
}

async function processOgAndFavicons() {
  const bannerSrc = path.join(EDITORIAL_DIR, 'wahid-banner-color.jpg');
  const heroSrc = fs.existsSync(bannerSrc)
    ? bannerSrc
    : path.join(PIECES_DIR, '01_midnight_accord', 'hero.jpg');
  if (fs.existsSync(heroSrc)) {
    await sharp(heroSrc)
      .resize({ width: 1200, height: 630, fit: 'cover', position: 'attention' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(ROOT, 'public', 'og-image.jpg'));
  }

  if (fs.existsSync(AVATAR_SRC)) {
    await sharp(AVATAR_SRC).resize(32, 32).png().toFile(path.join(ROOT, 'public', 'favicon-32.png'));
    await sharp(AVATAR_SRC).resize(180, 180).png().toFile(path.join(ROOT, 'public', 'apple-touch-icon.png'));
  }
}

async function processEditorial() {
  if (!fs.existsSync(EDITORIAL_DIR)) return;
  const files = fs
    .readdirSync(EDITORIAL_DIR)
    .filter((f) => f.endsWith('.jpg') && !/-\d+\.jpg$/.test(f));

  for (const file of files) {
    const fullPath = path.join(EDITORIAL_DIR, file);
    const baseName = file.replace(/\.jpg$/, '');
    const meta = await sharp(fullPath).metadata();
    const srcW = meta.width || 1200;
    const srcH = meta.height || 900;
    const maxW = Math.min(srcW, 1600);
    const widths = [...new Set([480, 768, maxW].filter((w) => w <= srcW))].sort((a, b) => a - b);

    for (const w of widths) {
      await sharp(fullPath)
        .resize({ width: w })
        .webp({ quality: 80 })
        .toFile(path.join(EDITORIAL_DIR, `${baseName}-${w}.webp`));

      await sharp(fullPath)
        .resize({ width: w })
        .jpeg({ quality: 82, mozjpeg: true })
        .toFile(path.join(EDITORIAL_DIR, `${baseName}-${w}.jpg`));
    }

    const key = `/assets/editorial/${baseName}`;
    manifest[key] = { w: srcW, h: srcH, widths };
  }
}

await processPieces();
await processEditorial();
await processOgAndFavicons();
fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
console.log('Generated image manifest:', Object.keys(manifest));
