/**
 * dsh-stock-flick · user state
 *
 * Watchlist / holdings / trades / alerts / equity live in
 * `~/.dsh/dsh-stock-flick/state.json` instead of the browser's localStorage,
 * so every DSH window sees the same data and it survives cache clearing.
 */
import fsp from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';

const VERSION = 1;
const MAX_WATCH = 20;
const MAX_HOLDINGS = 200;
const MAX_TRADES = 500;
const MAX_ALERTS = 100;
const MAX_LOG = 100;
const MAX_EQUITY = 180;

const CODE = /^\d{6}$/;

function defaultState() {
  return {
    version: VERSION,
    watch: [],
    holdings: [],
    trades: [],
    alerts: [],
    alertLog: [],
    equity: [],
    settings: { metric: 'nmc', period: 'day', theme: 'system', lang: 'zh-Hans' },
    updatedAt: null,
  };
}

const num = (v, def = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : def;
};

function cleanCode(v) {
  const s = String(v || '');
  return CODE.test(s) ? s : null;
}

function sanitize(raw) {
  const s = defaultState();
  if (!raw || typeof raw !== 'object') return s;

  if (Array.isArray(raw.watch)) {
    const seen = new Set();
    for (const v of raw.watch) {
      const c = cleanCode(v);
      if (!c || seen.has(c)) continue;
      seen.add(c);
      s.watch.push(c);
      if (s.watch.length >= MAX_WATCH) break;
    }
  }

  if (Array.isArray(raw.holdings)) {
    for (const x of raw.holdings.slice(0, MAX_HOLDINGS)) {
      const c = x && cleanCode(x.code);
      if (!c) continue;
      s.holdings.push({
        code: c,
        name: String(x.name || '').slice(0, 40),
        shares: Math.max(0, Math.round(num(x.shares))),
        cost: Math.max(0, num(x.cost)),
      });
    }
  }

  if (Array.isArray(raw.trades)) {
    for (const x of raw.trades.slice(0, MAX_TRADES)) {
      const c = x && cleanCode(x.code);
      if (!c) continue;
      s.trades.push({
        id: String(x.id || `${Date.now()}-${s.trades.length}`).slice(0, 60),
        t: Number(x.t ?? x.ts) || Date.now(),
        code: c,
        name: String(x.name || '').slice(0, 40),
        side: x.side === 'sell' ? 'sell' : 'buy',
        price: Math.max(0, num(x.price)),
        shares: Math.max(0, Math.round(num(x.shares))),
        realized: num(x.realized),
      });
    }
    s.trades.sort((a, b) => a.t - b.t);
  }

  if (Array.isArray(raw.alerts)) {
    for (const x of raw.alerts.slice(0, MAX_ALERTS)) {
      const c = x && cleanCode(x.code);
      if (!c) continue;
      const kind = x.kind === 'pct' ? 'pct' : 'price';
      const op = x.op === '<=' ? '<=' : '>=';
      const value = num(x.value, NaN);
      if (!Number.isFinite(value)) continue;
      if (kind === 'price' && value <= 0) continue;
      if (kind === 'pct' && value === 0) continue;
      s.alerts.push({
        id: String(x.id || `${Date.now()}-${s.alerts.length}`).slice(0, 60),
        code: c,
        name: String(x.name || '').slice(0, 40),
        kind,
        op,
        value,
        on: x.on !== false,
        last: Number(x.last) || 0,
      });
    }
  }

  if (Array.isArray(raw.alertLog)) {
    for (const x of raw.alertLog.slice(-MAX_LOG)) {
      const c = x && cleanCode(x.code);
      if (!c) continue;
      s.alertLog.push({
        id: String(x.id || `${Date.now()}-${s.alertLog.length}`).slice(0, 60),
        t: Number(x.t ?? x.ts) || Date.now(),
        code: c,
        name: String(x.name || '').slice(0, 40),
        cond: String(x.cond || x.text || '').slice(0, 200),
        price: num(x.price),
        pct: num(x.pct),
      });
    }
  }

  if (Array.isArray(raw.equity)) {
    for (const x of raw.equity.slice(-MAX_EQUITY)) {
      const d = String((x && (x.d || x.date)) || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) continue;
      s.equity.push({ d, mv: num(x.mv), pl: num(x.pl), plPct: num(x.plPct ?? x.pct) });
    }
  }

  if (raw.settings && typeof raw.settings === 'object') {
    const metric = raw.settings.metric;
    if (metric === 'nmc' || metric === 'mktcap' || metric === 'amount') s.settings.metric = metric;
    const period = raw.settings.period;
    if (period === 'day' || period === 'week' || period === 'month') s.settings.period = period;
    const theme = raw.settings.theme;
    if (theme === 'system' || theme === 'light' || theme === 'dark') s.settings.theme = theme;
    const lang = raw.settings.lang;
    if (lang === 'zh-Hans' || lang === 'zh-Hant' || lang === 'en') s.settings.lang = lang;
  }

  s.updatedAt = raw.updatedAt ? String(raw.updatedAt) : null;
  return s;
}

export function createState(config = {}) {
  const dataDir = config.dataDir || path.join(os.homedir(), '.dsh', 'dsh-stock-flick');
  const file = path.join(dataDir, 'state.json');
  let state = null;
  let loading = null;
  let writeChain = Promise.resolve();
  let log = () => {};
  try { log = (m) => config.log?.(`[stock-flick] ${m}`); } catch { /* noop */ }

  async function load() {
    if (state) return state;
    if (loading) return loading;
    loading = (async () => {
      try {
        const raw = JSON.parse(await fsp.readFile(file, 'utf8'));
        state = sanitize(raw);
      } catch {
        state = defaultState();
      }
      return state;
    })();
    return loading;
  }

  async function persist(next) {
    const body = JSON.stringify(next);
    await fsp.mkdir(dataDir, { recursive: true });
    const tmp = file + '.tmp';
    await fsp.writeFile(tmp, body);
    await fsp.rename(tmp, file);
  }

  async function get() {
    return load();
  }

  function normalize(input) {
    const s = sanitize({ ...input, updatedAt: new Date().toISOString() });
    return s;
  }

  /** 串行写入，避免两个窗口同时保存时互相覆盖出半个文件 */
  function put(input) {
    const next = normalize(input || {});
    state = next;
    writeChain = writeChain
      .then(() => persist(next))
      .catch((e) => log(`状态写入失败：${e.message}`));
    return writeChain.then(() => next);
  }

  return { get, put, file };
}
