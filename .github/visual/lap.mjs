import assert from 'node:assert/strict';

// Exercise the native scroll range on both viewport presets, including a reverse lap.
export async function checkLap(page) {
  const distance = page.locator('.lap-distance');
  const read = async value => {
    await page.waitForFunction(expected =>
      document.querySelector('.lap-distance')?.textContent === expected,
      value, { timeout: 5000 });
  };
  assert.equal(await distance.textContent(), '000');
  assert.equal(await page.locator('.stride').isVisible(), false);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.locator('.stride').waitFor({ state: 'visible' });
  await page.evaluate(() => document.fonts.ready);
  for (const [selector, meters] of [
    ['#profile', '100'], ['#projects', '200'], ['.activity', '300'],
    ['footer', '400'], ['#projects', '200'], ['body', '000'],
  ]) {
    await page.evaluate(selector => {
      const top = selector === 'footer' ? document.documentElement.scrollHeight
        : document.querySelector(selector).offsetTop;
      window.scrollTo({ top, behavior: 'instant' });
    }, selector);
    await read(meters);
    const offset = await page.locator('.lap-scenes').evaluate(el => el.getBoundingClientRect().x / innerWidth);
    assert.ok(Math.abs(offset + Number(meters) / 100) < .01, 'Landscape and counter should agree');
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
}
