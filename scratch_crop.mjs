import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function processImages() {
  const dir = './public/brand-logos';
  const files = fs.readdirSync(dir);

  for (const file of files) {
    if (file.endsWith('.svg')) continue; // SVG doesn't need trimming
    if (file.startsWith('cropped_')) continue; // Skip already cropped
    
    const inPath = path.join(dir, file);
    const outPath = path.join(dir, 'cropped_' + file);
    
    try {
      await sharp(inPath)
        .trim({ threshold: 20 }) // Trim transparent/white borders
        .toFile(outPath);
      console.log('Cropped ' + file);
    } catch (e) {
      console.error('Failed to crop ' + file, e);
    }
  }
}

processImages();
