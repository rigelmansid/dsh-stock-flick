/**
 * dsh-stock-flick · Host data layer
 *
 * Ports the P1 fetch script (stock-map/scripts/fetch-snapshot.mjs) into the
 * plugin Host: same Sina SW1/SW2 industry tree, same Tencent batch quotes,
 * plus minute/K-line proxies used by the client.
 *
 * Everything is request-driven: no background timers, so disposing the plugin
 * leaves nothing running.
 */
import fsp from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { setTimeout as sleep } from 'node:timers/promises';

const PKG_ROOT = path.resolve(import.meta.dirname, '..');
const SEED_SNAPSHOT = path.join(PKG_ROOT, 'seed', 'snapshot.json');
const SEED_MAP = path.join(PKG_ROOT, 'seed', 'industry-map.json');

const SINA_NODES =
  'https://vip.stock.finance.sina.com.cn/quotes_service/api/json_v2.php/Market_Center.getHQNodes';
const sinaListUrl = (node, page) =>
  'https://vip.stock.finance.sina.com.cn/quotes_service/api/json_v2.php/Market_Center.getHQNodeData' +
  `?page=${page}&num=100&sort=mktcap&asc=0&node=${node}&symbol=&_s_r_a=page`;
const SINA_MINUTE =
  'https://quotes.sina.cn/cn/api/json_v2.php/CN_MarketDataService.getKLineData' +
  '?symbol=%SYMBOL%&scale=1&ma=no&datalen=1200';
const TX_KLINE = 'https://web.ifzq.gtimg.cn/appstock/app/fqkline/get';
const TX_NEW_KLINE = 'https://web.ifzq.gtimg.cn/appstock/app/newfqkline/get';

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

const SINA_GAP = 1050;
const TX_GAP = 300;
const TX_BATCH = 600;
const CACHE_HOURS = 20;
const SNAPSHOT_TTL = 15_000;
const MINUTE_TTL = 60_000;
const KLINE_TTL = 60_000;
const PERIOD_BARS = 45;
const PERIOD_WORKERS = 10;
const TOP = 0; // 0 = full market

const num = (v) => {
  const n = typeof v === 'number' ? v : parseFloat(v);
  return Number.isFinite(n) ? n : null;
};
const r0 = (v) => (num(v) == null ? null : Math.round(v));
const r2 = (v) => (num(v) == null ? null : Math.round(v * 100) / 100);
const r3 = (v) => (num(v) == null ? null : Math.round(v * 1000) / 1000);

