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
  const report = {};
  try {
    await page.goto('http://127.0.0.1:8050/', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.tapmapZhCN && window.tapmapZhCN.dictionariesLoaded === 3);
    await page.waitForTimeout(800);

    async function openModal(name, buttonId, sectionIndex) {
      await page.click('#btn_menu');
      await page.waitForTimeout(150);
      if (sectionIndex !== null) {
        const section = page.locator('#menu_panel details').nth(sectionIndex);
        if (await section.getAttribute('open') === null) {
          await section.locator('summary').click();
          await page.waitForTimeout(150);
        }
      }
      await page.click(`#${buttonId}`);
      await page.waitForTimeout(900);
      const result = await page.locator('#modal_body').evaluate(body => {
        const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
        const texts = [];
        let node;
        while ((node = walker.nextNode())) {
          const text = node.nodeValue.trim();
          if (/[A-Za-z]{3}/.test(text)) texts.push(text);
        }
        return { fullText: body.innerText, englishTextNodes: [...new Set(texts)] };
      });
      report[name] = result;
      await page.screenshot({ path: path.join(outDir, `tapmap-zh-cn-${name}.png`), fullPage: true });
      await page.click('#btn_close');
      await page.waitForTimeout(200);
    }

    await openModal('help', 'menu_help', 3);
    await openModal('about', 'menu_about', 3);
    await openModal('daily-report', 'menu_daily_report', 0);
    await openModal('open-ports', 'menu_open_ports', 1);
    await openModal('geodb', 'menu_geodb_management', 2);
    await openModal('unmapped', 'menu_unmapped', 1);
    await openModal('lan-local', 'menu_lan_local', 1);
    await openModal('significant', 'menu_significant_connections', 0);
    report.pageErrors = errors;
    fs.writeFileSync(path.join(outDir, 'english-audit.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exit(1);
});
