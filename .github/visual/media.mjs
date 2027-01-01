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
  const images = page.locator('main article :is(header, .prose) [data-rmiz]');
  assert(await images.count() > 0, 'Missing zoomable cover');
  for (const wrapper of await images.all()) {
    const image = wrapper.locator('img');
    await image.scrollIntoViewIfNeeded();
    await image.evaluate(img => img.decode());
    const alt = await image.getAttribute('alt');
    assert(alt?.trim() && !/\.(png|jpe?g|gif|svg|webp|avif)$/i.test(alt), 'Describe the image');
    const button = wrapper.getByRole('button', {
      name: '이미지 확대: ' + alt, exact: true,
    });
    await button.waitFor({ timeout: 5000 });
    const box = await button.boundingBox();
    assert(box?.width >= 44 && box.height >= 44, 'Zoom control must be visible before focus');
    await button.press('Enter');
    const modal = page.getByRole('dialog', { name: alt, exact: true });
    await modal.waitFor({ timeout: 5000 });
    await modal.locator('img').evaluate(img => img.decode());
    await page.keyboard.press('Escape');
    await modal.waitFor({ state: 'hidden', timeout: 5000 });
    await page.waitForFunction(el => document.activeElement === el, await button.elementHandle(), { timeout: 5000 });
  }
}
