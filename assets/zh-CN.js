/* TapMap Simplified Chinese language pack
 * Loaded automatically by Dash from the assets directory.
 * Upstream: https://github.com/olalie/tapmap (MIT)
 */
(function (root) {
  "use strict";

  const EXTRA_EXACT = {
    "Close": "关闭",
    "Cancel": "取消",
    "Save": "保存",
    "Apply": "应用",
    "OK": "正常",
    "Yes": "是",
    "No": "否",
    "Enabled": "已启用",
    "Disabled": "已禁用",
    "Unknown": "未知",
    "Verified": "已验证",
    "Unverified": "未验证",
    "Today": "今天",
    "Yesterday": "昨天",
    "Activity": "活动",
    "Application": "应用",
    "Applications": "应用",
    "Network operator": "网络运营商",
    "Country": "国家/地区",
    "Port": "端口",
    "Ports": "端口",
    "Process": "进程",
    "Processes": "进程",
    "Service": "服务",
    "Services": "服务",
    "Local": "本机",
    "Remote": "远程",
    "Address": "地址",
    "Path": "路径",
    "Name": "名称",
    "Type": "类型",
    "State": "状态",
    "Status": "状态",
    "Details": "详细信息",
    "Technical details": "技术详情",
    "Last seen": "最近出现",
    "Active days": "活跃天数",
    "Top 5+": "前 5+ 项",
    "[APPS]": "[应用]",
    "[PROVIDERS]": "[运营商]",
    "[COUNTRIES]": "[国家/地区]",
    "[PORTS]": "[端口]",
    "Insights": "网络洞察",
    "Network": "网络",
    "Tools": "工具",
    "Info": "信息",
    "Help": "帮助",
    "About": "关于",
    "Daily activity report (D)": "每日活动报告 (D)",
    "Insights panel (I)": "洞察面板 (I)",
    "Significant connections (S)": "重要连接 (S)",
    "Notifications (N)": "通知 (N)",
    "Unmapped public services (U)": "未定位的公网服务 (U)",
    "LAN/LOCAL services (L)": "局域网/本机服务 (L)",
    "Open ports (O)": "开放端口 (O)",
    "GeoIP Database Management (G)": "GeoIP 数据库管理 (G)",
    "Export cache (E)": "导出缓存 (E)",
    "Clear cache (C)": "清除缓存 (C)",
    "Run TapMap automatically (R)": "登录时自动运行 TapMap (R)",
    "Help (H)": "帮助 (H)",
    "About (A)": "关于 (A)",
    "Fit connections (Z)": "缩放以显示全部连接 (Z)",
    "Technical details (T)": "技术详情 (T)",
    "Exit (X)": "退出 (X)",
    "No GeoIP database – press G": "未找到 GeoIP 数据库 – 按 G 管理",
    "IP Geolocation by": "IP 地理位置数据提供方：",
    "Download plot as a png": "下载为 PNG 图片",
    "Zoom": "缩放",
    "Pan": "平移",
    "Box Select": "框选",
    "Lasso Select": "套索选择",
    "Zoom in": "放大",
    "Zoom out": "缩小",
    "Autoscale": "自动缩放",
    "Reset axes": "重置坐标",
    "Show closest data on hover": "悬停时显示最近的数据",
    "Compare data on hover": "悬停时比较数据",
    "Toggle Spike Lines": "切换参考线",
    "Toggle show closest data on hover": "切换悬停数据提示"
  };

  const NUMBER_WORDS = {
    zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5",
    six: "6", seven: "7", eight: "8", nine: "9", ten: "10"
  };

  function localizeNumberWords(value) {
    return value.replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten)\b/gi,
      (word) => NUMBER_WORDS[word.toLowerCase()] || word);
  }

  function translateDynamicSentence(text) {
    let match = text.match(/^About (.+)$/);
    if (match) return `关于 ${match[1]}`;

    match = text.match(/^TapMap now has ([A-Za-z]+|\d+) days of connection history\.$/);
    if (match) return `TapMap 目前已有 ${localizeNumberWords(match[1])} 天的连接历史。`;

    if (text.startsWith("TapMap currently has connection data from only ")) {
      let days = text.match(/only one day\./) ? "1 天" : "";
      if (!days) {
        match = text.match(/only the last ([A-Za-z]+|\d+) days\./);
        if (match) days = `${localizeNumberWords(match[1])} 天`;
      }
      if (days) return `TapMap 目前仅有${days}的连接数据。历史数据增多后，报告会更可靠。`;
    }

    match = text.match(/^(.+) appeared today\.$/);
    if (match) {
      const summary = localizeNumberWords(match[1])
        .replace(/new apps?/g, "个新应用")
        .replace(/new providers?/g, "家新运营商")
        .replace(/new (?:country|countries)/g, "个新国家/地区")
        .replace(/ and /g, "和")
        .replace(/, /g, "、");
      return `今天新增了 ${summary}。`;
    }

    match = text.match(/^([A-Za-z]+|\d+) applications? used the internet during this period\. (.+)$/);
    if (match) {
      const count = localizeNumberWords(match[1]);
      const rest = match[2]
        .replace("Some were applications you used directly. Others were probably running in the background.",
          "其中一些是你直接使用的应用，另一些可能在后台运行。")
        .replace("All apps appeared briefly.", "所有应用都只短暂出现。")
        .replace("All apps were active throughout the period.", "所有应用在整个期间都保持活跃。")
        .replace("Most apps appeared briefly.", "大多数应用只短暂出现。")
        .replace("There was a fairly even mix of apps that appeared briefly and those active throughout the period.",
          "短暂出现的应用与整个期间保持活跃的应用数量较为均衡。")
        .replace("Most apps were active throughout the period.", "大多数应用在整个期间都保持活跃。")
        .trim();
      return `${count} 个应用在此期间使用了互联网。${rest}`;
    }

    match = text.match(/^([A-Za-z]+|\d+) providers? were observed\. (.+)$/);
    if (match) {
      const count = localizeNumberWords(match[1]);
      const rest = match[2]
        .replace("These are the network operators at the destinations used by your applications. A single app may use several.",
          "这些是你的应用所连接目标服务的网络运营商，一个应用可能会使用多家运营商。")
        .replace("Most observed activity was handled by a relatively small group of providers.",
          "大部分观察到的活动由相对少数的运营商承载。")
        .replace("Most activity came through a few providers.", "大部分活动通过少数几家运营商。")
        .replace("At least half of the activity came through a few providers.", "至少一半的活动通过少数几家运营商。")
        .replace("Activity was spread across many providers.", "活动分布在许多运营商之间。")
        .trim();
      return `观察到 ${count} 家运营商。${rest}`;
    }

    match = text.match(/^Applications on your computer connected to systems in ([A-Za-z]+|\d+) different countries\.$/);
    if (match) return `你的电脑上的应用连接了 ${localizeNumberWords(match[1])} 个不同国家/地区的系统。`;

    match = text.match(/^Recurrence grouping and patterns are shown once (\d+) days of connection history are available\.$/);
    if (match) return `累计 ${match[1]} 天连接历史后，将显示重复活动分组和规律。`;

    match = text.match(/^Top (\d+) providers: (\d+)%$/);
    if (match) return `前 ${match[1]} 家运营商：${match[2]}%`;

    match = text.match(/^ALL \(IPv([46])\)$/);
    if (match) return `全部地址（IPv${match[1]}）`;

    match = text.match(/^(\d+)d$/);
    if (match) return `${match[1]} 天`;
    match = text.match(/^(\d+) ms$/);
    if (match) return `${match[1]} 毫秒`;
    match = text.match(/^(\d+) km$/);
    if (match) return `${match[1]} 公里`;
    match = text.match(/^(\d+) min$/);
    if (match) return `${match[1]} 分钟`;
    match = text.match(/^(\d+) days$/);
    if (match) return `${match[1]} 天`;
    return text;
  }

  const INLINE_LABEL_RULES = [
    [/^Local version\/date:\s*/gm, "本地版本/日期："],
    [/^Location:\s*/gm, "位置："],
    [/^Network operator:\s*/gm, "网络运营商："],
    [/^Coordinates:\s*/gm, "坐标："],
    [/^Executable:\s*/gm, "可执行文件："],
    [/^Process:\s*/gm, "进程："],
    [/^Services:\s*/gm, "服务："],
    [/^App:\s*/gm, "应用："],
    [/^Ports:\s*/gm, "端口："],
    [/^Procs:\s*/gm, "进程："],
    [/^Generated\s*:\s*/gm, "生成时间："],
    [/^Window\s*:\s*/gm, "时间窗口："],
    [/^Legend\s*:\s*/gm, "图例："]
  ];

  const INLINE_VALUE_RULES = [
    [/\bNetworks:/g, "网络数："],
    [/\bIPs:/g, "IP 数："],
    [/\bPorts:/g, "端口数："],
    [/\bProcs:/g, "进程数："],
    [/\bMultiple networks \((\d+)\)/g, "多个网络（$1）"],
    [/\((\d+) services\)/g, "（$1 个服务）"],
    [/\bLat ([^,]+), Lon ([^\n]+)/g, "纬度 $1，经度 $2"],
    [/\bTimeline: oldest left, today right/g, "时间线：最早在左，今天在右"],
    [/\bActive day\b/g, "活跃日"],
    [/\bNo activity\b/g, "无活动"],
    [/\b(\d+) days shown\b/g, "显示 $1 天"],
    [/\b(\d+) days with data\b/g, "$1 天有数据"],
    [/\b(\d+)\/30 days\b/g, "$1/30 天"],
    [/\bStable \((\d+)[–-](\d+) days\)/g, "稳定（$1–$2 天）"],
    [/\bRecurring \((\d+)[–-](\d+) days\)/g, "反复出现（$1–$2 天）"],
    [/\bOccasional \((\d+)[–-](\d+) days\)/g, "偶尔出现（$1–$2 天）"],
    [/\bSeen once \(1 day\)/g, "仅出现一次（1 天）"],
    [/\bOne-day providers \((\d+) entries\)/g, "仅活跃一天的运营商（$1 条）"],
    [/\bAPPLICATIONS\b/g, "应用"],
    [/\bCOUNTRIES\b/g, "国家/地区"],
    [/\bPROVIDERS\b/g, "运营商"],
    [/\bPORTS\b/g, "端口"]
  ];

  const PHRASE_RULES = [
    [/^(\d+) of the last 30 days$/, "过去 30 天中的 $1 天"],
    [/^Last (\d+) days$/, "最近 $1 天"],
    [/^(\d+) applications?$/, "$1 个应用"],
    [/^(\d+) connections?$/, "$1 条连接"],
    [/^(\d+) countries$/, "$1 个国家/地区"],
    [/^(\d+) network operators?$/, "$1 个网络运营商"],
    [/^(\d+) ports?$/, "$1 个端口"],
    [/^(\d+) active days$/, "$1 个活跃天数"],
    [/^Showing (\d+) of (\d+) entries$/, "显示 $2 条中的 $1 条"],
    [/^(\d+) entries$/, "$1 条记录"]
  ];

  function translateText(value, dictionary) {
    if (typeof value !== "string" || !value.trim()) return value;
    const leading = (value.match(/^\s*/) || [""])[0];
    const trailing = (value.match(/\s*$/) || [""])[0];
    const text = value.trim();

    if (dictionary[text]) return leading + dictionary[text] + trailing;

    if (text.includes(", ")) {
      const parts = text.split(", ");
      if (parts.length > 1 && parts.every(part => dictionary[part])) {
        return leading + parts.map(part => dictionary[part]).join("、") + trailing;
      }
      const place = text.match(/^(.+?,\s*)([A-Za-z][A-Za-z .,'()\-]+)$/);
      if (place && dictionary[place[2]]) {
        return leading + place[1] + dictionary[place[2]] + trailing;
      }
    }

    const dynamicSentence = translateDynamicSentence(text);
    if (dynamicSentence !== text) return leading + dynamicSentence + trailing;

    if (text.startsWith("STATUS:")) {
      return leading + text
        .replace(/^STATUS:/, "状态:")
        .replace(/\bWAIT\b/g, "等待")
        .replace(/\bERROR\b/g, "错误")
        .replace(/\bOK\b/g, "正常")
        .replace(/\s\|\sLIVE:/, " | 实时:")
        .replace(/\s\|\sCACHE:/, " | 缓存:")
        .replace(/\s\|\sUPDATED:/, " | 更新时间:")
        .replace(/\s\|\sMYLOC:/, " | 我的位置:") + trailing;
    }

    let inline = text;
    for (const [pattern, replacement] of INLINE_LABEL_RULES) {
      inline = inline.replace(pattern, replacement);
    }
    for (const [pattern, replacement] of INLINE_VALUE_RULES) {
      inline = inline.replace(pattern, replacement);
    }
    if (inline !== text) return leading + inline + trailing;

    for (const [pattern, replacement] of PHRASE_RULES) {
      if (pattern.test(text)) return leading + text.replace(pattern, replacement) + trailing;
    }
    return value;
  }

  function mergeDictionaries(target, source) {
    for (const [key, value] of Object.entries(source || {})) {
      if (typeof key === "string" && typeof value === "string" && key.trim() && value) {
        target[key.trim()] = value;
      }
    }
    return target;
  }

  const api = { translateText, mergeDictionaries, EXTRA_EXACT };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const dictionary = Object.assign({}, EXTRA_EXACT);
  const style = document.createElement("style");
  style.id = "tapmap-zh-cn-font";
  style.textContent = `
    :root {
      --mx-font: "Twemoji Country Flags", ui-monospace, SFMono-Regular, Menlo,
        Consolas, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", monospace;
    }
  `;
  document.head.appendChild(style);
  document.documentElement.lang = "zh-CN";
  document.title = "TapMap - 实时网络连接地图";

  function translateAttributes(element) {
    if (!element.getAttribute) return;
    for (const name of ["title", "aria-label", "placeholder", "alt"]) {
      const current = element.getAttribute(name);
      if (!current) continue;
      const translated = translateText(current, dictionary);
      if (translated !== current) element.setAttribute(name, translated);
    }
  }

  function translateTree(scope) {
    const rootNode = scope && scope.nodeType ? scope : document.body;
    if (!rootNode) return;
    const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|OPTION)$/.test(parent.tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    let current;
    while ((current = walker.nextNode())) nodes.push(current);
    for (const node of nodes) {
      const translated = translateText(node.nodeValue, dictionary);
      if (translated !== node.nodeValue) node.nodeValue = translated;
    }
    if (rootNode.querySelectorAll) {
      for (const element of rootNode.querySelectorAll("[title],[aria-label],[placeholder],[alt]")) {
        translateAttributes(element);
      }
    }
    translateAttributes(rootNode);
  }

  let scheduled = false;
  function scheduleTranslation() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      translateTree(document.body);
    });
  }

  async function loadDictionary(name) {
    try {
      const response = await fetch(`/assets/${name}`, { cache: "no-cache" });
      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
      mergeDictionaries(dictionary, await response.json());
      return true;
    } catch (error) {
      console.warn(`[TapMap 中文] 无法加载 ${name}:`, error);
      return false;
    }
  }

  async function start() {
    const results = await Promise.all([
      loadDictionary("zh-CN-core.json"),
      loadDictionary("zh-CN-content.json"),
      loadDictionary("zh-CN-countries.json")
    ]);
    translateTree(document.body);
    const observer = new MutationObserver(scheduleTranslation);
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["title", "aria-label", "placeholder", "alt"]
    });
    window.tapmapZhCN = {
      version: "1.16.2-zh1",
      dictionarySize: Object.keys(dictionary).length,
      dictionariesLoaded: results.filter(Boolean).length,
      translate: (text) => translateText(text, dictionary),
      refresh: () => translateTree(document.body)
    };
    console.info(`[TapMap 中文] 已加载 ${window.tapmapZhCN.dictionarySize} 条翻译。`);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
