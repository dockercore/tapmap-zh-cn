const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { translateText, mergeDictionaries } = require('../assets/zh-CN.js');

const dict = {};
for (const name of ['zh-CN-core.json', 'zh-CN-content.json', 'zh-CN-countries.json']) {
  mergeDictionaries(dict, JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'assets', name), 'utf8')));
}

assert.strictEqual(translateText('Close', dict), '关闭');
assert.strictEqual(translateText('  Insights  ', dict), '  网络洞察  ');
assert.strictEqual(translateText('12 of the last 30 days', dict), '过去 30 天中的 12 天');
assert.strictEqual(translateText('3 applications', dict), '3 个应用');
assert.strictEqual(
  translateText('STATUS: OK | LIVE: TCP 4 EST 2 LST 1 UDP R 0 B 1 | CACHE: SOCK 4 | UPDATED: 12:00:00 | MYLOC: Beijing', dict),
  '状态: 正常 | 实时: TCP 4 EST 2 LST 1 UDP R 0 B 1 | 缓存: SOCK 4 | 更新时间: 12:00:00 | 我的位置: Beijing'
);
assert.strictEqual(translateText('/usr/bin/example', dict), '/usr/bin/example');
assert.strictEqual(translateText('192.168.1.1', dict), '192.168.1.1');
console.log(`Translation tests passed; ${Object.keys(dict).length} dictionary entries loaded.`);
