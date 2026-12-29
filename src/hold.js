    /* --------------------------------------------------------- 持仓 */

    function computeTotals(snap, db) {
      const byCode = new Map((snap?.stocks || []).map((s) => [s.code, s]));
      let mv = 0, cost = 0, day = 0;
      for (const hobj of db.holdings) {
        const s = byCode.get(hobj.code);
        if (!s || s.price == null) continue;
        mv += s.price * hobj.shares;
        cost += hobj.cost * hobj.shares;
        if (s.prevClose != null) day += (s.price - s.prevClose) * hobj.shares;
      }
      const realized = db.trades.reduce((sum, t) => sum + (Number(t.realized) || 0), 0);
      return { mv, cost, pl: mv - cost, plPct: cost > 0 ? ((mv - cost) / cost) * 100 : null, day, realized };
    }

    function holdRows(snap, db, sort) {
      const byCode = new Map((snap?.stocks || []).map((s) => [s.code, s]));
      const rows = db.holdings.map((hobj) => {
        const s = byCode.get(hobj.code) || { code: hobj.code, name: hobj.name || hobj.code };
        const price = s.price;
        const mv = price != null ? price * hobj.shares : null;
        const costAmt = hobj.cost * hobj.shares;
        const pl = mv != null ? mv - costAmt : null;
        const plPct = mv != null && costAmt > 0 ? (pl / costAmt) * 100 : null;
        const day = price != null && s.prevClose != null ? (price - s.prevClose) * hobj.shares : null;
        return {
          ...hobj, name: s.name || hobj.name || hobj.code, price, pct: s.pct,
          mv, costAmt, pl, plPct, day, sw1: s.sw1 || '', sw2: s.sw2 || '',
        };
      });
      const totalMv = rows.reduce((sum, r) => sum + (r.mv || 0), 0);
      for (const r of rows) r.pos = r.mv != null && totalMv > 0 ? (r.mv / totalMv) * 100 : null;

      const { k, d } = sort;
      rows.sort((a, b) => {
        if (k === 'code' || k === 'name' || k === 'sw2') {
          return String(a[k] ?? '').localeCompare(String(b[k] ?? ''), 'zh') * d;
        }
        const x = a[k] == null ? -1e18 : a[k];
        const y = b[k] == null ? -1e18 : b[k];
        return (x - y) * d;
      });
      return rows;
    }

    /* 从当前持仓反向冲销该股全部流水，得到流水开始前的基准持仓 */
    function deriveTradeBase(holdings, trades, code) {
      const cur = holdings.find((hobj) => hobj.code === code);
      let shares = cur ? cur.shares : 0;
      let cost = cur ? cur.cost : 0;
      const list = trades.filter((t) => t.code === code).slice().sort((a, b) => a.t - b.t);
      for (let i = list.length - 1; i >= 0; i--) {
        const t = list[i];
        if (t.side === 'buy') {
          const prevShares = shares - t.shares;
          if (prevShares <= 0) {
            shares = 0;
            cost = 0;
          } else {
            const prevCost = (shares * cost - t.shares * t.price) / prevShares;
            shares = prevShares;
            cost = Number.isFinite(prevCost) && prevCost > 0 ? prevCost : 0;
          }
        } else {
          shares += t.shares;
        }
      }
      return { shares: Math.max(0, shares), cost: shares > 0 ? Math.max(0, cost) : 0 };
    }

    /* 从基准持仓按时间顺序重放该股流水，重算持仓、成本和卖出已实现盈亏 */
    function replayTrades(holdings, trades, code, base, name) {
      let shares = base?.shares || 0;
      let cost = base?.cost || 0;
      const list = trades.filter((t) => t.code === code).slice().sort((a, b) => a.t - b.t);
      for (const t of list) {
        if (t.side === 'buy') {
          const ns = shares + t.shares;
          cost = ns > 0 ? (shares * cost + t.shares * t.price) / ns : 0;
          shares = ns;
          t.realized = 0;
        } else {
          const sell = Math.min(t.shares, shares);
          t.realized = (t.price - cost) * sell;
          shares -= sell;
          if (shares <= 1e-9) { shares = 0; cost = 0; }
        }
      }
      let next = holdings.slice();
      const existing = next.find((hobj) => hobj.code === code);
      if (shares > 0) {
        if (existing) next = next.map((hobj) => (hobj.code === code ? { ...hobj, shares, cost, name } : hobj));
        else next.push({ code, name, shares, cost });
      } else {
        next = next.filter((hobj) => hobj.code !== code);
      }
      return next;
    }

    /* 按名称或代码找股票：纯数字按代码前缀，其余按名称子串（不分大小写、忽略空格）。
       排序：完全匹配 > 前缀 > 包含，同级别按流通市值从大到小。 */
    function searchStocks(stocks, query, limit = 8) {
      const q = String(query || '').replace(/\s+/g, '').toLowerCase();
      if (!q || !stocks || !stocks.length) return { list: [], total: 0 };
      const byDigits = /^\d+$/.test(q);
      const hits = [];
      for (const s of stocks) {
        let rank = -1;
        if (byDigits) {
          if (s.code === q) rank = 0;
          else if (s.code.startsWith(q)) rank = 1;
        } else {
          const name = String(s.name || '').replace(/\s+/g, '').toLowerCase();
          if (name === q) rank = 0;
          else if (name.startsWith(q)) rank = 1;
          else if (name.includes(q)) rank = 2;
        }
        if (rank >= 0) hits.push({ s, rank });
      }
      hits.sort((a, b) => a.rank - b.rank || (b.s.nmc || 0) - (a.s.nmc || 0) || a.s.code.localeCompare(b.s.code));
      return { list: hits.slice(0, limit).map((x) => x.s), total: hits.length };
    }

    /* 把命中的那段文字标黄，让人一眼看出为什么这只股票出现在列表里 */
    function markMatch(text, query) {
      const src = String(text || '');
      const needle = String(query || '').replace(/\s+/g, '').toLowerCase();
      if (!needle) return src;
      const i = src.toLowerCase().indexOf(needle);
      if (i < 0) return src;
      return [src.slice(0, i), h('mark', { key: 'm' }, src.slice(i, i + needle.length)), src.slice(i + needle.length)];
    }

    /* 股票输入框：可输入名称（部分即可）或代码，下拉里点选或 ↑↓ + 回车选择 */
    function StockPicker({ stocks, query, selected, held, onQuery, onPick, placeholder, autoFocus, inputId, tagLabel = '持仓' }) {
      const [open, setOpen] = useState(false);
      const [active, setActive] = useState(0);
      const [composing, setComposing] = useState(false); // 中文输入法拼音还没上屏时不搜索、不拦回车
      const idBase = useRef('sp' + Math.random().toString(36).slice(2, 7)).current;

      const { list, total } = useMemo(
        () => (selected ? { list: [], total: 0 } : searchStocks(stocks, query, 8)),
        [stocks, query, selected],
      );
      const show = open && !composing && !selected && query.trim() !== '';
      const act = Math.min(active, Math.max(0, list.length - 1));
      const byDigits = /^\d+$/.test(query.trim());

      const pick = (st) => {
        setOpen(false);
        onPick(st);
      };

      const onKeyDown = (e) => {
        if (e.nativeEvent.isComposing || e.keyCode === 229) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!show) { setOpen(true); return; }
          if (!list.length) return;
          setActive((act + (e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length);
        } else if (e.key === 'Enter') {
          if (show && list[act]) { e.preventDefault(); pick(list[act]); }
        } else if (e.key === 'Escape') {
          if (show) { e.preventDefault(); e.stopPropagation(); setOpen(false); }
        }
      };

      return h('div', { className: 'combo' },
        h('input', {
          id: inputId || idBase + '-in', className: 'input mono', value: query, placeholder, autoComplete: 'off', spellCheck: false,
          required: true, autoFocus,
          role: 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': show, 'aria-controls': idBase + '-list',
          'aria-activedescendant': show && list.length ? `${idBase}-${act}` : undefined,
          onChange: (e) => { setOpen(true); setActive(0); onQuery(e.target.value); },
          onFocus: (e) => e.target.select(),
          onBlur: () => setOpen(false),
          onKeyDown,
          onCompositionStart: () => setComposing(true),
          onCompositionEnd: () => setComposing(false),
        }),
        show ? h('ul', { id: idBase + '-list', className: 'combo-list', role: 'listbox' },
          list.map((st, i) => h('li', {
            key: st.code, id: `${idBase}-${i}`, role: 'option', 'aria-selected': i === act,
            className: 'combo-item' + (i === act ? ' on' : ''),
            // mousedown 而不是 click：这样输入框不会先失焦、列表不会在点击前消失
            onMouseDown: (e) => { e.preventDefault(); pick(st); },
            onMouseEnter: () => setActive(i),
          },
            h('span', { className: 'ci-name' }, byDigits ? st.name : markMatch(st.name, query)),
            h('span', { className: 'ci-code' }, byDigits ? markMatch(st.code, query) : st.code),
            held.has(st.code) ? h('span', { className: 'ci-tag' }, tagLabel) : null,
            h('span', { className: 'ci-ind' }, st.sw2 || ''),
            h('span', { className: 'ci-pct ' + signCls(st.pct) }, fmtPct(st.pct)),
          )),
          list.length ? null : h('li', { className: 'combo-empty', role: 'presentation' },
            stocks && stocks.length ? '没有匹配的 A 股，换个字或代码试试' : '行情快照还没加载完成'),
          total > list.length ? h('li', { className: 'combo-more', role: 'presentation' },
            `共 ${total} 只匹配，只显示前 ${list.length} 只，再多输入几个字可缩小范围`) : null,
        ) : null,
      );
    }

    function TradeModal({ seed, mode, snap, db, updateDb, pushToast, onClose }) {
      const byCode = useMemo(() => new Map((snap?.stocks || []).map((s) => [s.code, s])), [snap]);
      const seedStock = seed?.code ? byCode.get(seed.code) : null;
      // code 是已确定的 6 位代码（没选定时为空）；query 是输入框里的文字
      const [code, setCode] = useState(seed?.code || '');
      const [query, setQuery] = useState(seedStock ? `${seedStock.name} ${seedStock.code}` : (seed?.code || ''));
      const [side, setSide] = useState(seed?.side || 'buy');
      const [price, setPrice] = useState(seed?.price != null ? Number(seed.price).toFixed(3) : '');
      const [shares, setShares] = useState(seed?.shares != null ? String(Math.round(seed.shares)) : '');
      const [msg, setMsg] = useState('');
      const sharesRef = useRef(null);

      const s = byCode.get(code);
      const holding = db.holdings.find((hobj) => hobj.code === code);
      const held = useMemo(() => new Set(db.holdings.map((hobj) => hobj.code)), [db.holdings]);

      const hint = s
        ? `${s.name} · 现价 ${fmtPrice(s.price)}（${fmtPct(s.pct)}）` +
          (holding ? ` · 当前持仓 ${Math.round(holding.shares)} 股，成本 ${holding.cost.toFixed(3)}` : ' · 当前无持仓')
        : '输入股票名称（部分即可）或 6 位代码，在下拉里选一只；买入可建仓，卖出需要有持仓。';

      const fillPrice = (st) => {
        if (mode !== 'edit' && st?.price != null) setPrice(Number(st.price).toFixed(3));
      };
      const onQuery = (text) => {
        setQuery(text);
        setMsg('');
        const t = text.trim();
        if (/^\d{6}$/.test(t) && byCode.has(t)) {
          setCode(t);
          fillPrice(byCode.get(t));
        } else {
          setCode('');
        }
      };
      const onPick = (st) => {
        setCode(st.code);
        setQuery(`${st.name} ${st.code}`);
        setMsg('');
        fillPrice(st);
        setTimeout(() => sharesRef.current?.focus(), 0); // 选完直接去填股数
      };

      const submit = (e) => {
        e.preventDefault();
        if (!code) { setMsg('请先在下拉里选一只股票（输入名称或 6 位代码）'); return; }
        const c = code;
        const stock = byCode.get(c);
        if (!stock) { setMsg('代码不在快照覆盖范围'); return; }
        const priceText = String(price).trim();
        if (!/^\d+(?:\.\d{1,3})?$/.test(priceText)) {
          setMsg('价格要填数字，最多 3 位小数（如 36.208）');
          return;
        }
        const sharesText = String(shares).trim();
        if (!/^\d+$/.test(sharesText)) {
          setMsg('股数要填整数');
          return;
        }
        const p = Math.round(Number(priceText) * 1000) / 1000;
        const n = parseInt(sharesText, 10);
        if (!(p > 0) || !(n > 0)) { setMsg('价格和股数要大于 0'); return; }

        if (mode === 'edit') {
          const trade = db.trades.find((t) => t.id === seed.id);
          if (!trade) { setMsg('找不到这条流水'); return; }
          const oldCode = trade.code;
          const baseOld = deriveTradeBase(db.holdings, db.trades, oldCode);
          const baseNew = c !== oldCode ? deriveTradeBase(db.holdings, db.trades, c) : null;
          const trades = db.trades.map((t) => (t.id === trade.id
            ? { ...t, code: c, name: stock.name, side, price: p, shares: n }
            : t));
          let holdings = replayTrades(db.holdings, trades, oldCode, baseOld, byCode.get(oldCode)?.name || oldCode);
          if (c !== oldCode) holdings = replayTrades(holdings, trades, c, baseNew, stock.name);
          updateDb((d) => ({ ...d, holdings, trades }));
          pushToast('流水已更新', `${stock.name} ${side === 'buy' ? '买入' : '卖出'} ${n} 股 @ ${p.toFixed(3)}`);
          onClose();
          return;
        }

        let holdings = db.holdings.slice();
        let realized = 0;
        let actual = n;
        if (side === 'buy') {
          const hobj = holdings.find((x) => x.code === c);
          if (!hobj) holdings.push({ code: c, name: stock.name, shares: n, cost: p });
          else {
            const ns = hobj.shares + n;
            holdings = holdings.map((x) => (x.code === c
              ? { ...x, shares: ns, cost: (x.shares * x.cost + p * n) / ns, name: stock.name }
              : x));
          }
        } else {
          const hobj = holdings.find((x) => x.code === c);
          if (!hobj || hobj.shares <= 0) { setMsg(`${stock.name} 当前持仓为 0`); return; }
          const sell = Math.min(n, hobj.shares);
          actual = sell;
          realized = (p - hobj.cost) * sell;
          holdings = holdings
            .map((x) => (x.code === c ? { ...x, shares: x.shares - sell } : x))
            .filter((x) => x.shares > 1e-9);
          if (n > sell) pushToast('卖出股数超过持仓', `按 ${sell} 股结算`);
        }

        const trade = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          t: Date.now(), code: c, name: stock.name, side, price: p, shares: n, realized,
        };
        const trades = [trade, ...db.trades].slice(0, 500).sort((a, b) => a.t - b.t);
        updateDb((d) => ({ ...d, holdings, trades }));
        pushToast(side === 'buy' ? '已买入' : '已卖出',
          `${stock.name} ${actual} 股 @ ${p.toFixed(3)}` + (side === 'sell' ? `，已实现 ${fmtSigned(realized)}` : ''));
        onClose();
      };

      return h('div', { id: 'tmodal', className: 'modal', onMouseDown: (e) => { if (e.target === e.currentTarget) onClose(); } },
        h('div', { className: 'tpanel' },
          h('div', { className: 'thead' },
            h('b', null, mode === 'edit' ? '编辑流水' : '记一笔'),
            h('button', { className: 'iconbtn', title: '关闭', onClick: onClose }, '✕'),
          ),
          h('form', { onSubmit: submit },
            h('div', { className: 'frow' },
              h('label', { className: 'flab', htmlFor: 'tsearch' }, '股票'),
              h(StockPicker, {
                inputId: 'tsearch', stocks: snap?.stocks, query, selected: s, held,
                onQuery, onPick,
                placeholder: '名称或代码，如 茅台 / 600519',
                autoFocus: !seed?.code,
              }),
            ),
            h('label', null, '方向',
              h('select', { className: 'input', value: side, onChange: (e) => setSide(e.target.value) },
                h('option', { value: 'buy' }, '买入'),
                h('option', { value: 'sell' }, '卖出'),
              ),
            ),
            h('label', null, '价格',
              h('input', {
                className: 'input mono', type: 'text', inputMode: 'decimal', value: price,
                placeholder: '如 36.208', required: true,
                onChange: (e) => { setPrice(e.target.value); setMsg(''); },
              }),
            ),
            h('label', null, '股数',
              h('input', {
                ref: sharesRef,
                className: 'input mono', type: 'text', inputMode: 'numeric', value: shares,
                placeholder: '如 100 / 200 / 400', required: true,
                onChange: (e) => { setShares(e.target.value); setMsg(''); },
                autoFocus: Boolean(seed?.code),
              }),
            ),
            h('div', { className: 'hint' }, msg || hint),
            h('div', { className: 'hint' }, 'A 股买入通常按 100 股整数倍申报；零股卖出可直接填。不计手续费。'),
            h('div', { className: 'tfoot' },
              h('button', { type: 'button', className: 'btn', onClick: onClose }, '取消'),
              h('button', { className: 'btn primary' }, '保存'),
            ),
          ),
        ),
      );
    }

    function HoldView({ snap, db, updateDb, pushToast, onKline }) {
      const [sort, setSort] = useState({ k: 'mv', d: -1 });
      const [trade, setTrade] = useState(null); // { mode, seed }
      const totals = useMemo(() => computeTotals(snap, db), [snap, db]);
      const rows = useMemo(() => holdRows(snap, db, sort), [snap, db, sort]);
      const trades = useMemo(() => db.trades.slice().sort((a, b) => b.t - a.t).slice(0, 200), [db.trades]);

      const setHold = (code, field, value) => {
        const v = Math.max(0, Number(value) || 0);
        updateDb((d) => ({
          ...d,
          holdings: d.holdings.map((hobj) => (hobj.code === code ? { ...hobj, [field]: v } : hobj)),
        }));
      };
      const removeHold = (code) => {
        updateDb((d) => ({ ...d, holdings: d.holdings.filter((hobj) => hobj.code !== code) }));
        pushToast('已移除持仓', code);
      };
      const sortBy = (k) => {
        if (k === 'act') return;
        setSort((old) => (old.k === k ? { k, d: -old.d } : { k, d: -1 }));
      };

      const heads = [
        ['code', '代码', 'l'], ['name', '名称', 'l'], ['price', '现价', ''], ['pct', '涨跌幅', ''],
        ['shares', '股数', ''], ['cost', '成本', ''], ['mv', '市值', ''], ['pl', '浮盈', ''],
        ['plPct', '浮盈%', ''], ['day', '当日盈亏', ''], ['pos', '仓位', ''], ['sw2', '行业', 'l'],
      ];

      return h('main', { id: 'holdView', className: 'hold-page' },
        h('div', { className: 'watch-head' },
          h('div', { className: 'watch-heading' },
            h('div', { className: 'watch-eyebrow' }, h('i', { className: 'dot' }), 'PORTFOLIO'),
            h('h2', { className: 'watch-title' }, '持仓'),
            h('p', { className: 'watch-subtitle' }, '股数、成本可直接改，改完即算；不计手续费'),
          ),
          h('div', { className: 'watch-head-side' },
            h('button', { className: 'btn primary', onClick: () => setTrade({ mode: 'new', seed: null }) }, '记一笔'),
          ),
        ),
        h('div', { className: 'hold-body' },
          h('section', { className: 'panel' },
            h('div', { className: 'summary' },
              [
                ['总市值', fmtMoney(totals.mv), '', ''],
                ['浮动盈亏', fmtSigned(totals.pl), signCls(totals.pl), totals.plPct == null ? '' : fmtPct(totals.plPct)],
                ['今日盈亏', fmtSigned(totals.day), signCls(totals.day), ''],
                ['已实现盈亏', fmtSigned(totals.realized), signCls(totals.realized), ''],
                ['持仓只数', String(db.holdings.length), '', ''],
              ].map(([k, v, cls, sub]) => h('div', { className: 'stat', key: k },
                h('div', { className: 'k' }, k),
                h('div', { className: 'v ' + cls }, v),
                sub ? h('div', { className: 's' }, sub) : null,
              )),
              h('div', { className: 'stat wide' },
                h('div', { className: 'k' }, '组合浮动盈亏（按日）'),
                h(EquitySpark, { pts: db.equity }),
              ),
            ),
            h('div', { className: 'tbl-wrap' },
              h('table', { className: 'tbl' },
                h('thead', null,
                  h('tr', null,
                    heads.map(([key, label, cls]) => h('th', {
                      key, className: `${cls} ${sort.k === key ? 'sorted' : ''}`,
                      onClick: () => sortBy(key),
                    }, label, sort.k === key ? h('span', { className: 'ar' }, sort.d > 0 ? '▲' : '▼') : null)),
                    h('th', { className: 'act' }),
                  ),
                ),
                h('tbody', null,
                  rows.map((r) => h('tr', { key: r.code, 'data-code': r.code },
                    h('td', { className: 'l mono' }, r.code),
                    h('td', { className: 'l nmcell' }, r.name),
                    h('td', { className: signCls(r.pct) }, fmtPrice(r.price)),
                    h('td', { className: signCls(r.pct) }, fmtPct(r.pct)),
                    h('td', null, h('input', {
                      className: 'ed', type: 'text', inputMode: 'numeric', defaultValue: String(r.shares),
                      key: `sh-${r.code}-${r.shares}`,
                      onBlur: (e) => {
                        const raw = e.target.value.trim();
                        if (!/^\d+$/.test(raw)) { e.target.value = String(r.shares); return; }
                        const v = parseInt(raw, 10);
                        if (v !== r.shares) setHold(r.code, 'shares', v);
                      },
                      onKeyDown: (e) => { if (e.key === 'Enter') e.currentTarget.blur(); },
                    })),
                    h('td', null, h('input', {
                      className: 'ed', type: 'text', inputMode: 'decimal', defaultValue: r.cost.toFixed(3),
                      key: `co-${r.code}-${r.cost}`,
                      onBlur: (e) => {
                        const raw = e.target.value.trim();
                        if (!/^\d+(?:\.\d{1,3})?$/.test(raw)) { e.target.value = r.cost.toFixed(3); return; }
                        const v = Math.round(Number(raw) * 1000) / 1000;
                        if (Math.abs(v - r.cost) > 1e-9) setHold(r.code, 'cost', v);
                      },
                      onKeyDown: (e) => { if (e.key === 'Enter') e.currentTarget.blur(); },
                    })),
                    h('td', null, fmtMoney(r.mv)),
                    h('td', { className: signCls(r.pl) }, fmtSigned(r.pl)),
                    h('td', { className: signCls(r.plPct) }, r.plPct == null ? '—' : fmtPct(r.plPct)),
                    h('td', { className: signCls(r.day) }, fmtSigned(r.day)),
                    h('td', null, r.pos == null ? '—' : r.pos.toFixed(1) + '%'),
                    h('td', { className: 'l dim nmcell', title: r.sw1 }, r.sw2 || '—'),
                    h('td', { className: 'act' },
                      h('button', { className: 'iconbtn', title: 'K 线', onClick: () => onKline(r.code) }, 'K'),
                      h('button', { className: 'iconbtn warn', title: '移除持仓', onClick: () => removeHold(r.code) }, '✕'),
                    ),
                  )),
                ),
              ),
            ),
            rows.length ? null : h('div', { className: 'empty' },
              '还没有持仓。', h('br'), '点「记一笔」按买入流水建仓，或先在自选里点 ＋ 加进来。'),
            h('div', { className: 'subhead' },
              h('h3', null, '交易流水'),
              h('span', { className: 'hint' }, '买入按加权均价合并成本；卖出按当前成本结出已实现盈亏'),
            ),
            h('div', { className: 'tbl-wrap' },
              h('table', { className: 'tbl' },
                h('thead', null,
                  h('tr', null,
                    h('th', { className: 'l' }, '时间'), h('th', { className: 'l' }, '方向'),
                    h('th', { className: 'l' }, '代码'), h('th', { className: 'l' }, '名称'),
                    h('th', null, '价格'), h('th', null, '股数'), h('th', null, '金额'),
                    h('th', null, '已实现'), h('th', { className: 'act' }),
                  ),
                ),
                h('tbody', null,
                  trades.map((t) => h('tr', { key: t.id, 'data-code': t.code },
                    h('td', { className: 'l dim' }, fmtTs(t.t)),
                    h('td', { className: 'l' }, h('span', { className: 'chip ' + t.side }, t.side === 'buy' ? '买入' : '卖出')),
                    h('td', { className: 'l mono' }, t.code),
                    h('td', { className: 'l nmcell' }, t.name || t.code),
                    h('td', null, fmtPrice(t.price)),
                    h('td', null, Math.round(t.shares)),
                    h('td', null, fmtMoney(t.price * t.shares)),
                    h('td', { className: signCls(t.realized) }, t.side === 'sell' ? fmtSigned(t.realized) : '—'),
                    h('td', { className: 'act' },
                      h('button', {
                        className: 'iconbtn', title: '编辑流水',
                        onClick: () => setTrade({ mode: 'edit', seed: t }),
                      }, '✎'),
                    ),
                  )),
                ),
              ),
            ),
            trades.length ? null : h('div', { className: 'empty sm' }, '还没有流水'),
          ),
        ),
        trade ? h(TradeModal, {
          key: trade.mode + ':' + (trade.seed?.id || 'new'),
          mode: trade.mode, seed: trade.seed, snap, db, updateDb, pushToast,
          onClose: () => setTrade(null),
        }) : null,
      );
    }
