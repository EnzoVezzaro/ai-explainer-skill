import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Render only our fixture; do not load an upstream demo, installer or agent prompt.
const [root, out, audioPath] = process.argv.slice(2);
if (!root || !out) throw new Error('Usage: node render.mjs UPSTREAM_PATH OUTPUT.mp4 [AUDIO.wav]');
const upstream = rel => pathToFileURL(resolve(root, rel)).href;
const { chromium } = await import(upstream('node_modules/playwright-core/index.mjs'));
const { renderExplainer } = await import(upstream('core/render/render-video.mjs'));
const browser = await chromium.launch({
  headless: true, chromiumSandbox: true,
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--disable-background-networking', '--disable-component-update', '--disable-sync'],
});
try {
  await renderExplainer({
    target: new URL('./kv-cache.html', import.meta.url).pathname,
    aspect:'9:16', fps:30, duration:15, outMp4:resolve(out), audioPath,
    browserInstance: {
      async newContext(options) {
        const context = await browser.newContext({...options, serviceWorkers:'block'});
        await context.route('**/*', route => {
          const u = new URL(route.request().url());
          return u.protocol === 'http:' && u.hostname === '127.0.0.1'
            && u.pathname === '/external/kv-cache.html' ? route.continue() : route.abort();
        });
        return context;
      },
    },
  });
} finally {
  await browser.close();
}
