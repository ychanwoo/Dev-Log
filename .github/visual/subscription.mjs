import assert from 'node:assert/strict';

export async function checkSubscription({ browser, page, origin, output, device, results }) {
  const feed = 'https://youngchan-woo.vercel.app/rss.xml';
  const xml = await page.request.get(origin + '/rss.xml');
  assert.equal(xml.status(), 200);
  assert.match(xml.headers()['content-type'], /application\/rss\+xml/);
  assert((await xml.text()).includes(feed));
  const plain = await browser.newPage({ javaScriptEnabled: false });
  await plain.goto(origin + '/posts');
  assert.equal(await plain.locator('main a[href="/rss.xml"]').count(), 1);
  await plain.close();

  const keyboard = key => page.keyboard.press(key);
  const focused = async el => assert(await el.evaluate(node => node === document.activeElement));
  await page.locator('a[href="#main-content"]').focus();
  await keyboard('Enter');
  await focused(page.locator('#main-content'));
  const menu = page.getByRole('navigation', { name: '주요 메뉴' });
  for (const name of ['Home', 'About', 'Projects', 'Blog']) {
    assert(await menu.getByRole('link', { name, exact: true }).isVisible(), name);
  }
  const blog = menu.getByRole('link', { name: 'Blog', exact: true });
  assert.equal(await blog.getAttribute('aria-current'), 'page');
  await blog.focus();
  await keyboard('Tab');
  await focused(menu.locator('.search-link'));
  await keyboard('Enter');
  await focused(page.locator('#post-search'));
  await blog.focus();
  await keyboard('Control+k');
  await focused(page.locator('#post-search'));
  const trigger = page.locator('main a[href="/rss.xml"]');
  const dialog = page.getByRole('dialog', { name: /RSS.*구독/ });
  const close = dialog.getByRole('button', { name: '닫기' });
  const copy = dialog.getByRole('button', { name: '복사' });
  const reader = dialog.getByRole('link', { name: /Feedly/ });
  const snap = async state => {
    const file = device + '-rss-' + state + '.png';
    const overflow = await dialog.evaluate(el => el.scrollWidth - el.clientWidth);
    assert(overflow <= 1);
    await page.screenshot({ path: output + '/' + file, animations: 'disabled' });
    results.push({ device, path: '/posts', state, file, overflow });
  };
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await trigger.focus();
  await keyboard('Enter');
  await dialog.waitFor({ timeout: 5000 });
  await focused(close);
  assert.equal(await dialog.getByText(feed, { exact: true }).count(), 1);
  assert.equal(await reader.getAttribute('href'), 'https://feedly.com/i/subscription/feed/' + encodeURIComponent(feed));
  assert(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches &&
    getComputedStyle(document.documentElement).overflowY === 'hidden'));
  await snap('open');
  await keyboard('Shift+Tab');
  await focused(reader);
  await keyboard('Tab');
  await focused(close);
  await keyboard('Tab');
  await focused(copy);
  await page.context().grantPermissions(['clipboard-write','clipboard-read'], { origin });
  await copy.click();
  await dialog.getByText('주소를 복사했어요.').waitFor({ timeout: 4000 });
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), feed);
  await snap('copied');
  await keyboard('Escape');
  await dialog.waitFor({ state: 'hidden' });
  await focused(trigger);
  await page.evaluate(() => document.documentElement.dataset.theme = 'dark');
  await trigger.click();
  await snap('dark');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true }));
  await copy.click();
  await dialog.getByText(/직접 선택/).waitFor({ timeout: 4000 });
  assert.equal(await page.evaluate(() => getSelection().toString()), feed);
  if (device === 'mobile') {
    await page.setViewportSize({ width: 320, height: 568 });
    await snap('manual-320');
    await page.setViewportSize({ width: 390, height: 844 });
  }
  await close.click();
  await focused(trigger);
  await page.evaluate(() => {
    delete document.documentElement.dataset.theme;
    window.scrollTo({ top: 60, behavior: 'instant' });
  });
  const y = await page.evaluate(() => scrollY);
  await keyboard('Enter');
  await dialog.waitFor();
  await keyboard('Escape');
  await dialog.waitFor({ state: 'hidden' });
  assert.equal(await page.evaluate(() => scrollY), y);
  await page.locator('[name=q]').fill('CORS');
  await page.locator('form[role=search] summary').click();
  await page.locator('select[name=category]').selectOption({ label: '웹 기초' });
  await page.locator('form[role=search] .journal-filters button[type=submit]').click();
  await page.waitForURL(url => url.searchParams.get('q') === 'CORS');
  await page.locator('article a[href="/posts/cors"]').waitFor();
  await page.getByRole('link', { name: '전체 초기화', exact: true }).click();
  await page.waitForURL(origin + '/posts');
  assert.equal(await page.locator('input[name=q]').inputValue(), '');
  const images = page.locator('main article img.object-cover:not(.rounded-full)');
  assert(await images.count() > 1);
  assert.equal(await images.nth(1).getAttribute('loading'), 'lazy');
  console.log(device, 'RSS, keyboard, filters, lazy loading passed');
}
