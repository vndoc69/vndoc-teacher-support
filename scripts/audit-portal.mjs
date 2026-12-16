// Run on the GitHub runner against the static site prepared for deployment.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const browser = await chromium.launch({channel: 'chrome', headless: true, args: ['--no-sandbox']});
const base = process.env.PORTAL_BASE || 'http://127.0.0.1:4173/';
const expected = new Set([
  'https://english9.vndoc.edu.vn/',
  'https://english.vndoc.edu.vn/',
  'https://net-chu.vndoc.edu.vn/',
  'https://batde.vndoc.edu.vn/?game=goat',
  'https://batde.vndoc.edu.vn/?game=farm',
  'https://batde.vndoc.edu.vn/?game=egg',
  'https://batde.vndoc.edu.vn/?game=fire',
  'https://batde.vndoc.edu.vn/?game=cards',
  'https://batde.vndoc.edu.vn/?game=duck',
  'https://batde.vndoc.edu.vn/?game=tug',
  'https://games.vndoc.edu.vn/',
  'https://games.vndoc.edu.vn/cloud-garden/',
  'https://luyen-thi.vndoc.edu.vn/',
  'https://toan-tu-duy.vndoc.edu.vn/',
  'https://math.vndoc.edu.vn/',
  'https://math.vndoc.edu.vn/geometry/'
]);
try {
  if (process.env.PORTAL_BASE) {
    const probe = await browser.newPage();
    const deadline = Date.now() + 120_000;
    while (true) {
      await probe.goto(base, {waitUntil: 'domcontentloaded'});
      if (await probe.locator('[data-id="toan-tu-duy"] .launch').count()) break;
      if (Date.now() >= deadline) throw new Error('The production alias still serves the previous catalog');
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
    await probe.close();
  }
  for (const width of (process.env.PORTAL_BASE ? [390] : [320,390,768,1024,1440])) {
    const page = await browser.newPage({viewport: {width,height:width > 768 ? 900 : 844}});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base);
    const visible = page.locator('article.card:not([hidden])');
    assert.equal(await visible.count(), 16);
    assert.equal(await page.locator('#saved').count(), 0);
    assert.equal(await page.locator('#title').count(), 0);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'horizontal overflow at '+width);
    const targets = await page.locator('a.launch').evaluateAll(items => items.map(item=>item.href));
    assert.deepEqual(new Set(targets), expected);
    await page.locator('#query').fill('do thi');
    assert.equal(await visible.count(), 1);
    assert.equal(await visible.getAttribute('data-id'),'mathlab');
    await page.locator('#reset').click();
    await page.locator('#grade').selectOption('2');
    assert.ok(await page.locator('[data-id=garden]').isVisible());
    assert.ok(!(await page.locator('[data-id=english9]').isVisible()));
    await page.locator('#reset').click();
    await page.locator('#subject').selectOption('Toán');
    assert.equal(await visible.count(), 5);
    await page.getByRole('button',{name:'Trò chơi',exact:true}).click();
    assert.equal(await visible.count(), 2);
    assert.ok(await page.locator('[data-id=garden]').isVisible());
    assert.ok(!(await page.locator('[data-id=mathlab]').isVisible()));
    await page.locator('#reset').click();
    await page.getByRole('button',{name:'Trò chơi',exact:true}).click();
    assert.equal(await visible.count(), 10);
    assert.equal(await page.locator('[data-game-group="goi-ten"]:not([hidden])').count(), 7);
    assert.ok(await page.locator('#goi-ten-heading').isVisible());
    await page.locator('#reset').click();
    assert.deepEqual(errors,[]);
    console.log('PORTAL PASS '+width+'px · 16 catalog cards, 7 individual Gọi tên games, navigation, filters, search, overflow');
    await page.close();
  }
  if (process.env.PORTAL_BASE) console.log('LIVE PORTAL PASS '+base);
  const page = await browser.newPage();
  await page.goto(base);
  const targets = process.env.PORTAL_BASE ? [] : await page.locator('a.launch').evaluateAll(items => items.map(item=>item.href));
  const results = await Promise.all(targets.map(async href => {
    const tab = await browser.newPage();
    try {
      const response = await tab.goto(href,{waitUntil:'domcontentloaded',timeout:18000});
      return [href,response?.status(),(await tab.title()).slice(0,120)];
    } catch (error) { return [href,'unconfirmed',error.name]; }
    finally { await tab.close(); }
  }));
  results.forEach(result => console.log('PUBLIC LANDING '+JSON.stringify(result)));
} finally { await browser.close(); }
