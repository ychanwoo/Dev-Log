import assert from 'node:assert/strict';

// Use the same rendered page as the preview so new posts get checked automatically.
export async function checkReadingLayout(page, path) {
  const viewport = page.viewportSize();
  const archive = path === '/posts';
  const heading = archive ? 'main article h2' : 'main article h1';
  if (archive) {
    const search = page.getByRole('search');
    await search.locator('summary').click();
    await search.locator('.journal-filters button[type=submit]').waitFor();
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
    if (archive) await page.locator('form[role=search] summary').click();
  }
}

// Shared navigation stays visible even where the original mobile menu collapsed.
export async function checkNavigation(page, path) {
  const viewport = page.viewportSize();
  try {
    for (const width of [320, 768]) {
      await page.setViewportSize({ width, height: 844 });
      for (const theme of ['light', 'dark']) {
        const issues = await page.evaluate(async value => {
          document.documentElement.dataset.theme = value;
          await document.fonts.ready;
          const problems = [];
          const menu = document.querySelector('#site-nav');
          if (!menu?.querySelector('[aria-current]')) problems.push('no current page');
          for (const item of document.querySelectorAll('#site-nav a, #site-nav button')) {
            const box = item.getBoundingClientRect();
            if (box.left < 0 || box.right > innerWidth || box.height < 24) problems.push('navigation clipped');
          }
          if (document.documentElement.scrollWidth > innerWidth + 1) problems.push('page overflow');
          return problems;
        }, theme);
        assert.deepEqual(issues, [], JSON.stringify({ path, width, theme, issues }));
      }
    }
  } finally {
    await page.evaluate(() => delete document.documentElement.dataset.theme);
    await page.setViewportSize(viewport);
  }
}
