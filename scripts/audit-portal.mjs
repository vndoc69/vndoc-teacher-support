// Run on the GitHub runner against the static site prepared for deployment.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const browser = await chromium.launch({channel: 'chrome', headless: true, args: ['--no-sandbox']});
const base = process.env.PORTAL_BASE || 'http://127.0.0.1:4173/';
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
    const visible = page.locator('.card:visible');
    assert.equal(await visible.count(), 15);
    assert.ok(await page.locator('.hero img').evaluate(img => img.complete && img.naturalWidth > 0));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'horizontal overflow at '+width);
    await page.locator('#query').fill('do thi');
    assert.equal(await visible.count(), 1);
    assert.equal(await visible.getAttribute('data-id'),'mathlab');
    await page.locator('#reset').click();
    await page.locator('#grade').selectOption('2');
    assert.ok(!(await page.locator('[data-id=exam]').isVisible()));
    await page.locator('#subject').selectOption('Tiếng Việt');
    await page.getByRole('button',{name:'Trò chơi',exact:true}).click();
    assert.ok(await page.locator('[data-id=garden]').isVisible());
    assert.ok(!(await page.locator('[data-id=tank]').isVisible()));
    await page.reload();
    assert.equal(await page.locator('#grade').inputValue(),'2');
    await page.locator('[data-id=garden] .save').click();
    await page.locator('#saved').click();
    await page.reload();
    assert.equal(await visible.count(),1);
    assert.equal(await visible.getAttribute('data-id'),'garden');
    await visible.locator('.save').click();
    assert.ok(await page.locator('#empty').isVisible());
    await page.locator('#show-all').click();
    assert.equal(await visible.count(),15);
    const targets = await page.locator('.launch').evaluateAll(items => items.map(item=>item.href));
    assert.equal(new Set(targets).size,targets.length);
    await page.locator('[data-id=picker] .launch').click();
    assert.match(await page.title(),/Gọi Tên/i);
    await page.goBack();
    await page.locator('#query').fill('batde');
    assert.equal(await visible.getAttribute('data-id'), 'bat-de');
    assert.equal(await visible.locator('.launch').getAttribute('href'), 'https://batde.vndoc.edu.vn/');
    if (width === 390) {
      await visible.locator('.launch').click();
      assert.match(await page.title(), /bắt dê/i);
      await page.goBack();
      await page.locator('#reset').click();
      await page.locator('#grade').selectOption('5');
      await page.locator('#subject').selectOption('Toán');
      await page.locator('#query').fill('toan-tu-duy');
      assert.equal(await visible.getAttribute('data-id'), 'toan-tu-duy');
      await visible.locator('.launch').click();
      assert.match(await page.title(), /Toán tư duy/i);
      await page.getByRole('button',{name:'Lớp 5',exact:true}).click();
      await page.locator('#go').click();
      assert.ok(await page.locator('#a0').isVisible());
      await page.goBack();
    }
    await page.evaluate(() => localStorage.setItem('batde:v1', '{}'));
    await page.reload();
    await page.locator('#reset').click();
    assert.equal(await page.locator('[data-id=bat-de] .launch').getAttribute('href'), '/apps/bat-de/');
    await page.locator('[data-id=bat-de] .launch').click();
    assert.match(await page.title(),/bắt dê/i);
    await page.goBack();
    await page.locator('[data-id=admission] .launch').click();
    assert.match(await page.title(),/tổ hợp/i);
    assert.deepEqual(errors,[]);
    console.log('PORTAL PASS '+width+'px · navigation, filter, search, bookmarks, local apps, overflow');
    await page.close();
  }
  if (process.env.PORTAL_BASE) console.log('LIVE PORTAL PASS '+base);
  const page = await browser.newPage();
  await page.goto(base);
  const targets = process.env.PORTAL_BASE ? [] : await page.locator('a.launch').evaluateAll(items => items.filter(item=>item.origin !== location.origin).map(item=>item.href));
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
