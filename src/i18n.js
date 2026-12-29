    /* --------------------------------------------------------- 界面语言 */

    let LANG = 'zh-Hans';
    const LANGS = ['zh-Hans', 'zh-Hant', 'en'];

    function normalizeLang(v) {
      return LANGS.includes(v) ? v : 'zh-Hans';
    }

    function setLang(v) {
      LANG = normalizeLang(v);
    }

    function isEnglish() {
      return LANG === 'en';
    }

    function toTraditional(text) {
      if (Object.prototype.hasOwnProperty.call(HANT_PHRASES, text)) return HANT_PHRASES[text];
      let out = '';
      for (const ch of text) out += HANT_CHARS[ch] || ch;
      return out;
    }

    function enValue(v) {
      return Object.prototype.hasOwnProperty.call(EN, v) ? EN[v] : v;
    }

    const EN_PATTERNS = [
      [/^(价格|涨跌幅) (≥|≤) (.+?)，现价 (.+?)（(.+?)）$/, (m, k, op, threshold, price, pct) => `${enValue(k)} ${op} ${threshold}, price ${price} (${pct})`],
      [/^(价格|涨跌幅) (≥|≤) (.+)$/, (m, k, op, threshold) => `${enValue(k)} ${op} ${threshold}`],
      [/^(.+?) (价格|涨跌幅) (≥|≤) (.+)$/, (m, name, k, op, threshold) => `${name} ${enValue(k)} ${op} ${threshold}`],
      [/^自选 (\d+) · 持仓 (\d+) · 流水 (\d+)$/, (m, w, h, t) => `Watchlist ${w} · Holdings ${h} · Trades ${t}`],
      [/^返回不是 JSON（(\d+)）$/, (m, code) => `Response is not JSON (${code})`],
      [/^已突破 20 日压力 (.+?)，若回踩不破可视为强势延续；跌回 (.+?) 下方则警惕假突破。$/, (m, a, b) => `Broke 20D resistance at ${a}; a successful retest would signal continued strength, while a fall back below ${b} would warn of a false breakout.`],
      [/^已跌破 20 日支撑 (.+?)，反抽 (.+?) 不过则弱势延续；站回上方才算修复。$/, (m, a, b) => `Fell below 20D support at ${a}; continued weakness is likely unless a rebound reclaims ${b}.`],
      [/^中期结构偏多，上方压力 (.+?)，下方支撑 (.+?)；放量站上压力打开空间。$/, (m, a, b) => `Medium-term structure is bullish. Resistance at ${a}, support at ${b}; a high-volume break above resistance opens more upside.`],
      [/^中期结构偏弱，下方支撑 (.+?)，上方压力 (.+?)；缩量止跌才谈反弹。$/, (m, a, b) => `Medium-term structure is bearish. Support at ${a}, resistance at ${b}; a rebound needs low-volume stabilization first.`],
      [/^区间参考：支撑 (.+?)，压力 (.+?)；突破哪边往哪边走，未突破前按震荡处理。$/, (m, a, b) => `Range reference: support ${a}, resistance ${b}. Follow the breakout direction; otherwise treat it as range-bound.`],
      [/^共 (\d+) 只匹配，只显示前 (\d+) 只，再多输入几个字可缩小范围$/, (m, a, b) => `${a} matches; showing the first ${b}. Type more characters to narrow the list.`],
      [/^(.+?) · 现价 (.+?)（(.+?)）( · 当前持仓 (\d+) 股，成本 (.+))?$/, (m, name, price, pct, _hold, shares, cost) => `${name} · Price ${price} (${pct})${_hold ? ` · Holding ${shares} shares, cost ${cost}` : ''}`],
      [/^(.+?) (买入|卖出) (\d+) 股 @ ([\d.]+)$/, (m, name, side, shares, price) => `${name} ${enValue(side)} ${shares} shares @ ${price}`],
      [/^(.+?) (\d+) 股 @ ([\d.]+)(?:，已实现 (.+))?$/, (m, name, shares, price, realized) => `${name} ${shares} shares @ ${price}${realized ? ` · Realized ${realized}` : ''}`],
      [/^(.+?) 当前持仓为 0$/, (m, name) => `${name} has no current holding`],
      [/^按 (\d+) 股结算$/, (m, n) => `Settled for ${n} shares`],
      [/^最多 (\d+) 只$/, (m, n) => `Up to ${n} stocks`],
      [/^(.+?) 详情$/, (m, name) => `${name} details`],
      [/^行业内流通市值第 (\d+) \/ (\d+)$/, (m, rank, total) => `Rank ${rank} of ${total} by float cap in the industry`],
      [/^分时 · 昨收 (.+?) · (\d+) 点$/, (m, close, n) => `Intraday · Prev close ${close} · ${n} points`],
      [/^（(.+?) 收盘起）$/, (m, d) => `(since ${d} close)`],
      [/^(.+?)涨跌幅加载失败$/, (m, period) => `${enValue(period)} change failed to load`],
      [/^正在加载(.+?)涨跌幅…$/, (m, period) => `Loading ${enValue(period)} change…`],
      [/^(\d+) \/ (\d+) 只$/, (m, a, b) => `${a} / ${b} stocks`],
      [/^(.+?) · (\d+) 根 · (.+?) 起$/, (m, a, n, b) => `${a} · ${n} bars · from ${b}`],
      [/^(.+?) · 按住拖动排序$/, (m, name) => `${name} · Hold and drag to reorder`],
      [/^成交量 (.+?) · 市盈率 (.+)$/, (m, vol, pe) => `Volume ${vol} · P/E ${pe}`],
      [/^移除 (.+)$/, (m, name) => `Remove ${name}`],
      [/^(\d+) 根$/, (m, n) => `${n} bars`],
      [/^(.+?) ~ (.+?) · (\d+) 根$/, (m, a, b, n) => `${a} ~ ${b} · ${n} bars`],
      [/^最新交易日 (.+?) · 行情时间 (.+)$/, (m, d, t) => `Last trading day ${d} · Quote time ${t}`],
      [/^(\d+)日$/, (m, n) => `${n}D`],
      [/^分时（(\d+)日）$/, (m, n) => `Intraday (${n}D)`],
      [/^最多 (\d+) 只，当前 (\d+) 只$/, (m, a, b) => `Up to ${a} stocks; currently ${b}`],
      [/^未识别：(.+)$/, (m, v) => `Unrecognized: ${v}`],
      [/^已在自选：(.+)$/, (m, v) => `Already in watchlist: ${v}`],
      [/^(.+?) · 行情 (.+)$/, (m, name, meta) => `${enValue(name)} · Quotes ${meta}`],
      [/^共 (\d+) 只$/, (m, n) => `${n} stocks`],
      [/^输入股票名称或 6 位代码，在下拉里选一只；也可直接粘贴多个 6 位代码（逗号或空格分隔），最多 (\d+) 只。自选保存在 Host，换窗口也一致。按住卡片上下拖动可调整顺序，拖动时的蓝色插入线就是落点。$/, (m, n) => `Enter a stock name or 6-digit code and pick from the dropdown; you can also paste multiple 6-digit codes separated by commas or spaces (up to ${n}). The watchlist is stored on the Host and shared across windows. Hold and drag cards to reorder; the blue insertion line shows where they will land.`],
    ];

    const EN_PREFIXES = [
      ['预警触发 · ', 'Alert triggered · '],
      ['快照刷新失败：', 'Snapshot refresh failed: '],
      ['快照请求失败：', 'Snapshot request failed: '],
      ['状态保存失败：', 'State save failed: '],
      ['读取文件失败：', 'Failed to read file: '],
    ];

    function translateEn(text) {
      if (Object.prototype.hasOwnProperty.call(EN, text)) return EN[text];
      for (const [re, repl] of EN_PATTERNS) {
        if (re.test(text)) return text.replace(re, repl);
      }
      for (const [prefix, repl] of EN_PREFIXES) {
        if (text.startsWith(prefix)) return repl + translateEn(text.slice(prefix.length));
      }
      return text;
    }

    function T(text) {
      if (typeof text !== 'string') return text;
      if (LANG === 'en') return translateEn(text);
      if (LANG === 'zh-Hant') return toTraditional(text);
      return text;
    }

    /* 所有界面元素都通过 h() 创建：在这里自动翻译字符串子节点和原生提示属性，
       这样新增文案只需要补翻译表，不必在每个组件里重复调用 T()。 */
    function createTranslatingH(React) {
      const propsToTranslate = ['title', 'placeholder', 'aria-label', 'alt'];
      const tr = (value) => {
        if (typeof value === 'string') return T(value);
        if (Array.isArray(value)) return value.map(tr);
        return value;
      };
      return function h(type, props, ...children) {
        let nextProps = props;
        if (props) {
          let changed = false;
          const copy = { ...props };
          for (const key of propsToTranslate) {
            if (typeof copy[key] === 'string') {
              copy[key] = T(copy[key]);
              changed = true;
            }
          }
          if (changed) nextProps = copy;
        }
        return React.createElement(type, nextProps, ...children.map(tr));
      };
    }
