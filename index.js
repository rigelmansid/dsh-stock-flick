/**
 * dsh-stock-flick · Host half
 *
 * Registers same-origin routes for the Client half:
 *   GET /plugins/stock-flick/api/snapshot   全市场快照（31 一级 / 131 二级 / 5581 只）
 *   GET /plugins/stock-flick/api/minute     分时（新浪 1 分钟，5 个交易日）
 *   GET /plugins/stock-flick/api/kline      K 线（腾讯前复权）
 *   GET /plugins/stock-flick/api/period     本周 / 本月涨跌幅基准（前复权日线）
 *   GET /plugins/stock-flick/api/state      自选/持仓/流水/预警/收益曲线
 *   PUT /plugins/stock-flick/api/state      保存状态
 *   GET /plugins/stock-flick/api/health     自检
 *   GET /plugins/stock-flick/app.css        页面样式
 */
import fsp from 'node:fs/promises';
import path from 'node:path';
import { createData } from './lib/data.js';
import { createState } from './lib/state.js';

export const name = 'dsh-stock-flick';
export const inject = ['webServer'];

export const ROUTE_PREFIX = '/plugins/stock-flick';

const MAX_BODY = 4 * 1024 * 1024;
const HERE = import.meta.dirname;

export function apply(ctx, config = {}) {
  const log = (msg) => {
    try { ctx.logger?.info?.(`[stock-flick] ${msg}`); } catch { /* noop */ }
  };
  const data = createData({ ...config, log });
  const state = createState({ ...config, log });
  let cssCache = null;

  const json = (res, status, value) => {
    const body = JSON.stringify(value);
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': String(Buffer.byteLength(body)),
      'Cache-Control': 'no-store',
    });
    res.end(body);
  };

  const safe = (fn) => async (req, res) => {
    try {
      await fn(req, res);
    } catch (err) {
      log(`路由异常：${err?.stack || err}`);
      if (res.headersSent) {
        try { res.destroy(); } catch { /* noop */ }
        return;
      }
      json(res, 200, { ok: false, error: err?.message ? String(err.message) : String(err) });
    }
  };

  const url = (req) => new URL(req.url || '/', 'http://127.0.0.1');

  async function readBody(req) {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > MAX_BODY) throw new Error('请求体过大');
      chunks.push(chunk);
    }
    const raw = Buffer.concat(chunks).toString('utf8');
    if (!raw.trim()) return {};
    return JSON.parse(raw);
  }

  const route = (routePath, handler) => {
    ctx.effect(
      () => ctx.webServer.register({ kind: 'exact', path: ROUTE_PREFIX + routePath, handler: safe(handler) }),
      `stock-flick: ${ROUTE_PREFIX}${routePath}`,
    );
  };

  route('/api/health', async (_req, res) => {
    json(res, 200, await data.health());
  });

  route('/api/snapshot', async (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      json(res, 200, { ok: false, error: 'method not allowed' });
      return;
    }
    const snap = await data.getSnapshot();
    if (!snap) {
      json(res, 200, { ok: false, error: '快照尚未就绪' });
      return;
    }
    json(res, 200, snap);
  });

  route('/api/minute', async (req, res) => {
    const u = url(req);
    const value = await data.getMinute(u.searchParams.get('symbol'));
    json(res, 200, value);
  });

  route('/api/kline', async (req, res) => {
    const u = url(req);
    const value = await data.getKline(
      u.searchParams.get('symbol'),
      u.searchParams.get('period') || 'day',
      u.searchParams.get('count') || 320,
    );
    json(res, 200, value);
  });

  route('/api/period', async (req, res) => {
    const u = url(req);
    const value = await data.getPeriods({ retry: u.searchParams.get('retry') === '1' });
    json(res, 200, value);
  });

  route('/api/state', async (req, res) => {
    if (req.method === 'PUT' || req.method === 'POST') {
      const body = await readBody(req);
      const saved = await state.put(body);
      json(res, 200, { ok: true, state: saved });
      return;
    }
    json(res, 200, { ok: true, state: await state.get(), path: state.file });
  });

  route('/app.css', async (_req, res) => {
    if (!cssCache) cssCache = await fsp.readFile(path.join(HERE, 'lib', 'app.css'), 'utf8');
    res.writeHead(200, {
      'Content-Type': 'text/css; charset=utf-8',
      'Content-Length': String(Buffer.byteLength(cssCache)),
      'Cache-Control': 'no-cache',
    });
    res.end(cssCache);
  });

  route('/icon.svg', async (_req, res) => {
    const svg = await fsp.readFile(path.join(HERE, 'icon.svg'), 'utf8');
    res.writeHead(200, {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Content-Length': String(Buffer.byteLength(svg)),
      'Cache-Control': 'max-age=86400',
    });
    res.end(svg);
  });
}
