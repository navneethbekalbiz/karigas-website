import fs from 'fs';
import { Readable } from 'stream';
import { finished } from 'stream/promises';

async function download() {
  const url = 'https://www.thekarighars.com/wp-content/uploads/2023/11/DSC04176.jpg';
  const dest = './public/pooja_room.jpg';

  const options = {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      'Referer': 'https://www.thekarighars.com/',
      'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
    },
    redirect: 'follow'
  };

  const res = await fetch(url, options);
  if (!res.ok) {
    console.error(`Failed: ${res.status} ${res.statusText}`);
    return;
  }
  
  const fileStream = fs.createWriteStream(dest, { flags: 'w' });
  await finished(Readable.fromWeb(res.body).pipe(fileStream));
  console.log('Download complete');
}

download();
