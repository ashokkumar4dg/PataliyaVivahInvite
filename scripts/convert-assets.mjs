import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ASSETS_DIR = path.resolve(process.cwd(), 'assets');
const PUBLIC_DIR = path.resolve(process.cwd(), 'public', 'assets');

const mappings = [
  // Couple
  { src: 'couple/couple1.png', dest: 'couple/couple1.webp', maxWidth: 900, maxKB: 145 },
  { src: 'couple/couple2.png', dest: 'couple/couple2.webp', maxWidth: 900, maxKB: 145 },
  // Icons
  { src: 'icons/Ornate Rajasthani Ganesha on Throne-1.png', dest: 'icons/ganesha.webp', maxWidth: 320, maxKB: 80 },
  { src: 'icons/Ornate Rajasthani Kalash with Coconut and Leaves-2.png', dest: 'icons/kalash.webp', maxWidth: 320, maxKB: 80 },
  { src: 'icons/Ornate Rajasthani Swastik Emblem-3.png', dest: 'icons/swastik.webp', maxWidth: 320, maxKB: 80 },
  { src: 'icons/Rajasthani Marigold Haldi Bowl-4.png', dest: 'icons/haldi.webp', maxWidth: 320, maxKB: 80 },
  { src: 'icons/Rajasthani Mehndi Hand and Cone-5.png', dest: 'icons/mehendi.webp', maxWidth: 320, maxKB: 80 },
  { src: 'icons/Ornate Rajasthani Diya Illustration-6.png', dest: 'icons/diya.webp', maxWidth: 320, maxKB: 80 },
  { src: 'icons/Baarat.png', dest: 'icons/baraat.webp', maxWidth: 320, maxKB: 80 },
  { src: 'icons/pratibhoj.png', dest: 'icons/pritibhoj.webp', maxWidth: 320, maxKB: 80 },
  { src: 'icons/scrollpage.png', dest: 'icons/scrollpage.webp', maxWidth: 720, maxKB: 120 },
  // Patterns
  { src: 'patterns/rajasthani_jaali_ivory_tile_1024.png', dest: 'patterns/jaali-ivory.webp', maxWidth: 512, maxKB: 90 },
  { src: 'patterns/rajasthani_jaali_maroon_tile_1024.png', dest: 'patterns/jaali-maroon.webp', maxWidth: 512, maxKB: 90 },
  { src: 'patterns/rajasthani_mehrab_marigold_border_1600x400.png', dest: 'patterns/mehrab-border.webp', maxWidth: 960, maxKB: 110 },
  { src: 'patterns/Elegant Cream, Maroon, and Marigold Patterns-1.png', dest: 'patterns/backdrop-ornate.webp', maxWidth: 800, maxKB: 130 },
];

async function convertOne({ src, dest, maxWidth, maxKB }) {
  const srcPath = path.join(ASSETS_DIR, src);
  const destPath = path.join(PUBLIC_DIR, dest);
  if (!fs.existsSync(srcPath)) {
    console.warn(`Missing source: ${src}`);
    return;
  }
  fs.mkdirSync(path.dirname(destPath), { recursive: true });

  let quality = 84;
  let buffer = await sharp(srcPath)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality, alphaQuality: 90 })
    .toBuffer();

  while (buffer.length > maxKB * 1024 && quality > 45) {
    quality -= 8;
    buffer = await sharp(srcPath)
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality, alphaQuality: 85 })
      .toBuffer();
  }

  fs.writeFileSync(destPath, buffer);
  console.log(`Converted ${dest}: ${(buffer.length / 1024).toFixed(1)} KB (q=${quality})`);
}

async function copyAudio() {
  const audioSrc = path.join(ASSETS_DIR, 'audio');
  const audioDest = path.join(PUBLIC_DIR, 'audio');
  if (!fs.existsSync(audioSrc)) return;
  fs.mkdirSync(audioDest, { recursive: true });
  for (const file of fs.readdirSync(audioSrc)) {
    if (file.endsWith('.mp3')) {
      fs.copyFileSync(path.join(audioSrc, file), path.join(audioDest, file));
      console.log(`Copied audio: ${file}`);
    }
  }
}

await Promise.all(mappings.map(convertOne));
await copyAudio();
console.log('Asset conversion complete.');
