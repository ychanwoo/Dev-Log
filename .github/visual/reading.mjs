import assert from 'node:assert/strict';

// Use the same rendered page as the preview so new posts get checked automatically.
export async function checkReadingLayout(page, path) {
  const viewport = page.viewportSize();
  const archive = path === '/posts';
  const heading = archive ? 'main article h2' : 'main article h1';
  if (archive) {
    const search = page.getByRole('search');
    await search.getByRole('button', { name: '검색' }).waitFor();
    assert.equal(await search.getByRole('combobox').count(), 3);
  }
  await page.evaluate(() => document.fonts.ready);
  try {
    for (const width of [320, 768]) {
      await page.setViewportSize({ width, height: 844 });
      for (const theme of ['light', 'dark']) {
        await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
        const problems = await page.evaluate(selector => {
          const issues = [];
          if (document.documentElement.scrollWidth > innerWidth + 1) issues.push('page overflow');
          const headings = document.querySelectorAll(selector);
          if (!headings.length) issues.push('missing title');
          for (const el of headings) {
            if (!el.innerText.trim() || !el.clientWidth || el.scrollWidth > el.clientWidth + 1 ||
                el.scrollHeight > el.clientHeight + 1) issues.push('clipped title: ' + el.innerText);
          }
          for (const el of document.querySelectorAll('form[role="search"] :is(input,select,button)')) {
            if (el.offsetWidth < 44 || el.offsetHeight < 44) issues.push('small control: ' + el.name);
          }
          return issues;
        }, heading);
        assert.deepEqual(problems, [], JSON.stringify({ path, width, theme, problems }));
      }
    }
  } finally {
    await page.evaluate(() => { delete document.documentElement.dataset.theme; });
    await page.setViewportSize(viewport);
  }
}
