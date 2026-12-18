'use strict';

// Run with Node.js and Playwright. The game opens from disk with the browser offline.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const [directory, engine = 'chromium', ...extra] = process.argv.slice(2);
if (!directory || !['chromium', 'edge'].includes(engine) || extra.length) {
  console.error('Usage: node tests/journey.cjs <evidenceDir> [chromium|edge]');
  process.exit(2);
}

const output = path.resolve(directory);
const html = path.resolve(__dirname, '..', 'outputs', 'Tham-tu-hoang-da.html');
const isEdge = engine === 'edge';
const temp = path.join(output, 'temp', engine);
const cache = path.join(output, 'cache', engine);
const downloads = path.join(output, 'downloads', engine);
for (const folder of [temp, cache, downloads]) fs.mkdirSync(folder, { recursive: true });
// Set these before loading Playwright so its temporary profiles also use this directory.
Object.assign(process.env, { TMPDIR: temp, TEMP: temp, TMP: temp });
const { chromium } = require('playwright');

const solutions = [
  'photo:2 undo photo:0 photo:1 photo:2',
  'strip:0 strip:1 strip:2 strip:3 strip:4 strip:5 strip:6',
  'ride:3 ride:4',
  'map:6 map:3 map:4 map:5',
  'piece:0 piece:1 piece:2 piece:3 piece:1 piece:2',
  'tape:1 tape:3 tape:0 tape:2',
  'inc:0 zero inc:0 inc:0 inc:1 dec:2 dec:2 dec:2',
  'witness:0',
  'turn turn turn mirror'
];
const wrong = [
  'photo:1 photo:0',
  'strip:2 strip:1 strip:3 strip:4 strip:0 strip:5 strip:6',
  'ride:0 ride:2',
  'map:4 map:5 map:8 undo map:2 map:1',
  '',
  'tape:0 tape:2 tape:1 tape:3',
  '',
  'witness:2',
  ''
];

