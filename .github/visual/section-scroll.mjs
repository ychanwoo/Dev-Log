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
        if (target.id === 'korus') {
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
      window.scrollTo({ top: 0, behavior: 'instant' });
      return [...problems];
    });
    assert.deepEqual(issues, [], reducedMotion + ' — ' + issues.join(', '));
  }
}
