import assert from 'node:assert/strict';

export async function checkMedia(page, path) {
  if (path === '/projects/bomnae-masil') {
    const slider = page.getByRole('slider', { name: '개별 핀과 묶은 핀 비교' });
    const value = async () => Number(await slider.getAttribute('aria-valuenow'));
    const start = await value();
    await slider.press('ArrowRight');
    assert(await value() > start, 'Compare slider keyboard movement');
    await slider.press('ArrowLeft');
  }
  if (!path.startsWith('/posts/')) return;
  const block = page.locator('main .prose pre').first();
  if (await block.count()) {
    assert(await block.evaluate(el => !!el.closest('.expressive-code')), 'Missing highlighting');
    await page.getByRole('button', { name: '코드 복사' }).first().click();
    await page.getByText('복사 완료', { exact: true }).first().waitFor({ timeout: 5000 });
  }
  for (const area of ['header', '.prose']) {
    const image = page.locator('main article ' + area + ' img').first();
    if (!await image.count()) continue;
    await image.scrollIntoViewIfNeeded();
    await image.click();
    const modal = page.locator('dialog[data-rmiz-modal][open]');
    await modal.waitFor({ timeout: 5000 });
    await modal.locator('img').evaluate(img => img.decode());
    await page.keyboard.press('Escape');
    await modal.waitFor({ state: 'hidden', timeout: 5000 });
  }
}
