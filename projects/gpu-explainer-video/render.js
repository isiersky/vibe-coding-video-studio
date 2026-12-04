const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const DIR = __dirname;
const HTML_PATH = 'file:///' + path.join(DIR, 'scene.html').replace(/\\/g, '/');
const AUDIO_PATH = path.join(DIR, 'master_audio_v3.wav');
const OUT_MP4 = path.join(DIR, 'gpu_explainer_16x9_v3.mp4');

const FPS = 30;
const DURATION = 95.5;
const TOTAL_FRAMES = Math.round(FPS * DURATION);

function findChrome() {
  const candidates = os.platform() === 'darwin'
    ? [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
      ]
    : [
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
      ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Chrome/Edge not found. Please install Google Chrome.');
}

async function main() {
  const isPreview = process.argv.includes('--preview');
  const useNvenc = process.argv.includes('--nvenc');
  const useMac = process.argv.includes('--mac');
  const chromePath = findChrome();

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--window-size=1920,1080'
    ]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  await page.goto(HTML_PATH, { waitUntil: 'load' });

  if (isPreview) {
    const times = [2.5, 13.5, 26.5, 40.5, 64.5, 78.0, 90.5];
    const previewDir = path.join(DIR, 'previews');
    fs.mkdirSync(previewDir, { recursive: true });
    for (const t of times) {
      const dataUrl = await page.evaluate((sec) => {
        window.renderFrame(sec);
        return document.getElementById('c').toDataURL('image/png');
      }, t);
      const buf = Buffer.from(dataUrl.split(',')[1], 'base64');
      const out = path.join(previewDir, `frame_${String(t).replace('.', '_')}.png`);
      fs.writeFileSync(out, buf);
      console.log('Saved preview:', out);
    }
    await browser.close();
    return;
  }

  let videoCodecArgs = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18'];
  if (useNvenc) {
    videoCodecArgs = ['-c:v', 'h264_nvenc', '-preset', 'p5', '-cq', '19'];
    console.log('Using NVIDIA NVENC hardware encoder');
  } else if (useMac) {
    videoCodecArgs = ['-c:v', 'h264_videotoolbox', '-b:v', '8M'];
    console.log('Using Apple VideoToolbox hardware encoder');
  }

  console.log(`Rendering ${TOTAL_FRAMES} frames at ${FPS}fps (1920x1080)...`);
  const ffmpeg = spawn('ffmpeg', [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'mjpeg',
    '-r', String(FPS),
    '-i', 'pipe:0',
    '-i', AUDIO_PATH,
    ...videoCodecArgs,
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-movflags', '+faststart',
    '-shortest',
    OUT_MP4
  ], { stdio: ['pipe', 'inherit', 'inherit'] });

  const startMs = Date.now();
  for (let f = 0; f < TOTAL_FRAMES; f++) {
    const t = f / FPS;
    const b64 = await page.evaluate((sec) => {
      window.renderFrame(sec);
      return document.getElementById('c').toDataURL('image/jpeg', 0.94).slice(23);
    }, t);
    const buf = Buffer.from(b64, 'base64');
    if (!ffmpeg.stdin.write(buf)) {
      await new Promise(resolve => ffmpeg.stdin.once('drain', resolve));
    }
    if (f % 300 === 0 || f === TOTAL_FRAMES - 1) {
      const pct = ((f + 1) / TOTAL_FRAMES * 100).toFixed(1);
      const elapsed = ((Date.now() - startMs) / 1000).toFixed(1);
      console.log(`Progress: ${f + 1}/${TOTAL_FRAMES} (${pct}%) - ${elapsed}s`);
    }
  }

  ffmpeg.stdin.end();
  await new Promise((resolve, reject) => {
    ffmpeg.on('close', code => code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`)));
  });

  await browser.close();
  console.log(`DONE! Output saved to: ${OUT_MP4}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
