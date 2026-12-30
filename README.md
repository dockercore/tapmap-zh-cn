# TapMap 简体中文语言包

适用于 TapMap v1.16.2 的非官方简体中文补丁。上游项目：[olalie/tapmap](https://github.com/olalie/tapmap)（MIT）。

补丁通过 Dash 自动加载的 `assets/zh-CN.js` 翻译页面文本，不反编译或修改 Python 主体，不采集网络数据，也不增加网络请求目标。三个 JSON 字典均从本机 `/assets/` 读取。

## 覆盖范围

- 主菜单、按钮、状态栏、表格、地图工具提示。
- 网络洞察、重要连接、开放端口、GeoIP 管理等弹窗。
- 每日活动报告、帮助、关于等长文本。
- 使用 TapMap 自带 pycountry 中文数据生成国家/地区名称映射。
- 中文使用 macOS 苹方等系统字体回退。

## 安装

先从 macOS 菜单栏完全退出 TapMap，然后运行：

```bash
./install.sh
```

如果应用安装在其他位置：

```bash
./install.sh "/路径/TapMap.app"
```

重新打开 TapMap，访问 `http://127.0.0.1:8050/`。

## 恢复英文

先退出 TapMap，然后运行：

```bash
./uninstall.sh
```

安装前已存在的同名文件保存在：

```text
~/Library/Application Support/TapMap-zh-CN/<版本>/<时间>/
```

## 注意事项

- 当前仅针对 TapMap v1.16.2 验证。升级官方应用后，应重新获取匹配版本的语言包。
- 这是资源级补丁，不是上游官方本地化。修改已签名 App 的资源后，原 Developer ID 签名密封状态会发生变化；恢复脚本可移除补丁并还原资源。
- 界面文本来自上游版本，动态新增文本若未收录会保留英文，不影响网络功能。
- TapMap 名称、IP、端口、路径、进程名、运营商和产品名保持原始数据。

## 验证

```bash
node --check assets/zh-CN.js
python3 tests/test_pack.py
node tests/test_translate.js

# 需要 TapMap 正在 127.0.0.1:8050 运行，且本机有 Google Chrome
node tests/test_browser.js
node tests/audit_browser.js
```

浏览器测试产物写入 `artifacts/`，该目录已被 Git 忽略，避免提交本机 IP、进程名和连接历史。
