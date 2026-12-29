    /* --------------------------------------------------------- 云图 */

    function buildMapLayout(snap, inds, metric, W, H) {
      if (!snap || !W || !H || !inds) return { sectors: [], count: 0 };
      const stocks = snap.stocks.filter((s) => inds.has(s.sw2) && metricVal(s, metric) > 0);
      if (!stocks.length) return { sectors: [], count: 0 };

      const secMap = new Map();
      for (const s of stocks) {
        let sec = secMap.get(s.sw1);
        if (!sec) { sec = { name: s.sw1, stocks: [], sw2Map: new Map() }; secMap.set(s.sw1, sec); }
        sec.stocks.push(s);
        let ind = sec.sw2Map.get(s.sw2);
        if (!ind) { ind = { name: s.sw2, stocks: [] }; sec.sw2Map.set(s.sw2, ind); }
        ind.stocks.push(s);
      }
      const secMeta = new Map(snap.sectors.map((x) => [x.name, x]));
      const indMeta = new Map(snap.industries.map((x) => [x.name, x]));
      const secs = [...secMap.values()]
        .map((sec) => {
          sec.pct = (secMeta.get(sec.name) || { pct: 0 }).pct;
          sec.v = sec.stocks.reduce((sum, s) => sum + Math.max(1, metricVal(s, metric)), 0);
          sec.sw2s = [...sec.sw2Map.values()]
            .map((ind) => {
              ind.stocks.sort((a, b) => metricVal(b, metric) - metricVal(a, metric));
              ind.v = ind.stocks.reduce((sum, s) => sum + Math.max(1, metricVal(s, metric)), 0);
              ind.pct = (indMeta.get(ind.name) || { pct: 0 }).pct;
              return ind;
            })
            .sort((a, b) => b.v - a.v);
          return sec;
        })
        .sort((a, b) => b.v - a.v);

      const secRects = squarify(secs.map((s) => s.v), { x: 0, y: 0, w: W, h: H });
      const sectors = [];
      let count = 0;

      secs.forEach((sec, si) => {
        const r = secRects[si];
        if (!r || r.w < 2 || r.h < 2) return;
        const headH = Math.min(18, Math.max(11, r.h * 0.18));
        const bodyH = Math.max(0, r.h - headH - 1);
        const industries = [];
        if (bodyH >= 4) {
          const indRects = squarify(sec.sw2s.map((i) => i.v), { x: 0, y: 0, w: Math.max(1, r.w), h: bodyH });
          sec.sw2s.forEach((ind, ii) => {
            const ir = indRects[ii];
            if (!ir || ir.w < 0.8 || ir.h < 0.8) return;
            const showHead = ir.h >= 19 && ir.w >= 34;
            const subH = showHead ? 11 : 0;
            const innerW = Math.max(1, ir.w - 1);
            const innerH = Math.max(1, ir.h - 1 - subH);
            const trs = squarify(ind.stocks.map((s) => Math.max(1, metricVal(s, metric))), { x: 0, y: 0, w: innerW, h: innerH });
            const tiles = [];
            ind.stocks.forEach((s, j) => {
              const t = trs[j];
              if (!t || t.w <= 0 || t.h <= 0) return;
              const w = Math.max(1, t.w - 1);
              const hh = Math.max(1, t.h - 1);
              let nmSize = 0;
              let subSize = 0;
              let showSub = false;
              if (w >= 16 && hh >= 11) {
                const nameLen = Math.max(2, String(s.name).length);
                nmSize = Math.min(40, w / (nameLen * 1.22), hh / 2.1);
                if (nmSize < 6.5) nmSize = 0;
                else if (w >= 52 && hh >= 24) { showSub = true; subSize = Math.max(6, Math.min(12, w / 13.5)); }
              }
              tiles.push({
                code: s.code, name: s.name, pct: s.pct,
                x: t.x + 0.5, y: t.y + 0.5, w, h: hh,
                nmSize, showSub, subSize,
              });
              count++;
            });
            industries.push({
              name: ind.name, pct: ind.pct,
              x: ir.x + 0.5, y: ir.y + 0.5,
              w: Math.max(1, ir.w - 1), h: Math.max(1, ir.h - 1),
              showHead, subH, tiles,
            });
          });
        }
        sectors.push({
          name: sec.name, pct: sec.pct, x: r.x, y: r.y, w: r.w, h: r.h,
          headH, industries,
        });
      });
      return { sectors, count };
    }

    const Tile = React.memo(function Tile(props) {
      const { t, hot, located, onEnter, onLeave, onOpen, scale } = props;
      return h('div', {
        className: 'tile' + (hot ? ' hot' : '') + (located ? ' loc' : ''),
        'data-code': t.code,
        style: { left: t.x, top: t.y, width: t.w, height: t.h, background: colorFor(t.pct, scale) },
        title: `${t.name} ${fmtPct(t.pct)}`,
        onMouseEnter: (e) => onEnter(t, e),
        onMouseLeave: onLeave,
        onClick: () => onOpen(t),
      },
        t.nmSize > 0 ? h('span', { className: 'nm', style: { fontSize: t.nmSize.toFixed(1) + 'px' } }, t.name) : null,
        t.showSub ? h('span', { className: 'sub' },
          h('span', { className: 'code', style: { fontSize: t.subSize.toFixed(1) + 'px' } }, t.code),
          h('span', { className: 'pct', style: { fontSize: t.subSize.toFixed(1) + 'px' } }, fmtPct(t.pct)),
        ) : null,
      );
    });

    function openQuote(code, symbol) {
      const prefix = String(symbol || '').slice(0, 2);
      const path = prefix === 'sh' ? 'sh' : prefix === 'bj' ? 'bj' : 'sz';
      try { window.open(`https://quote.eastmoney.com/${path}${code}.html`, '_blank', 'noopener'); } catch { /* noop */ }
    }

    /* 加入 / 移出自选（悬停小卡和点击浮卡共用） */
    function toggleWatchStock(code, name, { db, updateDb, pushToast }) {
      if (db.watch.includes(code)) {
        updateDb((d) => ({ ...d, watch: d.watch.filter((c) => c !== code) }));
        pushToast('已移出自选', name);
      } else if (db.watch.length >= MAX_WATCH) {
        pushToast('自选已满', `最多 ${MAX_WATCH} 只`);
      } else {
        updateDb((d) => ({ ...d, watch: [...d.watch, code] }));
        pushToast('已加入自选', name);
      }
    }

    /* 点击个股弹出的详情浮卡：内容复用自选页的 WatchDetail（报价、分时/K 线、量化研判），
       右上角 ✕、点空白处或按 Esc 关闭，关掉就回到云图。 */
    function StockDetailCard({ code, stock, snap, db, updateDb, pushToast, onKline, onOpenAlerts, onClose, blocked }) {
      const ref = useRef(null);

      useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);

      // K 线弹窗 / 预警抽屉盖在浮卡上面时，Esc 先关它们，浮卡留着
      useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape' && !blocked) onClose(); };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
      }, [blocked, onClose]);

      const ind = stock ? snap.industries.find((i) => i.name === stock.sw2) : null;
      const parent = stock ? snap.sectors.find((i) => i.name === stock.sw1) : null;
      let rank = 0;
      let peerCount = 0;
      if (stock) {
        rank = 1;
        for (const x of snap.stocks) {
          if (x.sw2 !== stock.sw2) continue;
          peerCount++;
          if ((x.nmc || 0) > (stock.nmc || 0)) rank++;
        }
      }
      const inWatch = db.watch.includes(code);

      const actions = stock ? [
        h('button', {
          key: 'watch', type: 'button', className: 'btn sm' + (inWatch ? ' on' : ''),
          onClick: () => toggleWatchStock(code, stock.name, { db, updateDb, pushToast }),
        }, inWatch ? '✓ 已在自选' : '+ 加入自选'),
        h('button', { key: 'alert', type: 'button', className: 'btn sm', onClick: () => onOpenAlerts(code) }, '加预警'),
        h('button', { key: 'k', type: 'button', className: 'btn sm', onClick: () => onKline(code) }, 'K 线弹窗'),
        h('button', {
          key: 'em', type: 'button', className: 'btn sm', title: '在新窗口打开东方财富行情页',
          onClick: () => openQuote(code, stock.symbol),
        }, '东方财富 ↗'),
      ] : null;

      return h('div', {
        className: 'dlayer',
        onMouseDown: (e) => { if (e.target === e.currentTarget) onClose(); },
      },
        h('section', {
          className: 'dcard', ref, tabIndex: -1, role: 'dialog', 'aria-modal': 'true',
          'aria-label': `${stock?.name || code} 详情`,
        },
          h('div', { className: 'dhead' },
            h('div', { className: 'dcrumb' },
              stock ? [
                h('span', { key: 's1' }, stock.sw1),
                h('span', { key: 'p1', className: 'mono ' + signCls(parent?.pct) }, fmtPct(parent?.pct)),
                h('span', { key: 'a', className: 'sep' }, '›'),
                h('b', { key: 's2' }, stock.sw2),
                h('span', { key: 'p2', className: 'mono ' + signCls(ind?.pct) }, fmtPct(ind?.pct)),
                peerCount ? h('span', { key: 'r', className: 'sep' }, '·') : null,
                peerCount ? h('span', { key: 'rk' }, `行业内流通市值第 ${rank} / ${peerCount}`) : null,
              ] : '云图个股详情',
            ),
            h('button', {
              type: 'button', className: 'dclose', title: '关闭（Esc）', 'aria-label': '关闭详情', onClick: onClose,
            }, '✕'),
          ),
          h('div', { className: 'dbody' },
            h(WatchDetail, {
              key: code, stock, code, snap, db, updateDb, pushToast, onKline, onOpenAlerts, actions,
            }),
          ),
        ),
      );
    }

    function StockCard(props) {
      const { code, snap, period = 'day', db, updateDb, pushToast, onKline, onOpenAlerts, onPeer, onCardEnter, onCardLeave } = props;
      const periodWord = period === 'week' ? '本周' : period === 'month' ? '本月' : '';
      const ref = useRef(null);
      const [pos, setPos] = useState(null);
      const s = snap.stocks.find((x) => x.code === code);
      const minute = useMinute(s?.symbol);

      useLayoutEffect(() => {
        const place = (clientX, clientY) => {
          const el = ref.current;
          const w = el?.offsetWidth || 322;
          const h = el?.offsetHeight || 400;
          let left = clientX + 18;
          let top = clientY + 18;
          if (left + w > window.innerWidth - 8) left = clientX - w - 18;
          if (top + h > window.innerHeight - 8) top = clientY - h - 18;
          left = clamp(left, 8, Math.max(8, window.innerWidth - w - 8));
          top = clamp(top, 8, Math.max(8, window.innerHeight - h - 8));
          setPos({ left, top });
        };
        const tile = document.querySelector(`.tile[data-code="${code}"]`);
        const rect = tile?.getBoundingClientRect();
        place(rect ? rect.left + rect.width / 2 : window.innerWidth / 2, rect ? rect.top + rect.height / 2 : 120);

        const onMove = (e) => {
          if (ref.current && ref.current.contains(e.target)) return;
          place(e.clientX, e.clientY);
        };
        window.addEventListener('mousemove', onMove, { passive: true });
        return () => window.removeEventListener('mousemove', onMove);
      }, [code]);

      const spark = useMemo(() => {
        const bars = minute.data?.bars || [];
        if (!bars.length || !s) return null;
        const lastDay = bars[bars.length - 1].day;
        const pts = bars.filter((b) => b.day === lastDay);
        if (!pts.length) return null;
        const base = s.prevClose || pts[0].price;
        let lo = Math.min(base, ...pts.map((p) => p.price));
        let hi = Math.max(base, ...pts.map((p) => p.price));
        if (hi - lo < 1e-6) { hi += 0.01; lo -= 0.01; }
        const W = 298, H = 40, pad = 2;
        const X = (i) => pad + (i / Math.max(1, pts.length - 1)) * (W - pad * 2);
        const Y = (v) => pad + ((hi - v) / (hi - lo)) * (H - pad * 2);
        const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(p.price).toFixed(1)}`).join('');
        const area = `${line}L${X(pts.length - 1).toFixed(1)},${H}L${X(0).toFixed(1)},${H}Z`;
        const last = pts[pts.length - 1].price;
        const color = last >= base ? 'var(--up)' : 'var(--down)';
        return { line, area, color, base, last, baseY: Y(base), lastX: X(pts.length - 1), lastY: Y(last), n: pts.length };
      }, [minute.data, s]);

      if (!s) return null;
      const ind = snap.industries.find((i) => i.name === s.sw2);
      const parent = snap.sectors.find((i) => i.name === s.sw1);
      const peers = snap.stocks.filter((x) => x.sw2 === s.sw2).sort((a, b) => b.nmc - a.nmc);
      const rank = peers.findIndex((x) => x.code === s.code) + 1;
      const peerRows = peers.slice(0, 5);
      const amp = s.high != null && s.low != null && s.prevClose ? ((s.high - s.low) / s.prevClose) * 100 : null;
      const inWatch = db.watch.includes(code);

      const cells = [
        ['成交额', fmtMoney(s.amount)],
        ['换手率', s.turnover == null ? '—' : s.turnover.toFixed(2) + '%'],
        ['量比', s.ratio == null ? '—' : s.ratio.toFixed(2)],
        ['振幅', amp == null ? '—' : amp.toFixed(2) + '%'],
        ['流通市值', fmtMoney(s.nmc)],
        ['总市值', fmtMoney(s.mktcap)],
        ['今开', fmtPrice(s.open)],
        ['昨收', fmtPrice(s.prevClose)],
        ['最高', fmtPrice(s.high)],
        ['最低', fmtPrice(s.low)],
      ];

      return h('aside', {
        id: 'card', ref,
        style: pos ? { left: pos.left, top: pos.top } : { left: 8, top: 8, visibility: 'hidden' },
        onMouseEnter: onCardEnter, onMouseLeave: onCardLeave,
      },
        h('div', { className: 'head' },
          h('div', { className: 'sec-line' },
            h('span', null, s.sw2), h('span', { className: 'sep' }, '·'),
            h('span', null, '行业 ' + fmtPct(ind?.pct)),
            rank ? h('span', { className: 'sep' }, '·') : null,
            rank ? h('span', null, '第 ' + rank) : null,
          ),
          h('div', { className: 'sec-line dim' },
            h('span', null, s.sw1), h('span', { className: 'sep' }, '·'), h('span', null, fmtPct(parent?.pct)),
          ),
          h('div', { className: 'name' }, s.name, h('span', { className: 'code' }, s.code)),
          h('div', { className: 'price-row' },
            h('span', { className: 'price ' + signCls(s.pct) }, fmtPrice(s.price)),
            h('span', { className: 'chg ' + signCls(s.pct) }, (periodWord ? periodWord + ' ' : '') + fmtPct(s.pct)),
            h('span', { className: 'chg ' + signCls(s.pct) },
              s.price == null ? '—'
                : period !== 'day'
                  ? (s.pct == null ? '—' : fmtSigned(s.price - s.price / (1 + s.pct / 100), 3))
                  : (s.prevClose != null ? fmtSigned(s.price - s.prevClose, 3) : '—')),
          ),
        ),
        h('div', { className: 'spark' },
          h('svg', { viewBox: '0 0 298 40', preserveAspectRatio: 'none' },
            spark ? [
              h('path', { key: 'a', d: spark.area, fill: spark.color, opacity: '.13' }),
              h('path', { key: 'l', d: spark.line, fill: 'none', stroke: spark.color, strokeWidth: 1.3 }),
              h('line', { key: 'b', x1: 0, x2: 298, y1: spark.baseY, y2: spark.baseY, stroke: '#5b6574', strokeWidth: 1, strokeDasharray: '2 3' }),
              h('circle', { key: 'c', cx: spark.lastX, cy: spark.lastY, r: 2, fill: spark.color }),
            ] : null,
          ),
          h('div', { className: 'spark-note' },
            spark ? `分时 · 昨收 ${spark.base.toFixed(3)} · ${spark.n} 点`
              : minute.failed ? '分时不可用（接口受限）' : '分时加载中…'),
        ),
        h('div', { className: 'grid' },
          cells.map(([k, v]) => h('div', { className: 'cell', key: k },
            h('div', { className: 'k' }, k),
            h('div', { className: 'v' + (k === '最高' ? ' up' : k === '最低' ? ' down' : '') }, v),
          )),
        ),
        peerRows.length ? h('div', { className: 'peers' },
          h('div', { className: 'pt' }, '同行业 · 按流通市值'),
          peerRows.map((p) => h('div', {
            className: 'prow', key: p.code,
            onClick: () => onPeer(p.code),
          },
            h('span', { className: 'pn' }, p.name),
            h('span', { className: 'pc' }, p.code),
            h('span', { className: 'pp ' + signCls(p.pct) }, fmtPct(p.pct)),
          )),
        ) : null,
        h('div', { className: 'actions' },
          h('button', {
            className: 'btn sm',
            onClick: () => toggleWatchStock(code, s.name, { db, updateDb, pushToast }),
          }, inWatch ? '✓ 已在自选' : '+ 自选'),
          h('button', { className: 'btn sm', onClick: () => onOpenAlerts(code) }, '预警'),
          h('button', { className: 'btn sm', onClick: () => onKline(code) }, 'K 线'),
        ),
      );
    }

    function IndustryPanel({ snap, inds, setInds, onClose }) {
      const [q, setQ] = useState('');
      const list = useMemo(() => {
        if (!snap) return [];
        const needle = q.trim().toLowerCase();
        return snap.industries
          .filter((i) => !needle || i.name.toLowerCase().includes(needle) || String(i.sw1 || '').toLowerCase().includes(needle))
          .slice()
          .sort((a, b) => String(a.sw1).localeCompare(String(b.sw1), 'zh') || a.name.localeCompare(b.name, 'zh'));
      }, [snap, q]);

      return h('div', { className: 'dropdown', id: 'indDrop', onClick: (e) => e.stopPropagation() },
        h('div', { className: 'drop-head' },
          h('span', null, `申万二级 · 多选`),
          h('span', null,
            h('button', { onClick: () => setInds(new Set(snap?.industries.map((i) => i.name) || [])) }, '全选'),
            h('button', { onClick: () => setInds(new Set()) }, '清空'),
          ),
        ),
        h('input', {
          className: 'input drop-search', value: q, placeholder: '搜索二级行业 / 一级', autoComplete: 'off',
          onChange: (e) => setQ(e.target.value),
        }),
        h('div', { className: 'drop-list' },
          list.map((i) => h('label', { className: 'inditem', key: i.name },
            h('input', {
              type: 'checkbox', checked: inds.has(i.name),
              onChange: (e) => {
                const next = new Set(inds);
                if (e.target.checked) next.add(i.name); else next.delete(i.name);
                setInds(next);
              },
            }),
            h('span', null, h('i', { className: 'sw1' }, i.sw1), i.name),
            h('em', { className: signCls(i.pct) }, fmtPct(i.pct)),
          )),
          list.length ? null : h('div', { className: 'empty sm', style: { gridColumn: '1 / -1' } }, '没有匹配的行业'),
        ),
      );
    }

    function MapView(props) {
      const { snap, daySnap, period = 'day', periodState = null, db, updateDb, inds, setInds, metric, pushToast, onKline, onOpenAlerts, locate, onLocate, active = true, overlayOpen = false } = props;
      const periodWord = period === 'week' ? '本周' : period === 'month' ? '本月' : '';
      const pctScale = period === 'week' ? 10 : period === 'month' ? 20 : 5;
      const detailSnap = daySnap || snap;
      const [mapRef, size] = useElementSize();
      const [hover, setHover] = useState(null);
      const [detail, setDetail] = useState(null); // 点击个股后打开详情浮卡的股票代码
      const [hint, setHint] = useState('');
      const [search, setSearch] = useState('');
      const [searchPicked, setSearchPicked] = useState('');
      const hideTimer = useRef(null);
      const watchSet = useMemo(() => new Set(db.watch), [db.watch]);
      const pickedStock = searchPicked ? (snap?.stocks || []).find((s) => s.code === searchPicked) : null;

      const layout = useMemo(() => buildMapLayout(snap, inds, metric, size.w, size.h), [snap, inds, metric, size.w, size.h]);

      const hoveredStock = hover?.kind === 'stock' ? snap?.stocks.find((s) => s.code === hover.code) : null;
      const hoveredSw2 = hover?.kind === 'sw2' ? hover.name : hoveredStock?.sw2 || null;
      const hoveredSw1 = hover?.kind === 'sw1' ? hover.name : hoveredStock?.sw1 || (hoveredSw2 ? snap?.industries.find((i) => i.name === hoveredSw2)?.sw1 : null);

      const clearHide = () => { if (hideTimer.current) { clearTimeout(hideTimer.current); hideTimer.current = null; } };
      const scheduleHide = () => {
        clearHide();
        hideTimer.current = setTimeout(() => setHover(null), 200);
      };

      const detailStock = detail && detailSnap ? detailSnap.stocks.find((s) => s.code === detail) : null;

      // 关闭浮卡后，鼠标停在原地时浏览器会补发一次 mouseenter，会让正下方不相干的股票弹出小卡；
      // 所以关闭时记下鼠标位置，直到鼠标真的移动（≥6px）之前不响应悬停。
      const lastMouse = useRef({ x: -100, y: -100 });
      const quiet = useRef(null);

      const onEnter = useCallback((t) => {
        if (quiet.current) return;
        clearHide();
        setHover({ kind: 'stock', code: t.code });
      }, []);
      const onLeave = useCallback(() => { scheduleHide(); }, []);
      // 点击个股：收起跟随鼠标的小卡，打开详情浮卡（原来的「跳东方财富」挪进了浮卡的按钮里）
      const onOpen = useCallback((t) => { quiet.current = null; clearHide(); setHover(null); setDetail(t.code); }, []);
      const closeDetail = useCallback(() => { quiet.current = { ...lastMouse.current }; setDetail(null); }, []);
      const onMapMove = (e) => {
        lastMouse.current = { x: e.clientX, y: e.clientY };
        const q0 = quiet.current;
        if (!q0 || Math.hypot(e.clientX - q0.x, e.clientY - q0.y) < 6) return;
        quiet.current = null;
        const code = e.target.closest ? e.target.closest('.tile')?.dataset.code : null;
        if (code) { clearHide(); setHover({ kind: 'stock', code }); }
      };

      // 切到别的页签就关掉浮卡，回来时看到的是干净的云图
      useEffect(() => { if (!active) setDetail(null); }, [active]);

      const lastLocate = useRef(null);
      useEffect(() => {
        if (!locate || lastLocate.current === locate || !layout.count) return;
        const t = layout.sectors.flatMap((x) => x.industries).flatMap((x) => x.tiles).find((x) => x.code === locate.code);
        if (!t) return;
        clearHide();
        setHover({ kind: 'stock', code: t.code });
        lastLocate.current = locate;
      }, [locate, layout]);

      const onSearchQuery = (text) => {
        setSearch(text);
        setSearchPicked('');
      };
      const onSearchPick = (st) => {
        setSearch(`${st.name} ${st.code}`);
        setSearchPicked(st.code);
        if (inds && !inds.has(st.sw2)) {
          const next = new Set(inds);
          next.add(st.sw2);
          setInds(next);
        }
        if (onLocate) onLocate(st.code);
      };

      useEffect(() => {
        if (!layout.count && inds && inds.size) setHint('当前行业筛选下没有可展示的股票');
        else setHint('');
      }, [layout.count, inds]);

      const stats = snap?.meta || {};
      const info = snap ? [
        h('span', { className: 'i', key: 'i' }, 'ⓘ'),
        h('span', { key: 'txt', id: 'infoText' },
          periodWord ? h('span', { key: 'pd', className: 'pd-period' },
            periodWord, periodState?.since ? `（${periodState.since.slice(5)} 收盘起）` : '', ' · ') : null,
          h('b', null, stats.universe), ' 只 A 股 · ',
          h('b', null, stats.sectorCount), ' 一级 / ', h('b', null, stats.industryCount), ' 二级 · ',
          '覆盖流通市值 ', h('b', null, stats.coverage == null ? '—' : (stats.coverage * 100).toFixed(1) + '%'), ' · ',
          '加权 ', h('b', { className: signCls(stats.weightedPct) }, fmtPct(stats.weightedPct)), ' · ',
          '涨 ', h('b', { className: 'up' }, stats.sample?.up ?? '—'),
          ' / 跌 ', h('b', { className: 'down' }, stats.sample?.down ?? '—'),
          ' / 平 ', h('b', null, stats.sample?.flat ?? '—'),
          stats.tickTime ? ` · ${stats.tickTime}` : '',
          stats.live === false ? ' · 缓存' : '',
        ),
      ] : [h('span', { key: 'load', className: 'i' }, '加载快照…')];

      return h('main', { id: 'mapView' },
        h('div', { id: 'info' },
          ...info,
          h('div', { id: 'infoRight' },
            snap ? h('div', { className: 'map-search' },
              h('span', { className: 'map-search-icon', 'aria-hidden': true },
                h('svg', { viewBox: '0 0 24 24', width: 12, height: 12, fill: 'none', stroke: 'currentColor', strokeWidth: 2 },
                  h('circle', { cx: 11, cy: 11, r: 7 }),
                  h('path', { d: 'M20 20l-3.6-3.6' }),
                ),
              ),
              h(StockPicker, {
                inputId: 'mapStockSearch', stocks: snap?.stocks, query: search, selected: pickedStock, held: watchSet,
                onQuery: onSearchQuery, onPick: onSearchPick,
                placeholder: '搜索股票名称或代码', tagLabel: '已自选',
              }),
            ) : null,
            h('div', { id: 'legend' },
              h('span', null, `-${pctScale}%`),
              h('i', {
                className: 'track',
                style: { background: 'linear-gradient(90deg,rgb(50,204,90),rgb(43,150,80),rgb(66,67,85),rgb(199,62,67),rgb(246,52,56))' },
              }),
              h('span', null, `+${pctScale}%`),
            ),
          ),
        ),
        h('div', { id: 'map', ref: mapRef, onMouseLeave: scheduleHide, onMouseMove: onMapMove },
          layout.sectors.map((sec) => {
            const secCls = 'sector' + (hoveredSw1 === sec.name && hover?.kind === 'sw1' ? ' ih' : '') + (hoveredSw1 === sec.name && (hover?.kind === 'stock' || hover?.kind === 'sw2') ? ' hdr-sh' : '');
            return h('section', {
              key: sec.name, className: secCls, 'data-sw1': sec.name,
              style: { left: sec.x, top: sec.y, width: sec.w, height: sec.h },
            },
              h('div', {
                className: 'sec-head', style: { height: sec.headH },
                onMouseEnter: () => { if (quiet.current) return; clearHide(); setHover({ kind: 'sw1', name: sec.name }); },
              },
                h('span', { className: 'nm' }, sec.name),
                h('span', { className: 'pct ' + signCls(sec.pct) }, fmtPct(sec.pct)),
              ),
              h('div', { className: 'sec-body', style: { top: sec.headH } },
                sec.industries.map((ind) => {
                  const indCls = 'industry' + (hoveredSw2 === ind.name && hover?.kind === 'sw2' ? ' ih' : '') + (hoveredSw2 === ind.name && hover?.kind === 'stock' ? ' sh' : '');
                  return h('div', {
                    key: ind.name, className: indCls, 'data-sw2': ind.name,
                    style: { left: ind.x, top: ind.y, width: ind.w, height: ind.h },
                  },
                    ind.showHead ? h('div', {
                      className: 'ind-head' + (ind.w < 72 ? ' narrow' : ''), style: { height: ind.subH },
                      onMouseEnter: () => { if (quiet.current) return; clearHide(); setHover({ kind: 'sw2', name: ind.name }); },
                    },
                      h('span', { className: 'nm' }, ind.name),
                      h('span', { className: 'pct ' + signCls(ind.pct) }, fmtPct(ind.pct)),
                    ) : null,
                    h('div', { className: 'ind-body', style: { top: ind.subH } },
                      ind.tiles.map((t) => h(Tile, {
                        key: t.code, t, hot: (hover?.kind === 'stock' && hover.code === t.code) || detail === t.code,
                        located: locate?.code === t.code,
                        onEnter, onLeave, onOpen, scale: pctScale,
                      })),
                    ),
                  );
                }),
              ),
            );
          }),
          hint ? h('div', { id: 'mapHint' }, hint) : null,
          layout.count ? null : h('div', { id: 'mapHint' }, !snap ? '加载快照…' : '没有可展示的股票'),
          period !== 'day' && periodState && !periodState.ready ? h('div', { id: 'periodMask' },
            h('div', { className: 'pm-card' },
              periodState.error ? [
                h('strong', { key: 't' }, `${periodWord}涨跌幅加载失败`),
                h('div', { key: 'e', className: 'pm-sub' }, periodState.error),
                h('button', { key: 'r', className: 'btn sm', onClick: periodState.retry }, '重试'),
              ] : [
                h('strong', { key: 't' }, `正在加载${periodWord}涨跌幅…`),
                h('div', { key: 's', className: 'pm-sub' },
                  periodState.total ? `${periodState.done} / ${periodState.total} 只` : '正在准备…'),
              ],
            ),
          ) : null,
          detail && snap ? h(StockDetailCard, {
            key: detail, code: detail, stock: detailStock, snap: detailSnap, db, updateDb, pushToast, onKline, onOpenAlerts,
            onClose: closeDetail, blocked: overlayOpen,
          }) : null,
        ),
        hoveredStock && !detail ? h(StockCard, {
          key: hoveredStock.code,
          code: hoveredStock.code,
          snap, period, db, updateDb, pushToast, onKline, onOpenAlerts,
          onPeer: (c) => setHover({ kind: 'stock', code: c }),
          onCardEnter: clearHide,
          onCardLeave: scheduleHide,
        }) : null,
      );
    }