async function run() {
  assert.ok(fs.existsSync(html), 'Build the game first. Missing ' + html);
  const browser = await chromium.launch({
    ...(isEdge ? { channel: 'msedge' } : { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined }),
    downloadsPath: downloads,
    env: { ...process.env, XDG_CACHE_HOME: cache },
    args: ['--disable-gpu', '--no-first-run', '--disable-background-networking', '--disk-cache-dir=' + cache]
  });
  try {
    const page = await browser.newPage({
      reducedMotion: isEdge ? 'no-preference' : 'reduce',
      viewport: { width: 1366, height: 768 },
      offline: true,
      serviceWorkers: 'block'
    });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', error => { errors.push(error); console.error(error); });
    page.on('console', message => {
      if (message.type() === 'error') {
        errors.push(message.text());
        console.error(message.text());
      }
    });

    const act = name => page.locator('[data-act="' + name + '"]').last();
    const click = async names => {
      for (const name of names.split(' ')) await act(name).click();
    };
    const shot = async name => {
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: path.join(output, name + '.png'),
        fullPage: true,
        animations: 'disabled'
      });
    };
    const exists = async text => {
      const body = await page.locator('body').innerText();
      assert.ok(body.toLowerCase().includes(text.toLowerCase()), text);
    };
    const sizes = isEdge ? [[1366, 768]] : [[1280, 624], [1440, 900], [1280, 720], [1366, 768]];
    const highlight = ['story1', 'puzzle2', 'puzzle6', 'puzzle8', 'story9', 'cover', 'puzzle7'];
    const screen = async name => {
      for (const [width, height] of sizes) {
        await page.setViewportSize({ width, height });
        const bounds = await page.evaluate(async () => {
          await document.fonts.ready;
          fitReading();
          return {
            width: document.documentElement.scrollWidth,
            height: document.documentElement.scrollHeight,
            buttons: Array.from(document.querySelectorAll('button'))
              .filter(button => button.offsetHeight && button.scrollWidth > button.clientWidth + 7)
              .map(button => button.getAttribute('data-act'))
          };
        });
        if (bounds.width > width || bounds.height > height || bounds.buttons.length) {
          console.warn('Layout bounds', name, width, height, bounds);
        }
        const standard = width === 1366 && (!name.includes('-') || name.startsWith('ask-'));
        const alternate = [1280, 1440].includes(width) && [720, 900].includes(height) && highlight.includes(name);
        if (!isEdge && (standard || alternate)) await shot('book' + name + '-' + width);
      }
    };

    await page.goto(pathToFileURL(html).href);
    await screen('cover');
    if (!isEdge) {
      await page.keyboard.press('Tab');
      assert.ok(await page.evaluate(() => document.activeElement.matches('button:focus-visible')));
      await page.keyboard.press('Enter');
      await page.waitForSelector('[aria-label="Tắt âm thanh"]');
      await click('audio guide');
      await exists('chín chương');
      await shot('guide');
      await page.keyboard.press('Escape');
      assert.ok(await page.evaluate(() => document.activeElement.dataset.act === 'guide'));
      await click('about');
      await exists('Bolaño');
      await page.keyboard.press('Escape');
    }

    await click('begin notes');
    await exists('Chưa có vật chứng');
    await page.keyboard.press('Escape');
    for (let i = 1; i <= 9; i++) {
      console.log('Playing', i);
      await screen('story' + i);
      await page.keyboard.press('ArrowRight');
      await screen('page-' + i);
      await click('turnPage');
      await screen('ask-' + i);
      await click('respond:0');
      await screen('responseA-' + i);
      await click('prev respond:1');
      await screen('responseB-' + i);
      if (i % 2) await click('prev respond:0');
      await click('turnPage');
      await screen('puzzle' + i);
      if (i === 1) {
        await click('photo:2 photo:1 photo:0 photo:2');
        await page.reload();
        await click('continue');
        assert.equal(await page.locator('.chosen').count(), 1);
      }
      if (i === 4) {
        await click('map:0');
        await exists('Không có đường nối');
      }
      if (wrong[i - 1]) await click(wrong[i - 1]);
      await click('solve');
      assert.ok(await act('hint').isVisible(), 'still in puzzle ' + i);
      await click('hint hint2');
      await exists('Gợi ý 2');
      await page.keyboard.press('Escape');
      await click(solutions[i - 1]);
      await click('solve');
      await exists('Đã giải');
      await screen('after-' + i);
      if (i === 5 || i === 9) {
        await click('notes');
        await exists(i + '/9');
        await click('review:0');
        await exists('Dân luật');
        await click('notes');
        await page.keyboard.press('Escape');
      }
      if (i === 7) {
        await page.reload();
        await click('continue');
        await exists('Đã giải');
      }
      await click('advance');
    }

    await screen('choice');
    await click('choose:0');
    await screen('end');
    await click('letters');
    await exists('Thư của Lupe');
    await shot('letter');
    await page.keyboard.press('Escape');
    await click('rewind choose:1');
    await screen('end2');
    await click('rewind choose:2');
    await screen('end3');
    await click('letters menuLetter');
    await exists('Kết cục 3/3');
    await click('collection');
    await exists('Mười bảy lá thư');
    await page.keyboard.press('Escape');
    await click('restart');
    await page.keyboard.press('Escape');
    await page.reload();
    await click('continue');
    await exists('Tôi xin nhà in');
    await click('menu restart new');
    await exists('Dân luật');

    await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Disabled', 'SecurityError'); }
    }));
    await page.reload();
    await click('begin notes');
    await exists('chặn lưu');
    await page.keyboard.press('Escape');
    await click('turnPage turnPage respond:0 turnPage photo:1');
    assert.equal(await page.locator('.turned').count(), 1);
    console.log('Browser errors', errors.length);
    assert.equal(errors.length, 0);
    console.log('PASS');
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
