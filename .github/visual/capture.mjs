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
      const layout = await page.evaluate(() => ({
        text: document.body.innerText.trim().length,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
      }));
      console.log(device, path, status, layout);
      await page.screenshot({ path: output + '/' + file, animations: 'disabled' });
      results.push({ device, path, file, status, ...layout });
      assert(layout.text > 0, 'Empty page ' + path);
      if (phase === 'after') assert(layout.overflow <= 1, 'Horizontal overflow ' + path);
    }
    await page.close();
  }
  const sha = phase === 'before' ? pr.base.sha : pr.head.sha;
  await writeFile(output + '/' + phase + '.json', JSON.stringify({ sha, results }, null, 2));
} finally {
  server.kill();
  await browser?.close();
}
