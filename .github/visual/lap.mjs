import assert from 'node:assert/strict';

// Exercise the native scroll range on both viewport presets, including a reverse lap.
export async function checkLap(page) {
  const wheel = page.locator('.lap-distance number-flow-react');
  const read = async value => {
    await page.waitForFunction(expected => {
      const distance = document.querySelector('.lap-distance');
      const digit = distance?.querySelector('number-flow-react')?.shadowRoot
        ?.querySelector('[part~="digit"] > :not([inert])');
      return distance?.dataset.meters === expected &&
        digit?.textContent === expected[0] && distance.lastElementChild.textContent === expected.slice(1);
    }, value, { timeout: 5000 });
  };
  await read('000');
  assert.equal(await page.locator('.stride').isVisible(), false);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'smooth');
  await page.locator('.stride').waitFor({ state: 'visible' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.querySelector('.lap-distance number-flow-react').animated);
  await wheel.evaluate(el => el.addEventListener('animationsstart', () => {
    el.dataset.rolled = 'true';
  }, { once: true }));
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
  assert.equal(await wheel.getAttribute('data-rolled'), 'true');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await read('400');
  await page.waitForFunction(() => !document.querySelector('.lap-distance number-flow-react').animated);
  assert.equal(await wheel.evaluate(el => el.shadowRoot.getAnimations().filter(a => a.playState === 'running').length), 0);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await read('000');
}
