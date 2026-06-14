import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const url = 'https://www.thekarighars.com/interior-design-portfolio/';
const destDir = path.join(process.cwd(), 'public', 'assets', 'Portfolio');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

async function scrapeImages() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  // Set headers to spoof a real browser
  await page.setExtraHTTPHeaders({
    'Accept-Language': 'en-US,en;q=0.9',
  });
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');

  console.log('Navigating to portfolio...');
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });

  // Scroll down to trigger lazy loading
  console.log('Scrolling to load lazy images...');
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 500;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= scrollHeight - window.innerHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 200);
    });
  });

  // Extract all image URLs
  console.log('Extracting image URLs...');
  const imageUrls = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs
      .map(img => img.src || img.getAttribute('data-src') || img.getAttribute('data-lazy-src'))
      .filter(src => src && src.startsWith('http') && !src.includes('logo') && !src.includes('icon'));
  });

  // Deduplicate
  const uniqueUrls = [...new Set(imageUrls)];
  console.log(`Found ${uniqueUrls.length} unique images. Downloading up to 20...`);

  // Download images via the browser context to bypass WAF
  let count = 0;
  for (const imgUrl of uniqueUrls.slice(0, 20)) {
    try {
      const viewSource = await page.goto(imgUrl);
      const buffer = await viewSource.buffer();
      
      const fileName = path.basename(new URL(imgUrl).pathname);
      const filePath = path.join(destDir, fileName);
      
      fs.writeFileSync(filePath, buffer);
      console.log(`Downloaded: ${fileName}`);
      count++;
    } catch (err) {
      console.log(`Failed to download: ${imgUrl}`);
    }
  }

  console.log(`Successfully downloaded ${count} images to ${destDir}`);
  await browser.close();
}

scrapeImages().catch(console.error);
