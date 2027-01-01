import assert from 'node:assert/strict';

export async function checkSectionScroll(page) {
  // Check both directions with motion enabled. Static screenshots disable the old pinning.
  for (const reducedMotion of ['no-preference', 'reduce']) {
    await page.emulateMedia({ reducedMotion });
    const issues = await page.evaluate(async () => {
      const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
      await frame();
      await frame();
      const problems = new Set();
      const panels = [...document.querySelectorAll('.about-panel')];
      const stops = [...document.querySelectorAll('.project-stop')];
      const link = document.querySelector('#csusm a[href="#korus"]');
      const title = document.querySelector('#projects-heading');
      const targets = [...panels, ...stops];
      targets.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
      for (const target of [...targets, ...targets.slice().reverse()]) {
        const offset = target.matches('.project-stop') ? 104 : innerHeight * .46;
        window.scrollBy({ top: target.getBoundingClientRect().top - offset, behavior: 'instant' });
        await frame();
        const bounds = panels.map(panel => panel.querySelector('.panel-body').getBoundingClientRect());
        for (let i = 1; i < bounds.length; i++) {
          if (bounds[i - 1].bottom > bounds[i].top + 1) problems.add('Overlap above ' + panels[i].id);
        }
        if (target.id === 'education') {
          // The CSUSM entry is now the first row. Check the actual link in both directions.
          link.scrollIntoView({ block: 'center', behavior: 'instant' });
          await frame();
          await frame();
          const rect = link.getBoundingClientRect();
          for (const y of [rect.top + 2, rect.bottom - 2]) {
            if (!link.contains(document.elementFromPoint(rect.left + rect.width / 2, y))) {
              problems.add('CSUSM link obscured');
            }
          }
        }
        if (target.matches('.project-stop')) {
          const heading = title.getBoundingClientRect();
          const row = target.getBoundingClientRect();
          if (heading.right > row.left && heading.bottom > row.top) problems.add('Project heading obscures content');
        }
      }
      // Sample the same block entering, resting, leaving and returning.
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const samples = panels.length
        ? [document.querySelector('#korus .panel-body'), stops[1].querySelector('.project-focus')]
        : document.querySelector('.journey')
          ? [document.querySelector('#profile ul[data-scroll-focus]'), document.querySelector('.practice')?.parentElement]
          : [document.querySelector('#bomnae-masil .archive-grid'), document.querySelector('#hobbism .archive-grid')];
      for (const content of samples) {
        if (!content?.hasAttribute('data-scroll-focus') && !panels.length) {
          problems.add('Missing scroll content');
          continue;
        }
        const target = content.parentElement;
        const height = target.offsetHeight;
        const edge = innerHeight * .9;
        const middle = innerHeight * .53 - height / 2;
        const scales = [];
        for (const top of [edge, middle, innerHeight * .16 - height, middle, edge]) {
          window.scrollBy({ top: target.getBoundingClientRect().top - top, behavior: 'instant' });
          await frame();
          await frame();
          const box = content.getBoundingClientRect();
          const area = target.getBoundingClientRect();
          if (box.top < area.top - 1 || box.bottom > area.bottom + 1 ||
              box.left < area.left - 1 || box.right > area.right + 1) problems.add('Outside section');
          if (document.documentElement.scrollWidth > innerWidth + 1) problems.add('Horizontal overflow');
          scales.push(box.width / content.offsetWidth);
        }
        const expected = reduced ? [1, 1, 1, 1, 1] : [.9, 1, .9, 1, .9];
        if (scales.some((value, i) => Math.abs(value - expected[i]) > .02)) {
          problems.add('Unexpected scroll scale ' + scales.join(', '));
        }
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      return [...problems];
    });
    assert.deepEqual(issues, [], reducedMotion + ' — ' + issues.join(', '));
  }
}
