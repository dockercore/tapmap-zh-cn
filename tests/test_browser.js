const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const outDir = path.join(__dirname, '..', 'artifacts');
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto('http://127.0.0.1:8050/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(() => window.tapmapZhCN && window.tapmapZhCN.dictionariesLoaded >= 2, { timeout: 20000 });
    await page.waitForTimeout(1200);

    const initial = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      title: document.title,
      dictionarySize: window.tapmapZhCN.dictionarySize,
      dictionariesLoaded: window.tapmapZhCN.dictionariesLoaded,
      bodyText: document.body.innerText,
      dynamic: window.tapmapZhCN.translate('STATUS: OK | LIVE: TCP 1 EST 1 LST 0 UDP R 0 B 0 | CACHE: SOCK 1 | UPDATED: 12:00:00 | MYLOC: Beijing'),
      font: getComputedStyle(document.querySelector('.app')).fontFamily
    }));
    if (initial.lang !== 'zh-CN') throw new Error(`Unexpected lang: ${initial.lang}`);
    if (!initial.dynamic.includes('状态: 正常') || !initial.dynamic.includes('我的位置:')) {
      throw new Error(`Dynamic translation failed: ${initial.dynamic}`);
    }
    if (!initial.font.includes('PingFang SC')) throw new Error(`Chinese fallback font missing: ${initial.font}`);

    await page.click('#btn_menu');
    await page.waitForTimeout(400);
    const menuText = await page.locator('#menu_panel').textContent();
    for (const expected of ['网络洞察', '每日活动报告', '开放端口', '技术详情', '退出']) {
      if (!menuText.includes(expected)) throw new Error(`Menu missing translation: ${expected}\n${menuText}`);
    }
    await page.screenshot({ path: path.join(outDir, 'tapmap-zh-cn-menu.png'), fullPage: true });

    await page.locator('#menu_panel details').nth(3).locator('summary').click();
    await page.waitForTimeout(200);
    await page.click('#menu_help');
    await page.waitForTimeout(1000);
    const helpText = await page.locator('#modal_body').innerText();
    if (!/帮助|快捷键|使用说明/.test(helpText)) throw new Error(`Help was not localized: ${helpText.slice(0, 500)}`);
    await page.screenshot({ path: path.join(outDir, 'tapmap-zh-cn-help.png'), fullPage: true });

    const report = {
      lang: initial.lang,
      title: initial.title,
      dictionarySize: initial.dictionarySize,
      dictionariesLoaded: initial.dictionariesLoaded,
      dynamic: initial.dynamic,
      font: initial.font,
      menuSample: menuText.slice(0, 800),
      helpSample: helpText.slice(0, 800),
      pageErrors: errors,
      screenshots: ['artifacts/tapmap-zh-cn-menu.png', 'artifacts/tapmap-zh-cn-help.png']
    };
    fs.writeFileSync(path.join(outDir, 'browser-verification.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
    if (errors.length) throw new Error(`Browser page errors: ${errors.join('; ')}`);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exit(1);
});
