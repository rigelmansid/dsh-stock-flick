    const API = '/plugins/stock-flick';
    const CSS = __CSS__;

    /* ------------------------------------------------------------ 工具 */

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const num = (v) => {
      const n = typeof v === 'number' ? v : parseFloat(v);
      return Number.isFinite(n) ? n : null;
    };
    const finiteVal = (v) => typeof v === 'number' && Number.isFinite(v);

    const fmtPrice = (v) => (v == null ? '—' : Number(v).toFixed(3));
    const fmtPct = (v) => (v == null ? '—' : (v > 0 ? '+' : '') + Number(v).toFixed(2) + '%');
    const fmtMoney = (v) => {
      if (v == null) return '—';
      const a = Math.abs(v);
      if (isEnglish()) {
        if (a >= 1e12) return (v / 1e12).toFixed(2) + 'T';
        if (a >= 1e9) return (v / 1e9).toFixed(2) + 'B';
        if (a >= 1e6) return (v / 1e6).toFixed(1) + 'M';
        if (a >= 1e3) return (v / 1e3).toFixed(1) + 'K';
        return v.toFixed(0);
      }
      if (a >= 1e12) return (v / 1e12).toFixed(2) + '万亿';
      if (a >= 1e8) return (v / 1e8).toFixed(2) + '亿';
      if (a >= 1e4) return (v / 1e4).toFixed(1) + '万';
      return v.toFixed(0);
    };
    const fmtSigned = (v, digits = 2) => (v == null ? '—' : (v > 0 ? '+' : '') + Number(v).toFixed(digits));
    const signCls = (v) => (v > 0.0001 ? 'up' : v < -0.0001 ? 'down' : 'flat');
    const fmtTs = (t) => {
      const d = new Date(t);
      const p = (n) => String(n).padStart(2, '0');
      return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
    };
    const fmtVolHands = (v) => {
      if (v == null) return '—';
      const a = Math.abs(v);
      if (isEnglish()) {
        if (a >= 1e8) return (v / 1e8).toFixed(2) + 'M lots';
        if (a >= 1e4) return (v / 1e4).toFixed(2) + 'K lots';
        return Math.round(v) + ' lots';
      }
      if (a >= 1e8) return (v / 1e8).toFixed(2) + '亿手';
      if (a >= 1e4) return (v / 1e4).toFixed(2) + '万手';
      return Math.round(v) + '手';
    };
    const fmtQuoteTs = (ts) => {
      if (!ts) return '—';
      const s = String(ts);
      if (/^\d{14}$/.test(s)) return `${s.slice(8, 10)}:${s.slice(10, 12)}:${s.slice(12, 14)}`;
      if (/^\d{2}:\d{2}:\d{2}$/.test(s)) return s;
      return s;
    };
    const codeMarket = (stock) => {
      const sym = stock?.symbol || '';
      if (sym.startsWith('sh')) return '沪A';
      if (sym.startsWith('sz')) return '深A';
      if (sym.startsWith('bj')) return '北A';
      return 'A股';
    };

    async function fetchJson(url, opts) {
      const r = await fetch(url, opts);
      const text = await r.text();
      let v = null;
      try { v = JSON.parse(text); } catch { throw new Error(`返回不是 JSON（${r.status}）`); }
      if (v && v.ok === false && v.error) throw new Error(v.error);
      return v;
    }

    function readFileText(file) {
      return new Promise((resolve, reject) => {
        const fr = new FileReader();
        fr.onload = () => resolve(String(fr.result || ''));
        fr.onerror = () => reject(fr.error || new Error('读取失败'));
        fr.readAsText(file, 'utf-8');
      });
    }

    /* Finviz 色阶：0 灰 → ±40% 刻度 → ±80% 刻度 → 满色；A 股红涨绿跌。
       日线用 ±5%，周线 ±10%，月线 ±20%（scale 由调用方按周期传）。 */
    const COLOR_STOPS = [
      [-1, [50, 204, 90]], [-0.8, [50, 204, 90]], [-0.4, [43, 150, 80]],
      [0, [66, 67, 85]], [0.4, [199, 62, 67]], [0.8, [246, 52, 56]], [1, [246, 52, 56]],
    ];
    function colorFor(pct, scale = 5) {
      const p = clamp((pct == null ? 0 : pct) / (scale || 5), -1, 1);
      for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
        const [a, ca] = COLOR_STOPS[i];
        const [b, cb] = COLOR_STOPS[i + 1];
        if (p >= a && p <= b) {
          const t = b === a ? 0 : (p - a) / (b - a);
          return `rgb(${Math.round(ca[0] + (cb[0] - ca[0]) * t)},${Math.round(ca[1] + (cb[1] - ca[1]) * t)},${Math.round(ca[2] + (cb[2] - ca[2]) * t)})`;
        }
      }
      return 'rgb(66,67,85)';
    }

    function metricVal(s, metric) {
      if (!s) return 0;
      return metric === 'mktcap' ? (s.mktcap || 0) : metric === 'amount' ? (s.amount || 0) : (s.nmc || 0);
    }
    const METRIC_LABEL = { nmc: '流通市值', mktcap: '总市值', amount: '成交额' };

    /* 周/月视图：用基准收盘价和当前价算每只股票的区间涨跌，再按流通市值加权重组行业、
       申万一级和涨跌家数。只改 pct 及由它派生的汇总，其余行情字段仍是快照里的最新值。 */
    function buildPeriodView(snap, bases) {
      if (!snap || !bases) return null;
      const r2 = (v) => Math.round(v * 100) / 100;
      const stocks = snap.stocks.map((s) => {
        const base = bases[s.code];
        const pct = Number.isFinite(base) && base > 0 && s.price != null
          ? r2((s.price / base - 1) * 100)
          : null;
        return { ...s, pct };
      });
      const sec = new Map();
      const ind = new Map();
      let sumNmc = 0;
      let weighted = 0;
      let up = 0;
      let down = 0;
      let flat = 0;
      for (const s of stocks) {
        const p = s.pct ?? 0;
        if (p > 0.01) up++; else if (p < -0.01) down++; else flat++;
        if (!s.nmc) continue;
        sumNmc += s.nmc;
        weighted += p * s.nmc;
        let a = sec.get(s.sw1);
        if (!a) { a = { nmc: 0, w: 0 }; sec.set(s.sw1, a); }
        a.nmc += s.nmc; a.w += p * s.nmc;
        let b = ind.get(s.sw2);
        if (!b) { b = { nmc: 0, w: 0 }; ind.set(s.sw2, b); }
        b.nmc += s.nmc; b.w += p * s.nmc;
      }
      const withPct = (x, table) => {
        const a = table.get(x.name);
        return { ...x, pct: a && a.nmc ? r2(a.w / a.nmc) : 0 };
      };
      return {
        ...snap,
        stocks,
        sectors: snap.sectors.map((x) => withPct(x, sec)),
        industries: snap.industries.map((x) => withPct(x, ind)),
        meta: {
          ...snap.meta,
          weightedPct: sumNmc ? r2(weighted / sumNmc) : null,
          sample: { ...snap.meta.sample, up, down, flat },
        },
      };
    }

    /* squarified treemap：输入面积数组与矩形，返回同序矩形 */
    function squarify(values, rect) {
      const total = values.reduce((a, b) => a + (b > 0 ? b : 0), 0);
      const n = values.length;
      if (!n) return [];
      if (!(total > 0) || rect.w <= 0 || rect.h <= 0) {
        return values.map(() => ({ x: rect.x, y: rect.y, w: 0, h: 0 }));
      }
      const scale = (rect.w * rect.h) / total;
      const items = values.map((v, i) => ({ v: Math.max(v, 0) * scale, i }));
      const out = new Array(n);
      let x = rect.x, y = rect.y, w = rect.w, h = rect.h;
      let row = [];

      const worst = (r, side) => {
        const s = r.reduce((a, b) => a + b.v, 0);
        if (!(s > 0)) return Infinity;
        let mx = -Infinity, mn = Infinity;
        for (const it of r) { if (it.v > mx) mx = it.v; if (it.v < mn) mn = it.v; }
        const s2 = s * s, side2 = side * side;
        return Math.max((side2 * mx) / s2, s2 / (side2 * (mn || 1e-9)));
      };
      const layoutRow = (r) => {
        const s = r.reduce((a, b) => a + b.v, 0);
        if (!(s > 0)) return;
        if (w >= h) {
          const rw = s / h;
          let yy = y;
          for (const it of r) {
            const rh = h > 0 ? (it.v / s) * h : 0;
            out[it.i] = { x, y: yy, w: rw, h: rh };
            yy += rh;
          }
          x += rw; w -= rw;
        } else {
          const rh = s / w;
          let xx = x;
          for (const it of r) {
            const rw = w > 0 ? (it.v / s) * w : 0;
            out[it.i] = { x: xx, y, w: rw, h: rh };
            xx += rw;
          }
          y += rh; h -= rh;
        }
      };

      let i = 0;
      while (i < items.length) {
        const it = items[i];
        if (!row.length) { row.push(it); i++; continue; }
        const side = Math.min(w, h);
        if (worst([...row, it], side) <= worst(row, side)) { row.push(it); i++; }
        else { layoutRow(row); row = []; }
      }
      if (row.length) layoutRow(row);
      for (let k = 0; k < n; k++) if (!out[k]) out[k] = { x, y, w: 0, h: 0 };
      return out;
    }

    /* ------------------------------------------------------ 量化研判（dingpan 口径） */

    function roundVal(v, digits) {
      if (!finiteVal(v)) return null;
      const f = 10 ** digits;
      return Math.round(v * f) / f;
    }
    function avgLast(values, n) {
      if (!Array.isArray(values) || values.length < n) return null;
      let sum = 0;
      for (let i = values.length - n; i < values.length; i++) {
        if (!Number.isFinite(values[i])) return null;
        sum += values[i];
      }
      return sum / n;
    }
    function returnOver(closes, price, period) {
      if (closes.length <= period) return null;
      const base = closes[closes.length - 1 - period];
      if (!finiteVal(base) || base === 0 || !finiteVal(price)) return null;
      return (price / base - 1) * 100;
    }
    function rsi14(closes, period = 14) {
      if (closes.length <= period) return null;
      let gains = 0, losses = 0;
      for (let i = 1; i <= period; i++) {
        const ch = closes[i] - closes[i - 1];
        if (ch >= 0) gains += ch; else losses -= ch;
      }
      let avgGain = gains / period;
      let avgLoss = losses / period;
      for (let i = period + 1; i < closes.length; i++) {
        const ch = closes[i] - closes[i - 1];
        avgGain = (avgGain * (period - 1) + (ch > 0 ? ch : 0)) / period;
        avgLoss = (avgLoss * (period - 1) + (ch < 0 ? -ch : 0)) / period;
      }
      if (avgLoss === 0) return 100;
      return 100 - 100 / (1 + avgGain / avgLoss);
    }
    function emaSeries(values, period) {
      if (!Array.isArray(values) || !values.length) return [];
      const k = 2 / (period + 1);
      const out = [values[0]];
      for (let i = 1; i < values.length; i++) out.push(values[i] * k + out[i - 1] * (1 - k));
      return out;
    }
    function macdAt(closes) {
      if (closes.length < 35) return null;
      const e12 = emaSeries(closes, 12);
      const e26 = emaSeries(closes, 26);
      const dif = closes.map((_, i) => e12[i] - e26[i]);
      const dea = emaSeries(dif, 9);
      const last = closes.length - 1;
      return { dif: dif[last], dea: dea[last], hist: (dif[last] - dea[last]) * 2 };
    }
    function atr14(bars, period = 14) {
      if (bars.length <= period) return null;
      let sum = 0, count = 0;
      for (let i = bars.length - period; i < bars.length; i++) {
        const high = bars[i].h, low = bars[i].l, prev = bars[i - 1].c;
        if (!finiteVal(high) || !finiteVal(low) || !finiteVal(prev)) continue;
        sum += Math.max(high - low, Math.abs(high - prev), Math.abs(low - prev));
        count++;
      }
      return count === period ? sum / period : null;
    }
    function annualizedVolatility(closes, period = 20) {
      if (closes.length <= period) return null;
      const rets = [];
      for (let i = closes.length - period; i < closes.length; i++) {
        const prev = closes[i - 1];
        if (!finiteVal(prev) || prev <= 0) return null;
        rets.push(Math.log(closes[i] / prev));
      }
      const mean = rets.reduce((s, v) => s + v, 0) / rets.length;
      const variance = rets.reduce((s, v) => s + (v - mean) ** 2, 0) / rets.length;
      return Math.sqrt(variance) * Math.sqrt(252) * 100;
    }

    const WATCH_TREND_LABEL = { bull: '多头排列', bear: '空头排列', range: '区间震荡', rebound: '反弹修复', pullback: '回调走弱' };
    const WATCH_SUMMARY = {
      bull: '均线呈多头排列，价格运行在中期均线上方，趋势结构偏强。',
      bear: '均线呈空头排列，价格位于中期均线下方，趋势结构偏弱。',
      range: '均线交织，价格缺乏明确方向，短线以区间震荡看待。',
      rebound: '价格回到中期均线上方，但短期均线尚未完全转强，属于反弹修复。',
      pullback: '价格跌破中期均线，短期均线仍偏强，属于上涨后的回调。',
    };
    const WATCH_SIGNAL = {
      ma_bull: ['均线多头', 'up'],
      ma_bear: ['均线空头', 'down'],
      macd_bull: ['MACD 红柱', 'up'],
      macd_bear: ['MACD 绿柱', 'down'],
      rsi_hot: ['RSI 偏热', 'up'],
      rsi_oversold: ['RSI 超卖', 'down'],
      volume_expand: ['放量', 'up'],
      volume_dry: ['缩量', 'down'],
      breakout: ['突破 20 日压力', 'up'],
      breakdown: ['跌破 20 日支撑', 'down'],
      near_resistance: ['逼近压力', 'up'],
      near_support: ['逼近支撑', 'down'],
    };
    function watchTrendTone(trend) {
      if (trend === 'bull' || trend === 'rebound') return 'up';
      if (trend === 'bear' || trend === 'pullback') return 'down';
      return 'flat';
    }
    function watchScoreTone(score) {
      if (!finiteVal(score)) return 'flat';
      if (score >= 60) return 'up';
      if (score <= 40) return 'down';
      return 'flat';
    }
    function watchBiasLabel(bias) {
      if (bias === 'bullish') return '偏多';
      if (bias === 'bearish') return '偏空';
      return '中性';
    }

    function analyzeWatch(stock, bars) {
      if (!Array.isArray(bars) || bars.length < 2) return null;
      const closes = bars.map((b) => b.c);
      const volumes = bars.map((b) => b.v || 0);
      const length = closes.length;
      const last = bars[length - 1];
      const price = finiteVal(stock?.price) ? stock.price : last.c;

      const ma5 = avgLast(closes, 5);
      const ma10 = avgLast(closes, 10);
      const ma20 = avgLast(closes, 20);
      const ma60 = length >= 60 ? avgLast(closes, 60) : null;
      const rsi = rsi14(closes);
      const macd = macdAt(closes);
      const atr = atr14(bars);
      const volatility20 = annualizedVolatility(closes, 20);
      const return5 = returnOver(closes, price, 5);
      const return20 = returnOver(closes, price, 20);
      const return60 = returnOver(closes, price, 60);
      const avgVolume20 = avgLast(volumes, 20);
      const volumeRatio = finiteVal(stock?.ratio)
        ? stock.ratio
        : (avgVolume20 && avgVolume20 > 0 ? (volumes[length - 1] || 0) / avgVolume20 : null);

      const prior20 = bars.slice(0, -1).slice(-20);
      const prior60 = bars.slice(0, -1).slice(-60);
      const support1 = prior20.length >= 5 ? Math.min(...prior20.map((b) => b.l)) : null;
      const resistance1 = prior20.length >= 5 ? Math.max(...prior20.map((b) => b.h)) : null;
      const support2Raw = prior60.length >= 10 ? Math.min(...prior60.map((b) => b.l)) : null;
      const resistance2Raw = prior60.length >= 10 ? Math.max(...prior60.map((b) => b.h)) : null;
      const support2 = support2Raw != null && support2Raw < price ? support2Raw : null;
      const resistance2 = resistance2Raw != null && resistance2Raw > price ? resistance2Raw : null;

      const breakout20 = support1 != null && resistance1 != null && price > resistance1;
      const breakdown20 = support1 != null && resistance1 != null && price < support1;
      const nearResistance = resistance1 != null && !breakout20 && price >= resistance1 * 0.985;
      const nearSupport = support1 != null && !breakdown20 && price <= support1 * 1.015;

      let trend = 'range';
      if (ma5 != null && ma10 != null && ma20 != null) {
        if (ma5 > ma10 && ma10 > ma20 && price > ma20) trend = 'bull';
        else if (ma5 < ma10 && ma10 < ma20 && price < ma20) trend = 'bear';
        else if (price > ma20 && ma5 < ma10) trend = 'rebound';
        else if (price < ma20 && ma5 > ma10) trend = 'pullback';
      }

      const signals = [];
      if (ma5 != null && ma10 != null && ma20 != null) {
        if (ma5 > ma10 && ma10 > ma20) signals.push('ma_bull');
        else if (ma5 < ma10 && ma10 < ma20) signals.push('ma_bear');
      }
      if (macd) signals.push(macd.hist >= 0 ? 'macd_bull' : 'macd_bear');
      if (rsi != null) {
        if (rsi >= 70) signals.push('rsi_hot');
        else if (rsi <= 30) signals.push('rsi_oversold');
      }
      if (volumeRatio != null) {
        if (volumeRatio >= 1.4) signals.push('volume_expand');
        else if (volumeRatio <= 0.7) signals.push('volume_dry');
      }
      if (breakout20) signals.push('breakout');
      else if (breakdown20) signals.push('breakdown');
      else if (nearResistance) signals.push('near_resistance');
      else if (nearSupport) signals.push('near_support');

      let score = 50;
      if (ma5 != null) score += price > ma5 ? 4 : -4;
      if (ma5 != null && ma10 != null) score += ma5 > ma10 ? 5 : -5;
      if (ma10 != null && ma20 != null) score += ma10 > ma20 ? 6 : -6;
      if (ma20 != null && ma60 != null) score += ma20 > ma60 ? 6 : -6;
      if (macd) score += macd.hist >= 0 ? 8 : -8;
      if (rsi != null) {
        if (rsi >= 45 && rsi <= 65) score += 4;
        else if (rsi > 75) score -= 8;
        else if (rsi < 25) score += 3;
        else if (rsi < 40) score -= 3;
      }
      if (return20 != null) score += return20 > 0 ? 5 : -5;
      if (volumeRatio != null && return5 != null) {
        if (volumeRatio > 1.25 && return5 > 0) score += 4;
        else if (volumeRatio > 1.25 && return5 < 0) score -= 4;
      }
      if (breakout20) score += 5;
      else if (breakdown20) score -= 6;
      score = Math.max(0, Math.min(100, Math.round(score)));
      const bias = score >= 60 ? 'bullish' : score <= 40 ? 'bearish' : 'neutral';

      return {
        price: roundVal(price, 3),
        lastDate: last.d,
        bars: length,
        ma5: roundVal(ma5, 3),
        ma10: roundVal(ma10, 3),
        ma20: roundVal(ma20, 3),
        ma60: roundVal(ma60, 3),
        rsi14: roundVal(rsi, 2),
        macd: macd ? { dif: roundVal(macd.dif, 4), dea: roundVal(macd.dea, 4), hist: roundVal(macd.hist, 4) } : null,
        atr14: roundVal(atr, 3),
        volatility20: roundVal(volatility20, 2),
        return5: roundVal(return5, 2),
        return20: roundVal(return20, 2),
        return60: roundVal(return60, 2),
        volumeRatio: roundVal(volumeRatio, 2),
        trend,
        score,
        bias,
        signals,
        levels: {
          support1: roundVal(support1, 2),
          support2: roundVal(support2, 2),
          resistance1: roundVal(resistance1, 2),
          resistance2: roundVal(resistance2, 2),
        },
        flags: { breakout20, breakdown20, nearResistance, nearSupport },
      };
    }

    function fmtLevel(v) { return v == null ? '—' : Number(v).toFixed(3); }
    function watchScenario(a) {
      if (!a) return '';
      const r = a.levels.resistance1;
      const s = a.levels.support1;
      if (a.flags.breakout20) return `已突破 20 日压力 ${fmtLevel(r)}，若回踩不破可视为强势延续；跌回 ${fmtLevel(r)} 下方则警惕假突破。`;
      if (a.flags.breakdown20) return `已跌破 20 日支撑 ${fmtLevel(s)}，反抽 ${fmtLevel(s)} 不过则弱势延续；站回上方才算修复。`;
      if (a.trend === 'bull') return `中期结构偏多，上方压力 ${fmtLevel(r)}，下方支撑 ${fmtLevel(s)}；放量站上压力打开空间。`;
      if (a.trend === 'bear') return `中期结构偏弱，下方支撑 ${fmtLevel(s)}，上方压力 ${fmtLevel(r)}；缩量止跌才谈反弹。`;
      return `区间参考：支撑 ${fmtLevel(s)}，压力 ${fmtLevel(r)}；突破哪边往哪边走，未突破前按震荡处理。`;
    }

    /* --------------------------------------------------------- 状态模型 */

    const MAX_WATCH = 20;
    function defaultDb() {
      return {
        watch: [], holdings: [], trades: [], alerts: [], alertLog: [], equity: [],
        settings: { metric: 'nmc', period: 'day', theme: 'system', lang: 'zh-Hans' },
      };
    }

    function normalizeDb(raw) {
      const s = defaultDb();
      if (!raw || typeof raw !== 'object') return s;
      if (Array.isArray(raw.watch)) {
        const seen = new Set();
        for (const v of raw.watch) {
          const c = String(v || '');
          if (!/^\d{6}$/.test(c) || seen.has(c)) continue;
          seen.add(c);
          s.watch.push(c);
          if (s.watch.length >= MAX_WATCH) break;
        }
      }
      if (Array.isArray(raw.holdings)) {
        for (const x of raw.holdings) {
          const c = String(x?.code || '');
          if (!/^\d{6}$/.test(c)) continue;
          s.holdings.push({
            code: c,
            name: String(x.name || ''),
            shares: Math.max(0, Math.round(Number(x.shares) || 0)),
            cost: Math.max(0, Number(x.cost) || 0),
          });
        }
      }
      if (Array.isArray(raw.trades)) {
        for (const x of raw.trades) {
          const c = String(x?.code || '');
          if (!/^\d{6}$/.test(c)) continue;
          s.trades.push({
            id: String(x.id || `${Date.now()}-${s.trades.length}`),
            t: Number(x.t ?? x.ts) || Date.now(),
            code: c,
            name: String(x.name || ''),
            side: x.side === 'sell' ? 'sell' : 'buy',
            price: Math.max(0, Number(x.price) || 0),
            shares: Math.max(0, Math.round(Number(x.shares) || 0)),
            realized: Number(x.realized) || 0,
          });
        }
        s.trades.sort((a, b) => a.t - b.t);
      }
      if (Array.isArray(raw.alerts)) {
        for (const x of raw.alerts) {
          const c = String(x?.code || '');
          if (!/^\d{6}$/.test(c)) continue;
          const k = x.kind === 'pct' ? 'pct' : 'price';
          const v = Number(x.value);
          if (!Number.isFinite(v)) continue;
          if (k === 'price' && v <= 0) continue;
          if (k === 'pct' && v === 0) continue;
          s.alerts.push({
            id: String(x.id || `${Date.now()}-${s.alerts.length}`),
            code: c,
            name: String(x.name || ''),
            kind: k,
            op: x.op === '<=' ? '<=' : '>=',
            value: v,
            on: x.on !== false,
            last: Number(x.last) || 0,
          });
        }
      }
      if (Array.isArray(raw.alertLog)) {
        for (const x of raw.alertLog.slice(-100)) {
          const c = String(x?.code || '');
          if (!/^\d{6}$/.test(c)) continue;
          s.alertLog.push({
            id: String(x.id || `${Date.now()}-${s.alertLog.length}`),
            t: Number(x.t ?? x.ts) || Date.now(),
            code: c,
            name: String(x.name || ''),
            cond: String(x.cond || ''),
            price: Number(x.price) || null,
            pct: Number(x.pct) || null,
          });
        }
      }
      if (Array.isArray(raw.equity)) {
        for (const x of raw.equity.slice(-180)) {
          const d = String(x?.d || x?.date || '');
          if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) continue;
          const pct = Number(x.plPct ?? x.pct);
          s.equity.push({ d, mv: Number(x.mv) || 0, pl: Number(x.pl) || 0, plPct: Number.isFinite(pct) ? pct : 0 });
        }
        s.equity.sort((a, b) => a.d.localeCompare(b.d));
      }
      const metric = raw.settings?.metric;
      if (metric === 'nmc' || metric === 'mktcap' || metric === 'amount') s.settings.metric = metric;
      const period = raw.settings?.period;
      if (period === 'day' || period === 'week' || period === 'month') s.settings.period = period;
      const theme = raw.settings?.theme;
      if (theme === 'system' || theme === 'light' || theme === 'dark') s.settings.theme = theme;
      const lang = raw.settings?.lang;
      if (lang === 'zh-Hans' || lang === 'zh-Hant' || lang === 'en') s.settings.lang = lang;
      return s;
    }

    const condText = (a) =>
      `${a.kind === 'pct' ? '涨跌幅' : '价格'} ${a.op === '>=' ? '≥' : '≤'} ${a.kind === 'pct' ? Number(a.value).toFixed(2) + '%' : Number(a.value).toFixed(3)}`;