async function httpText(url, { gbk = false, retries = 2, timeout = 20000 } = {}) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), timeout);
    try {
      const res = await fetch(url, {
        signal: ac.signal,
        headers: {
          'User-Agent': UA,
          Accept: '*/*',
          Referer: 'https://finance.sina.com.cn/',
          'Accept-Language': 'zh-CN,zh;q=0.9',
        },
      });
      if (!res.ok) throw new Error(`http ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      return gbk ? new TextDecoder('gbk').decode(buf) : buf.toString('utf8');
    } catch (e) {
      lastErr = e;
      if (attempt < retries) await sleep(600 * (attempt + 1));
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastErr;
}

function shDate(d = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(d);
  const g = (t) => parts.find((p) => p.type === t).value;
  return `${g('year')}-${g('month')}-${g('day')}`;
}

function shNow() {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }).format(new Date()).replace(' ', 'T') + '+08:00';
}

function sessionOf(d = new Date()) {
  const p = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(d);
  const [h, m] = p.split(':').map(Number);
  const t = h * 60 + m;
  const wd = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Shanghai', weekday: 'short' }).format(d);
  if (wd === 'Sat' || wd === 'Sun') return '休市';
  if (t >= 555 && t < 570) return '集合竞价';
  if (t >= 570 && t < 690) return '盘中';
  if (t >= 690 && t < 780) return '午间休市';
  if (t >= 780 && t < 900) return '盘中';
  if (t >= 900) return '已收盘';
  return '未开盘';
}

/* 只按日期算（UTC），避开本机时区对「周一」「月初」判断的影响 */
function dateMs(key) {
  const [y, m, d] = String(key).split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}
function dateKey(ms) {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}
function weekStartOf(key) {
  const ms = dateMs(key);
  const dow = new Date(ms).getUTCDay(); // 0=周日 … 6=周六
  return dateKey(ms - ((dow + 6) % 7) * 86400000);
}

const fmtTick = (ts) =>
  ts && ts.length >= 14
    ? `${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)} ${ts.slice(8, 10)}:${ts.slice(10, 12)}:${ts.slice(12, 14)}`
    : null;

/* --------------------------------------------------------------- 新浪节点 */

async function fetchNodes() {
  const tree = JSON.parse(await httpText(SINA_NODES));
  const groups = {};
  const walk = (n) => {
    if (!Array.isArray(n)) return;
    if (n.length >= 4 && typeof n[0] === 'string' && typeof n[3] === 'string' && Array.isArray(n[1])) {
      groups[n[3]] = n[1];
    }
    for (const child of n) walk(child);
  };
  walk(tree);
  const pick = (kind) => {
    const arr = groups[kind];
    if (!arr) throw new Error(`节点树缺少 ${kind}`);
    return arr
      .map((x) => ({ name: String(x[0]).trim(), code: String(x[2]) }))
      .filter((x) => x.code.startsWith('sw'));
  };
  const sw1 = pick('sw1_hy');
  const sw2 = pick('sw2_hy');
  if (sw1.length < 25 || sw2.length < 100) throw new Error(`节点数量异常：sw1=${sw1.length} sw2=${sw2.length}`);
  return { sw1, sw2 };
}

async function fetchNodeStocks(node) {
  const rows = [];
  for (let page = 1; page <= 30; page++) {
    let arr = [];
    try {
      arr = JSON.parse(await httpText(sinaListUrl(node, page)));
    } catch {
      arr = [];
    }
    if (!Array.isArray(arr) || arr.length === 0) break;
    rows.push(...arr);
    if (arr.length < 100) break;
    await sleep(SINA_GAP);
  }
  return rows;
}

function rowToStock(row, sw1, sw2) {
  const code = String(row.code || '').padStart(6, '0');
  if (!/^\d{6}$/.test(code)) return null;
  const nmcWan = num(row.nmc);
  if (nmcWan == null || nmcWan <= 0) return null;
  const symbol =
    row.symbol ||
    ((code.startsWith('6') ? 'sh' : code.startsWith('4') || code.startsWith('8') || code.startsWith('9') ? 'bj' : 'sz') + code);
  return {
    code,
    symbol,
    name: String(row.name || '').trim(),
    sw1: sw1 || '',
    sw2: sw2 || '',
    nmc: nmcWan * 1e4,
    mktcap: (num(row.mktcap) ?? nmcWan) * 1e4,
    price: num(row.trade),
    pct: num(row.changepercent),
    amount: num(row.amount),
    turnover: num(row.turnoverratio),
    ratio: null,
    ts: row.ticktime || null,
  };
}

/* ----------------------------------------------------------------- 映射 */

function isNewCache(c) {
  return (
    c &&
    Array.isArray(c.sectors) &&
    Array.isArray(c.industries) &&
    c.industries.length > 50 &&
    Object.values(c.stocks || {}).some((s) => s.sw2)
  );
}

function isOldCache(c) {
  return (
    c &&
    Array.isArray(c.industries) &&
    Object.values(c.stocks || {}).length > 3000 &&
    Object.values(c.stocks || {}).some((s) => s.sw1) &&
    !Object.values(c.stocks || {}).some((s) => s.sw2)
  );
}

function sectorsFromOld(cache) {
  const list = Array.isArray(cache.industries) ? cache.industries : [];
  if (list.length && list[0]?.code?.startsWith('sw1_')) return list.map((x) => ({ code: x.code, name: x.name }));
  const names = [...new Set(Object.values(cache.stocks).map((s) => s.sw1).filter(Boolean))];
  return names.map((n) => ({ code: '', name: n }));
}

async function buildSw1(nodes, log) {
  log('重建申万一级映射…');
  const stocks = {};
  const sectors = [];
  let total = 0;
  for (let i = 0; i < nodes.length; i++) {
    const nd = nodes[i];
    const rows = await fetchNodeStocks(nd.code);
    sectors.push({ code: nd.code, name: nd.name });
    let count = 0;
    for (const row of rows) {
      const s = rowToStock(row, nd.name, '');
      if (!s) continue;
      stocks[s.code] = s;
      count++;
      total++;
    }
    log(`  一级 ${String(i + 1).padStart(2)}/${nodes.length} ${nd.name} ${count} 只（累计 ${total}）`);
    await sleep(SINA_GAP);
  }
  if (Object.keys(stocks).length < 3000) throw new Error(`一级成分异常：${Object.keys(stocks).length}`);
  return { sectors, stocks };
}

async function buildSw2(nodes, sectors, seedStocks, log) {
  log(`重建申万二级映射（${nodes.length} 个节点）…`);
  const sw1Of = new Map();
  for (const s of Object.values(seedStocks)) if (s.sw1) sw1Of.set(s.code, s.sw1);

  const industries = [];
  const sw2Of = new Map();
  const extraRows = new Map();
  const sw2Parent = new Map();
  let dupes = 0;

  for (let i = 0; i < nodes.length; i++) {
    const nd = nodes[i];
    let rows = [];
    try {
      rows = await fetchNodeStocks(nd.code);
    } catch (e) {
      log(`  ! ${nd.name} 抓取失败：${e.message}`);
    }
    const codes = new Set();
    for (const row of rows) {
      const code = String(row.code || '').padStart(6, '0');
      if (!/^\d{6}$/.test(code)) continue;
      codes.add(code);
      if (!seedStocks[code]) extraRows.set(code, row);
    }

    const counts = new Map();
    for (const code of codes) {
      const sw1 = sw1Of.get(code);
      if (sw1) counts.set(sw1, (counts.get(sw1) || 0) + 1);
    }
    let parent = '';
    let best = 0;
    for (const [name, n] of counts) if (n > best) { best = n; parent = name; }
    sw2Parent.set(nd.name, parent);
    industries.push({ code: nd.code, name: nd.name, sw1: parent });
    for (const code of codes) {
      if (sw2Of.has(code) && sw2Of.get(code) !== nd.name) dupes++;
      else sw2Of.set(code, nd.name);
    }
    await sleep(SINA_GAP);
  }

  const stocks = { ...seedStocks };
  let added = 0;
  for (const [code, sw2] of sw2Of) {
    const sw1 = sw2Parent.get(sw2) || '';
    if (stocks[code]) {
      stocks[code].sw2 = sw2;
      if (!stocks[code].sw1) stocks[code].sw1 = sw1;
    } else {
      const row = extraRows.get(code);
      if (!row) continue;
      const s = rowToStock(row, sw1, sw2);
      if (!s) continue;
      stocks[code] = s;
      added++;
    }
  }

  const orphans = Object.values(stocks).filter((s) => !s.sw2);
  if (orphans.length) {
    const bySw1 = new Map();
    for (const s of orphans) {
      const key = s.sw1 || '未分类';
      let arr = bySw1.get(key);
      if (!arr) { arr = []; bySw1.set(key, arr); }
      arr.push(s);
    }
    for (const [sw1, arr] of bySw1) {
      const name = sw1 + '·其他';
      const code = 'misc_' + (sectors.find((x) => x.name === sw1)?.code || sw1);
      industries.push({ code, name, sw1, synthetic: true });
      for (const s of arr) s.sw2 = name;
    }
    log(`  未分类 ${orphans.length} 只，已按一级补「其他」子块`);
  }

  industries.sort((a, b) => a.sw1.localeCompare(b.sw1, 'zh') || a.name.localeCompare(b.name, 'zh'));
  log(`二级映射完成：${industries.length} 个块，补充 ${added} 只新股票，重复归属 ${dupes} 次`);
  return { industries, stocks };
}

async function buildCache(mapFile, log) {
  const nodes = await fetchNodes();
  const built = await buildSw1(nodes.sw1, log);
  const sw2 = await buildSw2(nodes.sw2, built.sectors, built.stocks, log);
  const list = Object.values(sw2.stocks);
  const totalNmc = list.reduce((sum, s) => sum + (s.nmc || 0), 0);
  const totalCap = list.reduce((sum, s) => sum + (s.mktcap || 0), 0);
  const cache = {
    updatedAt: shNow(),
    tradeDate: shDate(),
    source: 'sina sw1+sw2',
    sectors: built.sectors,
    industries: sw2.industries,
    stocks: sw2.stocks,
    total: list.length,
    totalNmc,
    totalCap,
  };
  await fsp.mkdir(path.dirname(mapFile), { recursive: true });
  const tmp = mapFile + '.tmp';
  await fsp.writeFile(tmp, JSON.stringify(cache));
  await fsp.rename(tmp, mapFile);
  log(`映射已缓存（${Object.keys(cache.stocks).length} 只 / ${cache.industries.length} 个二级）`);
  return cache;
}

/* ----------------------------------------------------------------- 报价 */

function parseTencent(text) {
  const out = new Map();
  for (const line of text.split('\n')) {
    const m = line.match(/^v_([a-z]{2}\d{6})="(.*)";?\s*$/);
    if (!m) continue;
    const p = m[2].split('~');
    if (p.length < 50 || !p[3]) continue;
    const price = num(p[3]);
    if (price == null || price <= 0) continue;
    out.set(m[1], {
      price,
      prevClose: num(p[4]),
      open: num(p[5]),
      high: num(p[33]),
      low: num(p[34]),
      pct: num(p[32]),
      volume: num(p[36]),
      amount: num(p[37]) == null ? null : num(p[37]) * 1e4,
      turnover: num(p[38]),
      pe: num(p[39]),
      nmc: num(p[44]) == null ? null : num(p[44]) * 1e8,
      mktcap: num(p[45]) == null ? null : num(p[45]) * 1e8,
      pb: num(p[46]),
      ratio: num(p[49]),
      ts: p[30] || null,
    });
  }
  return out;
}

async function fetchQuotes(symbols) {
  const quotes = new Map();
  let failed = 0;
  const batches = [];
  for (let i = 0; i < symbols.length; i += TX_BATCH) batches.push(symbols.slice(i, i + TX_BATCH));
  for (let i = 0; i < batches.length; i++) {
    try {
      const txt = await httpText('https://qt.gtimg.cn/q=' + batches[i].join(','), { gbk: true, retries: 1 });
      for (const [k, v] of parseTencent(txt)) quotes.set(k, v);
    } catch {
      failed++;
    }
    if (i < batches.length - 1) await sleep(TX_GAP);
  }
  return { quotes, failed, batches: batches.length };
}

/* ----------------------------------------------------------------- 快照 */

function composeSnapshot(cache) {
  return (async () => {
    const list = Object.values(cache.stocks).filter((s) => (s.nmc || 0) > 0);
    list.sort((a, b) => (b.nmc || 0) - (a.nmc || 0));
    const picked = TOP > 0 ? list.slice(0, TOP) : list;
    const tracked = picked;
    const symbols = tracked.map((s) => s.symbol || 'sh' + s.code);
    const { quotes, failed, batches } = await fetchQuotes(symbols);
    const live = quotes.size > tracked.length * 0.8;

    const stocks = [];
    let sumNmc = 0, sumCap = 0, sumAmount = 0, weighted = 0, up = 0, down = 0, flat = 0, tickTime = null;

    for (const base of tracked) {
      const q = quotes.get(base.symbol) || {};
      const price = q.price ?? base.price;
      const prevClose = q.prevClose ?? (price != null && base.pct != null ? price / (1 + base.pct / 100) : null);
      const pct = q.price != null && q.prevClose ? +(((q.price / q.prevClose) - 1) * 100).toFixed(2) : base.pct;
      const nmc = q.nmc ?? base.nmc;
      const mktcap = q.mktcap ?? base.mktcap;
      const amount = q.amount ?? base.amount;
      // 科创板（688/689）成交量接口返回“股”，其余返回“手”
      const rawVolume = q.volume ?? null;
      const shareUnit = /^(688|689)/.test(base.code);
      const volumeHands = rawVolume == null ? null : (shareUnit ? Math.round(rawVolume / 100) : rawVolume);

      const s = {
        code: base.code,
        symbol: base.symbol,
        name: base.name,
        sw1: base.sw1 || '',
        sw2: base.sw2 || '',
        price: r3(price),
        prevClose: r3(prevClose),
        pct: r2(pct),
        open: r3(q.open ?? null),
        high: r3(q.high ?? null),
        low: r3(q.low ?? null),
        amount: r0(amount),
        turnover: r2(q.turnover ?? base.turnover),
        ratio: r2(q.ratio ?? base.ratio),
        volume: r0(volumeHands),
        pe: r2(q.pe ?? null),
        pb: r2(q.pb ?? null),
        nmc: r0(nmc),
        mktcap: r0(mktcap),
        ts: q.ts || base.ts || null,
      };
      if (s.ts && (!tickTime || s.ts > tickTime)) tickTime = s.ts;
      stocks.push(s);
      if (s.nmc) { sumNmc += s.nmc; weighted += (s.pct ?? 0) * s.nmc; }
      if (s.mktcap) sumCap += s.mktcap;
      if (s.amount) sumAmount += s.amount;
      const p = s.pct ?? 0;
      if (p > 0.01) up++; else if (p < -0.01) down++; else flat++;
    }

    const sectorMap = new Map();
    for (const sec of cache.sectors) {
      sectorMap.set(sec.name, { name: sec.name, code: sec.code, nmc: 0, mktcap: 0, amount: 0, weighted: 0, count: 0, allCount: 0 });
    }
    const indMap = new Map();
    for (const ind of cache.industries) {
      indMap.set(ind.name, {
        name: ind.name, code: ind.code, sw1: ind.sw1, nmc: 0, mktcap: 0, amount: 0, weighted: 0, count: 0, allCount: 0,
      });
    }
    const allSector = {};
    const allInd = {};
    for (const s of Object.values(cache.stocks)) {
      if (s.sw1) allSector[s.sw1] = (allSector[s.sw1] || 0) + 1;
      if (s.sw2) allInd[s.sw2] = (allInd[s.sw2] || 0) + 1;
    }
    for (const name of Object.keys(allSector)) if (!sectorMap.has(name)) {
      sectorMap.set(name, { name, code: '', nmc: 0, mktcap: 0, amount: 0, weighted: 0, count: 0, allCount: 0 });
    }
    for (const name of Object.keys(allInd)) if (!indMap.has(name)) {
      indMap.set(name, { name, code: '', sw1: '', nmc: 0, mktcap: 0, amount: 0, weighted: 0, count: 0, allCount: 0 });
    }

    for (const s of stocks) {
      const sec = sectorMap.get(s.sw1);
      if (sec) {
        sec.nmc += s.nmc || 0; sec.mktcap += s.mktcap || 0; sec.amount += s.amount || 0;
        sec.weighted += (s.pct ?? 0) * (s.nmc || 0); sec.count++;
      }
      const ind = indMap.get(s.sw2);
      if (ind) {
        ind.nmc += s.nmc || 0; ind.mktcap += s.mktcap || 0; ind.amount += s.amount || 0;
        ind.weighted += (s.pct ?? 0) * (s.nmc || 0); ind.count++;
      }
    }

    const finalize = (a) => ({
      name: a.name, code: a.code, ...(a.sw1 !== undefined ? { sw1: a.sw1 } : {}),
      pct: a.nmc ? r2(a.weighted / a.nmc) : 0,
      nmc: r0(a.nmc), mktcap: r0(a.mktcap), amount: r0(a.amount),
      count: a.count, allCount: allSector[a.name] || allInd[a.name] || a.count,
    });
    const sectors = [...sectorMap.values()].map(finalize).sort((a, b) => b.nmc - a.nmc);
    const industries = [...indMap.values()].map(finalize).sort((a, b) => b.nmc - a.nmc);
    for (const s of industries) s.allCount = allInd[s.name] || s.count;

    const meta = {
      generatedAt: shNow(),
      tradeDate: shDate(),
      session: sessionOf(),
      tickTime: fmtTick(tickTime),
      market: 'A股',
      universe: Object.keys(cache.stocks).length,
      universeNmc: r0(cache.totalNmc),
      universeCap: r0(cache.totalCap),
      tracked: stocks.length,
      coverage: cache.totalNmc ? Math.round((sumNmc / cache.totalNmc) * 1000) / 1000 : null,
      capCoverage: cache.totalCap ? Math.round((sumCap / cache.totalCap) * 1000) / 1000 : null,
      weightedPct: sumNmc ? r2(weighted / sumNmc) : null,
      sample: { up, down, flat, amount: r0(sumAmount) },
      industryCount: industries.length,
      sectorCount: sectors.length,
      live,
      topN: TOP || null,
      sourceQuality: live ? '腾讯实时报价' : '新浪缓存（腾讯报价不可用）',
      sources: {
        universe: '新浪 · 申万一级/二级节点',
        quotes: `腾讯 qt.gtimg.cn（${batches} 批${failed ? `，失败 ${failed}` : ''}）`,
        cache: cache.updatedAt,
      },
      watchlistSeed: [],
      unit: { money: 'CNY', pct: 'percent' },
    };

    return { meta, sectors, industries, stocks };
  })();
}

/* ----------------------------------------------------------------- 导出 */

export function createData(config = {}) {
  const dataDir = config.dataDir || path.join(os.homedir(), '.dsh', 'dsh-stock-flick');
  const mapFile = path.join(dataDir, 'industry-map.json');
  const log = (msg) => {
    try { config.log?.('[stock-flick] ' + msg); } catch { /* 日志失败不影响业务 */ }
  };

  let initPromise = null;
  let cache = null;          // { ...industry map }
  let cacheAt = 0;
  let cacheBuilding = null;
  let snapshot = null;
  let snapshotAt = 0;
  let refreshPromise = null;
  let seedSnapshot = null;
  let seedSnapshotAt = 0;
  const periodFile = path.join(dataDir, 'period-cache.json');
  let periodData = null;      // { tradeDate, week:{since,bases}, month:{since,bases} }
  let periodJob = null;
  let periodJobDate = '';
  let periodGen = 0;
  let periodProgress = { done: 0, total: 0 };
  let periodError = '';
  let periodErrorDate = '';

  const minuteCache = new Map();
  const klineCache = new Map();
  const cacheGet = (map, key, ttl) => {
    const hit = map.get(key);
    if (!hit) return null;
    if (Date.now() - hit.at > ttl) { map.delete(key); return null; }
    return hit.value;
  };
  const cacheSet = (map, key, value) => {
    if (map.size > 80) {
      const oldest = map.keys().next().value;
      if (oldest !== undefined) map.delete(oldest);
    }
    map.set(key, { at: Date.now(), value });
  };

  async function readJson(file) {
    try { return JSON.parse(await fsp.readFile(file, 'utf8')); } catch { return null; }
  }

  async function ensureInit() {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      await fsp.mkdir(dataDir, { recursive: true });
      // 首次安装把随包的快照/映射种子写到用户目录，离线也能先看到一张图
      try {
        await fsp.access(mapFile);
      } catch {
        try {
          await fsp.copyFile(SEED_MAP, mapFile);
          log(`已写入种子映射 ${mapFile}`);
        } catch (e) {
          log(`种子映射写入失败：${e.message}`);
        }
      }
      const c = await readJson(mapFile);
      if (c && (isNewCache(c) || isOldCache(c))) {
        cache = c;
        cacheAt = Date.parse(c.updatedAt || '') || 0;
      }
      const s = await readJson(SEED_SNAPSHOT);
      if (s && Array.isArray(s.stocks)) {
        seedSnapshot = s;
        seedSnapshotAt = Date.parse(s.meta?.generatedAt || '') || 0;
      }
      const pc = await readJson(periodFile);
      if (pc && pc.v === 1 && pc.tradeDate && pc.week?.bases && pc.month?.bases) periodData = pc;
    })();
    return initPromise;
  }

  function cacheFresh(c) {
    if (!c) return false;
    const ageH = (Date.now() - (Date.parse(c.updatedAt || '') || 0)) / 3600e3;
    return ageH <= CACHE_HOURS;
  }

  /** 需要时在后台重建映射；调用方拿到当前可用的映射（可能是种子/旧版） */
  function ensureCache() {
    if (cacheBuilding) return cache;
    if (cache && cacheFresh(cache)) return cache;
    cacheBuilding = (async () => {
      try {
        const c = await buildCache(mapFile, log);
        cache = c;
        cacheAt = Date.now();
        // 映射更新后，下一次取快照重新组装
        snapshotAt = 0;
      } catch (e) {
        log(`映射重建失败：${e.message}`);
      } finally {
        cacheBuilding = null;
      }
    })();
    return cache;
  }

  async function loadSeedSnapshot() {
    if (seedSnapshot) return seedSnapshot;
    const s = await readJson(SEED_SNAPSHOT);
    if (s && Array.isArray(s.stocks)) {
      seedSnapshot = s;
      seedSnapshotAt = Date.parse(s.meta?.generatedAt || '') || 0;
    }
    return seedSnapshot;
  }

  async function doRefresh() {
    const c = ensureCache();
    if (!c) {
      const s = await loadSeedSnapshot();
      if (s) snapshot = s;
      return;
    }
    try {
      const snap = await composeSnapshot(c);
      snapshot = snap;
      snapshotAt = Date.now();
    } catch (e) {
      log(`快照刷新失败：${e.message}`);
      if (!snapshot) {
        const s = await loadSeedSnapshot();
        if (s) snapshot = s;
      }
    }
  }

  async function getSnapshot() {
    await ensureInit();
    if (!snapshot) snapshot = await loadSeedSnapshot();
    if (!snapshotAt || Date.now() - snapshotAt > SNAPSHOT_TTL) {
      if (!refreshPromise) {
        refreshPromise = doRefresh().finally(() => { refreshPromise = null; });
      }
      if (!snapshot) await refreshPromise;
    }
    return snapshot;
  }

  function safeSymbol(v) {
    const s = String(v || '').toLowerCase();
    return /^(sh|sz|bj)\d{6}$/.test(s) ? s : null;
  }

  async function getMinute(symbol) {
    const sym = safeSymbol(symbol);
    if (!sym) throw new Error('symbol 不合法');
    const hit = cacheGet(minuteCache, sym, MINUTE_TTL);
    if (hit) return hit;
    const text = await httpText(SINA_MINUTE.replace('%SYMBOL%', encodeURIComponent(sym)));
    let arr;
    try { arr = JSON.parse(text); } catch { arr = null; }
    if (!Array.isArray(arr) || !arr.length) throw new Error('分时数据为空');
    const rows = arr
      .map((r) => ({ t: String(r.day || ''), p: Number(r.close), v: Number(r.volume) || 0, a: Number(r.amount) || 0 }))
      .filter((r) => r.t && Number.isFinite(r.p) && r.p > 0);
    const dates = [...new Set(rows.map((r) => r.t.slice(0, 10)))].slice(-5);
    const keep = new Set(dates);
    const bars = [];
    let curDay = '';
    let cumV = 0, cumA = 0, cumP = 0, count = 0;
    for (const r of rows) {
      const day = r.t.slice(0, 10);
      if (!keep.has(day)) continue;
      if (day !== curDay) { curDay = day; cumV = 0; cumA = 0; cumP = 0; count = 0; }
      cumV += r.v; cumA += r.a; cumP += r.p; count++;
      bars.push({
        t: r.t,
        day,
        time: r.t.slice(11, 16),
        price: r.p,
        avg: cumV > 0 && cumA > 0 ? +(cumA / cumV).toFixed(3) : +(cumP / count).toFixed(3),
        v: r.v,
      });
    }
    const days = [];
    for (const b of bars) {
      let d = days.find((x) => x.date === b.day);
      if (!d) { d = { date: b.day, bars: [] }; days.push(d); }
      d.bars.push(b);
    }
    const value = { ok: true, symbol: sym, days, bars, source: '新浪 1 分钟', generatedAt: shNow() };
    cacheSet(minuteCache, sym, value);
    return value;
  }

  async function getKline(symbol, period = 'day', count = 320) {
    const sym = safeSymbol(symbol);
    if (!sym) throw new Error('symbol 不合法');
    const p = ['day', 'week', 'month'].includes(period) ? period : 'day';
    const n = Math.max(20, Math.min(800, Number(count) || 320));
    const key = `${sym}|${p}|${n}`;
    const hit = cacheGet(klineCache, key, KLINE_TTL);
    if (hit) return hit;
    const url = `${TX_KLINE}?param=${sym},${p},,,${n},qfq`;
    const j = JSON.parse(await httpText(url));
    const d = j?.data?.[sym] || {};
    const arr = d['qfq' + p] || d[p] || [];
    const bars = arr
      .map((row) => {
        const [date, open, close, high, low, vol] = row;
        return { d: date, o: Number(open), c: Number(close), h: Number(high), l: Number(low), v: Number(vol) || 0 };
      })
      .filter((b) => Number.isFinite(b.c) && b.d);
    for (const k of [5, 10, 20, 60]) {
      let sum = 0;
      bars.forEach((b, i) => {
        sum += b.c;
        if (i >= k) sum -= bars[i - k].c;
        b['ma' + k] = i >= k - 1 ? +(sum / k).toFixed(3) : null;
      });
    }
    if (!bars.length) throw new Error('K 线数据为空');
    const value = { ok: true, symbol: sym, period: p, bars, source: '腾讯前复权', generatedAt: shNow() };
    cacheSet(klineCache, key, value);
    return value;
  }

  /* ------------------------------------------- 本周 / 本月涨跌幅基准 */

  async function fetchDaySeries(symbol) {
    const url = `${TX_NEW_KLINE}?param=${symbol},day,,,${PERIOD_BARS},qfq`;
    const j = JSON.parse(await httpText(url, { retries: 1, timeout: 15000 }));
    const d = j?.data?.[symbol] || {};
    const arr = d.qfqday || d.day || [];
    return arr
      .map((row) => ({ d: String(row?.[0] || '').slice(0, 10), c: num(row?.[2]) }))
      .filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x.d) && x.c != null && x.c > 0)
      .sort((a, b) => a.d.localeCompare(b.d));
  }

  function startPeriodJob(tradeDate) {
    if (periodJob && periodJobDate === tradeDate) return;
    const gen = ++periodGen;
    periodJobDate = tradeDate;
    periodError = '';
    periodErrorDate = '';
    const list = (snapshot?.stocks || []).filter((s) => s.symbol).map((s) => ({ code: s.code, symbol: s.symbol }));
    periodProgress = { done: 0, total: list.length };
    periodJob = (async () => {
      try {
        const series = new Map();
        let next = 0;
        const worker = async () => {
          while (next < list.length && gen === periodGen) {
            const item = list[next++];
            try {
              const rows = await fetchDaySeries(item.symbol);
              if (rows.length) series.set(item.code, rows);
            } catch { /* 单只失败不影响整张表 */ }
            periodProgress.done++;
          }
        };
        await Promise.all(Array.from({ length: PERIOD_WORKERS }, worker));
        if (gen !== periodGen) return;
        if (series.size < list.length * 0.8) {
          throw new Error(`日线获取不足（${series.size}/${list.length}）`);
        }
        const dates = [...new Set([...series.values()].flatMap((rows) => rows.map((r) => r.d)))].sort();
        const weekStart = weekStartOf(tradeDate);
        const monthStart = `${tradeDate.slice(0, 7)}-01`;
        const sinceWeek = dates.filter((d) => d < weekStart).pop() || '';
        const sinceMonth = dates.filter((d) => d < monthStart).pop() || '';
        if (!sinceWeek || !sinceMonth) throw new Error('日线历史不足，无法计算周/月基准');
        const weekBases = {};
        const monthBases = {};
        for (const [code, rows] of series) {
          let wb = null;
          let mb = null;
          for (let i = rows.length - 1; i >= 0 && (wb == null || mb == null); i--) {
            const r = rows[i];
            if (wb == null && r.d <= sinceWeek) wb = r.c;
            if (mb == null && r.d <= sinceMonth) mb = r.c;
          }
          if (wb != null) weekBases[code] = Math.round(wb * 1000) / 1000;
          if (mb != null) monthBases[code] = Math.round(mb * 1000) / 1000;
        }
        const value = {
          v: 1,
          tradeDate,
          generatedAt: shNow(),
          week: { since: sinceWeek, bases: weekBases },
          month: { since: sinceMonth, bases: monthBases },
        };
        periodData = value;
        try {
          await fsp.mkdir(dataDir, { recursive: true });
          const tmp = periodFile + '.tmp';
          await fsp.writeFile(tmp, JSON.stringify(value));
          await fsp.rename(tmp, periodFile);
        } catch (e) {
          log(`周/月基准缓存写入失败：${e.message}`);
        }
      } catch (e) {
        periodError = String(e?.message || e);
        periodErrorDate = tradeDate;
        log(`周/月涨跌幅加载失败：${periodError}`);
      } finally {
        if (gen === periodGen) periodJob = null;
      }
    })();
  }

  /**
   * 周/月涨跌幅的基准收盘价（前复权）。第一次调用开始按交易日建表（约 30 秒），
   * 之后同一交易日直接用；客户端用实时价 / 基准 - 1 算出最新涨跌幅。
   */
  async function getPeriods({ retry = false } = {}) {
    await ensureInit();
    if (!snapshot) await getSnapshot();
    const snap = snapshot;
    if (!snap) return { ok: false, error: '快照尚未就绪' };
    const tradeDate = snap.meta?.tradeDate || shDate();

    if (periodData && periodData.tradeDate === tradeDate) {
      return {
        ok: true, ready: true, tradeDate, generatedAt: periodData.generatedAt,
        week: periodData.week, month: periodData.month,
        total: snap.stocks?.length || 0,
      };
    }
    if (retry && periodErrorDate === tradeDate) {
      periodError = '';
      periodErrorDate = '';
    }
    if (periodError && periodErrorDate === tradeDate) {
      return { ok: true, ready: false, tradeDate, error: periodError, done: periodProgress.done, total: periodProgress.total };
    }
    if (!periodJob || periodJobDate !== tradeDate) startPeriodJob(tradeDate);
    return {
      ok: true, ready: false, tradeDate,
      done: periodProgress.done, total: periodProgress.total,
    };
  }

  async function health() {
    await ensureInit();
    const c = cache;
    return {
      ok: true,
      dataDir,
      mapFile,
      map: c
        ? { updatedAt: c.updatedAt, tradeDate: c.tradeDate, stocks: Object.keys(c.stocks || {}).length, industries: c.industries?.length || 0 }
        : null,
      seed: seedSnapshot
        ? { generatedAt: seedSnapshot.meta?.generatedAt, tracked: seedSnapshot.stocks?.length, tradeDate: seedSnapshot.meta?.tradeDate }
        : null,
      snapshot: snapshot ? { generatedAt: snapshot.meta?.generatedAt, tracked: snapshot.stocks?.length } : null,
      snapshotAgeMs: snapshotAt ? Date.now() - snapshotAt : null,
      buildingMap: Boolean(cacheBuilding),
      period: periodData ? { tradeDate: periodData.tradeDate, weekSince: periodData.week.since, monthSince: periodData.month.since } : null,
      buildingPeriod: Boolean(periodJob),
      serverTime: shNow(),
    };
  }

  return { getSnapshot, getMinute, getKline, getPeriods, health, dataDir };
}
