import { checkSectionScroll } from './section-scroll.mjs';
import assert from 'node:assert/strict';

const site = 'https://youngchan-woo.vercel.app';
const profiles = ['https://github.com/ychanwoo', 'https://www.linkedin.com/in/youngchan-woo/'];

export async function checkRelease(page, path) {
  const footer = page.locator('#contact a[rel~="me"]');
  assert.deepEqual(await footer.evaluateAll(links => links.map(link => link.href)), profiles);
  assert.equal(new URL(await page.locator('link[rel="canonical"]').getAttribute('href')).href, site + path);

  if (path === '/') {
    assert.equal(await page.locator('#profile .skill-card').count(), 20);
    const person = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes =>
      nodes.map(node => JSON.parse(node.textContent)).find(data => data['@type'] === 'Person'));
    assert.deepEqual(person.sameAs, profiles);
    assert.equal(person.url, site + '/');
    assert.equal(await page.locator('.activity a[rel~="me"]').getAttribute('href'), profiles[0]);
    assert.equal(await page.locator('a[href="/about#korus"]').count(), 1);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    assert.equal(og, site + '/og/home.png');
    const dimensions = await page.evaluate(async () => {
      const image = new Image();
      image.src = '/og/home.png';
      await image.decode();
      return [image.naturalWidth, image.naturalHeight];
    });
    assert.deepEqual(dimensions, [1200, 630]);
  }
  if (path === '/about') {
    assert.deepEqual(await page.locator('.socials a[rel~="me"]').evaluateAll(links => links.map(a => a.href)), profiles);
    const schools = page.locator('.schools img');
    const scholarship = page.locator('#korus .honor-line img');
    assert.equal(await schools.count(), 3);
    assert.equal(await scholarship.count(), 1);
    for (const logo of await schools.or(scholarship).all()) {
      await logo.scrollIntoViewIfNeeded();
      await logo.evaluate(img => img.decode());
    }
    assert.equal(await page.locator('#tools .tools li').count(), 20);
    await page.locator('#csusm a[href="#korus"]').waitFor({ state: 'attached' });
    await page.locator('#korus a[href="#csusm"]').waitFor({ state: 'attached' });
    await checkSectionScroll(page);
  }
  if (path === '/posts') {
    const base = new URL(page.url()).origin;
    const read = async route => {
      const response = await page.request.get(base + route);
      assert.equal(response.status(), 200, route);
      return response.text();
    };
    assert((await read('/robots.txt')).includes(site + '/sitemap.xml'));
    const sitemap = await read('/sitemap.xml');
    const feed = await read('/rss.xml');
    const links = [...feed.matchAll(/<item>\s*<title>[^<]*<\/title>\s*<link>([^<]+)<\/link>/g)].map(match => match[1]);
    assert(links.length > 0);
    assert.equal(new Set(links).size, links.length);
    for (const link of links) {
      assert(link.startsWith(site + '/posts/'));
      assert(sitemap.includes('<loc>' + link + '</loc>'), link);
    }
    assert.equal(await page.locator('link[type="application/rss+xml"]').getAttribute('href'), site + '/rss.xml');
  }
  console.log('Release checks passed:', path);
}
