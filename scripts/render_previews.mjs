import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const browserExecutable = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const targets = [
  { name: '02_0s', frame: 60 },
  { name: '05_0s', frame: 150 },
  { name: '16_3s', frame: 489 },
  { name: '16_8s', frame: 504 },
  { name: '17_0s', frame: 510 },
  { name: '17_1s', frame: 513 },
  { name: '17_5s', frame: 525 },
  { name: '18_0s', frame: 540 },
  { name: '22_5s', frame: 675 },
  { name: '31_0s', frame: 930 },
  { name: '52_0s', frame: 1560 },
];

async function main() {
  console.log('Bundling Remotion project...');
  const serveUrl = await bundle({
    entryPoint: path.join(rootDir, 'src', 'index.ts'),
    publicDir: path.join(rootDir, 'public'),
  });

  const browser = await openBrowser('chrome', {
    browserExecutable,
    chromiumOptions: { gl: 'angle' },
  });

  try {
    const composition = await selectComposition({
      serveUrl,
      id: 'Documentary',
      puppeteerInstance: browser,
    });

    for (const t of targets) {
      const output = path.join(rootDir, 'preview', `frame_${t.name}.png`);
      await renderStill({
        composition,
        serveUrl,
        output,
        frame: t.frame,
        puppeteerInstance: browser,
        imageFormat: 'png',
      });
      console.log(`Rendered preview/frame_${t.name}.png (frame ${t.frame})`);
    }
  } finally {
    await browser.close({ silent: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
