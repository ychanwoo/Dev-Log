import { checkSectionScroll } from './section-scroll.mjs';
import { checkMedia } from './media.mjs';
import { checkReadingLayout, checkNavigation } from './reading.mjs';
import { checkRelease } from './release.mjs';
import { checkSubscription } from './subscription.mjs';
import { checkLap } from './lap.mjs';
import { chromium } from 'playwright-core';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import assert from 'node:assert/strict';

const [phase, directory, output] = process.argv.slice(2);
assert(['before', 'after'].includes(phase));
const { pull_request: pr } = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, 'utf8'));
const paths = pr.body.match(/<!-- devlog-preview: +([^<>\r\n]+?) *-->/)?.[1].split(/ +/);
assert(paths?.length && paths.length <= 12, 'Specify 1–12 preview paths');
for (const path of paths) {
  assert(/^\/(?:[\w-]+(?:\/[\w-]+)*)?(?:\?page=\d+)?$/.test(path), 'Invalid preview path');
}
await mkdir(output, { recursive: true });
const port = phase === 'before' ? '3101' : '3102';
const origin = 'http://127.0.0.1:' + port;
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', port], {
  cwd: directory, stdio: 'inherit',
});
let browser;
try {
  for (let i = 0; i < 60; i++) {
    assert.equal(server.exitCode, null, 'Next.js exited');
    if (await fetch(origin).catch(() => null)) break;
    await delay(500);
  }
  browser = await chromium.launch({ channel: 'chrome' });
  const results = [];
  for (const [device, width, height] of [['desktop',1440,900], ['mobile',390,844]]) {
    const page = await browser.newPage({
      viewport: { width, height }, colorScheme: 'light', reducedMotion: 'reduce',
      locale: 'ko-KR', isMobile: device === 'mobile',
    });
    const archive = new Set();
    let morePages = false;
    for (const [i, path] of paths.entries()) {
      const response = await page.goto(origin + path, { waitUntil: 'load' });
      assert.equal(new URL(page.url()).origin, origin);
      const status = response.status();
      const file = device + '-' + (i + 1) + '-' + phase + '.png';
      if (phase === 'before' && status === 404) {
        results.push({ device, path, status, file: null });
        continue;
      }
      assert.equal(status, 200, path);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1000);
      if (phase === 'after') {
        const koreanFont = await page.evaluate(async () => {
          const faces = await document.fonts.load('16px "Pretendard Variable"', '한글');
          return getComputedStyle(document.body).fontFamily.includes('Pretendard Variable') &&
            faces.length > 0 && faces.every(face => face.status === 'loaded');
        });
        assert(koreanFont, 'Pretendard failed to load on ' + path);
      }
      const layout = await page.evaluate(() => ({
        text: document.body.innerText.trim().length,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
      }));
      console.log(device, path, status, layout);
      await page.screenshot({ path: output + '/' + file, animations: 'disabled' });
      results.push({ device, path, file, status, ...layout });
      if (path === '/about') {
        const scholarship = page.locator('#korus');
        const sectionFile = device + '-korus-' + phase + '.png';
        await scholarship.screenshot({ path: output + '/' + sectionFile, animations: 'disabled' });
        results.push({ device, path, file: sectionFile, status, position: 'Scholarship' });
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      }
      if (path === '/posts' || path.startsWith('/posts?page=')) {
        morePages ||= (await page.locator('main a[href*="page=3"]').count()) > 0;
        const links = page.locator('main a[href^="/posts/"]');
        for (const href of await links.evaluateAll(nodes => nodes.map(a => a.pathname))) {
          assert(!archive.has(href), 'Duplicate post: ' + href);
          archive.add(href);
        }
      }
      if (path.startsWith('/posts/') && phase === 'after') {
        await page.locator('main article h1').first().waitFor();
        assert(await page.locator('main article').innerText(), path);
      }
      if (path === '/posts' || path === '/posts/type-inference') {
        await page.evaluate(() => document.documentElement.dataset.theme = 'dark');
        const dark = device + '-' + (i + 1) + '-dark-' + phase + '.png';
        await page.screenshot({ path: output + '/' + dark, animations: 'disabled' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        results.push({ device, path, file: dark, status, theme: 'dark', overflow });
        console.log(device, path, 'dark', overflow);
        if (phase === 'after') assert(overflow <= 1, path);
        await page.evaluate(() => delete document.documentElement.dataset.theme);
        if (path === '/posts/type-inference') {
          const block = page.locator('main pre').first();
          if (await block.count()) {
            await block.evaluate(el => window.scrollBy(0, el.getBoundingClientRect().top - 180));
            const codeFile = device + '-code-' + phase + '.png';
            await page.screenshot({ path: output + '/' + codeFile, animations: 'disabled' });
            results.push({ device, path, file: codeFile, status, position: 'first code block' });
          }
        }
      }
      if (phase === 'after' && ['/', '/about', '/posts'].includes(path)) await checkRelease(page, path);
      if (phase === 'after' && path === '/') {
        await page.locator('a[href="/about#korus"]').first().waitFor({ state: 'attached' });
        await checkLap(page);
      }
      if (phase === 'after' && ['/', '/projects'].includes(path)) await checkSectionScroll(page);
      if (phase === 'after' && device === 'mobile' && (path === '/posts' || path.startsWith('/posts/'))) {
        await checkReadingLayout(page, path);
      }
      if (phase === 'after' && device === 'mobile' && ['/', '/about', '/posts'].includes(path)) {
        await checkNavigation(page, path);
      }
      if (phase === 'after' && path === '/posts') {
        await checkSubscription({ browser, page, origin, output, device, results });
      }
      if (phase === 'after') await checkMedia(page, path);
      assert(layout.text > 0, 'Empty page ' + path);
      if (phase === 'after') assert(layout.overflow <= 1, 'Horizontal overflow ' + path);
    }
    if (paths.includes('/posts') && paths.includes('/posts?page=2')) {
      console.log(device, 'archive links', [...archive].join(' '));
      if (phase === 'after' && !morePages) {
        for (const href of archive) {
          if (paths.includes(href)) continue;
          assert(/^\/posts\/[\w-]+$/.test(href));
          const response = await page.goto(origin + href);
          assert.equal(response.status(), 200, href);
          await page.locator('main article h1').first().waitFor();
          console.log(device, 'additional article', href, response.status());
        }
        for (const route of paths.filter(p => p.startsWith('/posts/'))) {
          assert(archive.has(route), 'Missing archive link: ' + route);
        }
      }
    }
    await page.close();
  }
  const sha = phase === 'before' ? pr.base.sha : pr.head.sha;
  await writeFile(output + '/' + phase + '.json', JSON.stringify({ sha, results }, null, 2));
} finally {
  server.kill();
  await browser?.close();
}
