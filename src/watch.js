    /* --------------------------------------------------------- 自选 */

    function sliceMinuteDays(bars, days) {
      if (!bars.length) return [];
      const dates = [];
      for (const b of bars) if (!dates.includes(b.day)) dates.push(b.day);
      const keep = new Set(dates.slice(-days));
      return bars.filter((b) => keep.has(b.day));
    }

    function WatchCard({ code, stock, active, onSelect, onRemove, dragProps }) {
      const k = useKline(stock?.symbol, 'day', 30);
      const closes = k.bars.slice(-30).map((b) => b.c);
      let spark = null;
      if (closes.length >= 2) {
        let lo = Math.min(...closes);
        let hi = Math.max(...closes);
        if (hi - lo < 1e-9) { hi += 0.01; lo -= 0.01; }
        const W = 300, H = 30, pad = 2;
        const X = (i) => pad + (i / Math.max(1, closes.length - 1)) * (W - pad * 2);
        const Y = (v) => pad + ((hi - v) / (hi - lo)) * (H - pad * 2);
        const line = closes.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join('');
        const area = `${line}L${X(closes.length - 1).toFixed(1)},${H}L${X(0).toFixed(1)},${H}Z`;
        const color = (stock?.pct ?? 0) >= 0 ? 'var(--up)' : 'var(--down)';
        spark = h('svg', { className: 'wl-spark', viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none' },
          h('path', { d: area, fill: color, opacity: '.12' }),
          h('path', { d: line, fill: 'none', stroke: color, strokeWidth: 1.2 }),
        );
      } else {
        spark = h('div', { className: 'wl-spark-empty' });
      }
      const name = stock?.name || code;
      const pct = stock?.pct;
      const sub = `${codeMarket(stock)} ${code}${stock?.sw2 ? ` · ${stock.sw2}` : ''}`;
      return h('div', {
        className: 'wl-card' + (active ? ' on' : '') + (dragProps?.marker ? ` wl-drop-${dragProps.marker}` : ''),
        'data-code': code,
        draggable: Boolean(dragProps),
        onDragStart: dragProps?.onDragStart,
        onDragEnd: dragProps?.onDragEnd,
      },
        h('button', {
          type: 'button', className: 'wl-card-main', title: `${name} · 按住拖动排序`,
          onClick: () => onSelect(code),
        },
          h('div', { className: 'wl-card-top' },
            h('span', { className: 'wl-card-name' }, name),
            h('span', { className: 'wl-card-chg ' + signCls(pct) }, fmtPct(pct)),
          ),
          h('div', { className: 'wl-card-sub' }, sub),
          h('div', { className: 'wl-card-row' },
            h('span', { className: 'wl-card-price ' + signCls(pct) }, fmtPrice(stock?.price)),
            h('span', { className: 'wl-card-meta' },
              `成交量 ${fmtVolHands(stock?.volume)} · 市盈率 ${stock?.pe == null ? '—' : stock.pe.toFixed(2)}`),
          ),
          spark,
        ),
        h('button', { type: 'button', className: 'wl-del', title: `移除 ${name}`, onClick: () => onRemove(code) }, '×'),
      );
    }

    /* actions：调用方想换掉头部那排操作按钮时传入（云图浮卡里不需要「在云图定位」）；不传就是自选页的默认三个 */
    function WatchDetail({ stock, code, snap, db, updateDb, pushToast, onLocate, onKline, onOpenAlerts, actions }) {
      const symbol = stock?.symbol;
      const daily = useKline(symbol, 'day', 320);
      const analysis = useMemo(
        () => (daily.bars.length ? analyzeWatch(stock, daily.bars) : null),
        [stock, daily.bars],
      );
      const [mode, setMode] = useState('minute');
      const [days, setDays] = useState(1);
      const [period, setPeriod] = useState('day');
      const [count, setCount] = useState(60);
      const [end, setEnd] = useState(0);
      const [hover, setHover] = useState(null);
      const minute = useMinute(symbol);
      const kline = useKline(symbol, period, period === 'day' ? 320 : period === 'week' ? 200 : 120);

      const minuteBars = useMemo(() => sliceMinuteDays(minute.data?.bars || [], days), [minute.data, days]);

      useEffect(() => { setHover(null); }, [mode, days, period, code]);
      useEffect(() => {
        if (kline.bars.length) {
          setEnd(kline.bars.length);
          setCount(period === 'day' ? 60 : period === 'week' ? 50 : 40);
        }
      }, [kline.bars, period]);

      if (!stock) {
        return h('div', { className: 'wd-empty' },
          h('strong', null, '行情不可用'),
          h('p', null, '该代码不在当前快照覆盖范围。'),
        );
      }

      const total = kline.bars.length;
      const cnt = total ? Math.min(count || 60, total) : 0;
      const e = total ? clamp(end || total, cnt || 1, total) : 0;
      const start = total ? Math.max(0, e - cnt) : 0;
      const visible = total ? kline.bars.slice(start, e) : [];

      const chg = stock.price != null && stock.prevClose != null ? stock.price - stock.prevClose : null;
      const trend = analysis?.trend || 'range';
      const scoreCls = watchScoreTone(analysis?.score);
      const base = stock.prevClose || minuteBars[0]?.price || 0;

      const mIdx = minuteBars.length
        ? (hover != null && mode === 'minute' ? clamp(hover, 0, minuteBars.length - 1) : minuteBars.length - 1)
        : -1;
      const mb = mIdx >= 0 ? minuteBars[mIdx] : null;
      const mbPct = mb && base ? (mb.price / base - 1) * 100 : null;

      const stats = [
        ['今开', fmtPrice(stock.open)],
        ['最高', fmtPrice(stock.high)],
        ['最低', fmtPrice(stock.low)],
        ['昨收', fmtPrice(stock.prevClose)],
        ['成交量', fmtVolHands(stock.volume)],
        ['成交额', fmtMoney(stock.amount)],
        ['换手', stock.turnover == null ? '—' : stock.turnover.toFixed(2) + '%'],
        ['量比', stock.ratio == null ? '—' : stock.ratio.toFixed(2)],
      ];

      const metrics = analysis ? [
        ['RSI(14)', analysis.rsi14 == null ? '—' : analysis.rsi14.toFixed(2),
          analysis.rsi14 != null && analysis.rsi14 >= 70 ? 'up' : analysis.rsi14 != null && analysis.rsi14 <= 30 ? 'down' : ''],
        ['MACD 柱', analysis.macd?.hist == null ? '—' : analysis.macd.hist.toFixed(4), signCls(analysis.macd?.hist)],
        ['20日年化波动', analysis.volatility20 == null ? '—' : analysis.volatility20.toFixed(2) + '%', ''],
        ['ATR(14)', analysis.atr14 == null ? '—' : analysis.atr14.toFixed(2), ''],
        ['20日涨跌', fmtPct(analysis.return20), signCls(analysis.return20)],
        ['60日涨跌', fmtPct(analysis.return60), signCls(analysis.return60)],
        ['量比', analysis.volumeRatio == null ? '—' : analysis.volumeRatio.toFixed(2), ''],
        ['样本', `${analysis.bars} 根`, ''],
      ] : [];

      const signals = analysis
        ? analysis.signals.slice(0, 8).map((c) => {
          const meta = WATCH_SIGNAL[c];
          return meta ? h('span', { className: 'wd-signal ' + meta[1], key: c }, meta[0]) : null;
        })
        : [];

      const rangeText = visible.length
        ? `${visible[0].d} ~ ${visible[visible.length - 1].d} · ${visible.length} 根`
        : daily.loading || kline.loading ? '加载中…' : (kline.failed ? 'K 线加载失败' : '暂无数据');

      return h('section', { className: 'wd-detail' },
        h('div', { className: 'wd-head' },
          h('div', null,
            h('div', { className: 'wd-name-row' },
              h('h1', { className: 'wd-title' }, stock.name),
              h('span', { className: 'wd-code' }, `${codeMarket(stock)} ${stock.code}`),
              analysis ? h('span', { className: 'wd-trend ' + watchTrendTone(trend) }, WATCH_TREND_LABEL[trend]) : null,
            ),
            h('div', { className: 'wd-price-row' },
              h('span', { className: 'wd-price ' + signCls(stock.pct) }, fmtPrice(stock.price)),
              h('span', { className: 'wd-change ' + signCls(stock.pct) }, `${chg == null ? '—' : fmtSigned(chg, 3)} ${fmtPct(stock.pct)}`),
            ),
            h('div', { className: 'wd-asof' }, `最新交易日 ${analysis?.lastDate || '—'} · 行情时间 ${fmtQuoteTs(stock.ts)}`),
            h('div', { style: { display: 'flex', gap: 8, marginTop: 6 } },
              actions || [
                h('button', { key: 'loc', type: 'button', className: 'wd-locate', onClick: () => onLocate(stock.code) }, '在云图定位'),
                h('button', { key: 'alert', type: 'button', className: 'wd-locate', onClick: () => onOpenAlerts(stock.code) }, '加预警'),
                h('button', { key: 'k', type: 'button', className: 'wd-locate', onClick: () => onKline(stock.code) }, 'K 线弹窗'),
              ],
            ),
          ),
          h('div', { className: 'wd-side-stats' },
            h('div', { className: 'wd-side' },
              h('span', null, '20日'),
              h('strong', { className: signCls(analysis?.return20) }, fmtPct(analysis?.return20)),
            ),
            h('div', { className: 'wd-side' },
              h('span', null, '60日'),
              h('strong', { className: signCls(analysis?.return60) }, fmtPct(analysis?.return60)),
            ),
            h('div', { className: 'wd-side' },
              h('span', null, '量化评分'),
              h('strong', { className: scoreCls }, analysis ? analysis.score : '—'),
            ),
          ),
        ),
        h('div', { className: 'wd-stats' },
          stats.map(([k, v]) => h('div', { className: 'wd-stat', key: k }, h('span', null, k), h('strong', null, v))),
        ),
        h('div', { className: 'wd-meta' },
          h('span', null, '市盈率 ', h('b', null, stock.pe == null ? '—' : stock.pe.toFixed(2))),
          h('span', null, '市净率 ', h('b', null, stock.pb == null ? '—' : stock.pb.toFixed(2))),
          h('span', null, '总市值 ', h('b', null, fmtMoney(stock.mktcap))),
          h('span', null, '流通市值 ', h('b', null, fmtMoney(stock.nmc))),
          h('span', null, '行情时间 ', h('b', null, fmtQuoteTs(stock.ts))),
        ),
        h('div', { className: 'wd-chart-card' },
          h('div', { className: 'wd-chart-top' },
            h('div', { className: 'wd-periods' },
              [['minute', '分时'], ['kline', 'K线']].map(([k, l]) => h('button', {
                key: k, type: 'button', className: mode === k ? 'on' : '',
                onClick: () => setMode(k),
              }, l)),
            ),
            h('div', { className: 'wd-periods' },
              mode === 'minute'
                ? [1, 3, 5].map((d) => h('button', {
                  key: d, type: 'button', className: days === d ? 'on' : '',
                  onClick: () => setDays(d),
                }, `${d}日`))
                : [['day', '日线'], ['week', '周线'], ['month', '月线']].map(([k, l]) => h('button', {
                  key: k, type: 'button', className: period === k ? 'on' : '',
                  onClick: () => setPeriod(k),
                }, l)),
            ),
          ),
          mode === 'minute' ? h('div', null,
            h('div', { className: 'wd-chart-head' },
              h('span', { className: 'wd-chart-title ' + signCls(stock.pct) }, `分时（${days}日）`),
              h('span', { className: 'wd-minute-head' },
                mb ? [
                  h('span', { className: 'mh-time', key: 't' }, `${mb.t.slice(5, 10)} ${mb.time}`),
                  h('span', { className: 'mh-price ' + signCls(mbPct), key: 'p' }, mb.price.toFixed(3)),
                  h('span', { className: 'mh-pct ' + signCls(mbPct), key: 'c' }, fmtPct(mbPct)),
                  h('span', { className: 'mh-avg', key: 'a' }, '均 ', h('b', null, mb.avg.toFixed(3))),
                ] : h('span', { className: 'mh-time' },
                  minute.failed ? '分时数据加载失败' : minute.loading ? '加载中…' : '暂无分时数据'),
              ),
              h('span', { className: 'wd-source' }, '新浪 1 分钟'),
            ),
            h('div', { className: 'wd-minute-legend' },
              mb ? [
                h('span', { className: 'ml-price', key: 'p' },
                  h('i', { style: { background: mbPct >= 0 ? 'var(--up)' : 'var(--down)' } }),
                  '价格 ', h('b', { className: signCls(mbPct) }, mb.price.toFixed(3))),
                h('span', { className: 'ml-avg', key: 'a' }, h('i', null), '均价 ', h('b', null, mb.avg.toFixed(3))),
                h('span', { className: 'ml-time', key: 't' }, `← ${mb.t.slice(5, 10)} ${mb.time}`),
              ] : null,
            ),
            h(WatchMinuteChart, {
              bars: minuteBars, base: base || 1, hover, setHover,
              linePct: stock.pct != null ? stock.pct : null,
            }),
          ) : h('div', null,
            h('div', { className: 'wd-chart-head' },
              h('span', { className: 'wd-chart-title' }, '价格走势'),
              h('div', { className: 'wd-legend' },
                h('span', null, h('i', { style: { background: 'var(--up)' } }), '涨'),
                h('span', null, h('i', { style: { background: 'var(--down)' } }), '跌'),
                h('span', null, h('i', { style: { background: '#f5a623' } }), 'MA5'),
                h('span', null, h('i', { style: { background: '#d7dde8' } }), 'MA20'),
              ),
              h('span', { className: 'wd-source' }, '腾讯前复权'),
            ),
            h('div', { className: 'wd-toolbar' },
              h('div', { className: 'wd-nav' },
                h('button', { type: 'button', disabled: start <= 0, onClick: () => setEnd((v) => Math.max(cnt, (v || total) - Math.max(10, Math.round(cnt / 4)))) }, '‹'),
                h('button', { type: 'button', disabled: e >= total, onClick: () => setEnd((v) => Math.min(total, (v || total) + Math.max(10, Math.round(cnt / 4)))) }, '›'),
                h('span', { className: 'range' }, rangeText),
              ),
              h('div', { className: 'wd-zoom' },
                h('button', { type: 'button', onClick: () => setCount((c) => Math.max(20, Math.round(c / 1.25))) }, '−'),
                h('button', { type: 'button', onClick: () => setCount((c) => Math.min(200, Math.round(c * 1.25))) }, '+'),
              ),
            ),
            h(WatchKlineChart, {
              bars: kline.bars, start, end: e, hover: mode === 'kline' ? hover : null, setHover,
            }),
          ),
        ),
        analysis ? h('div', { className: 'wd-grid2' },
          h('div', { className: 'wd-box' },
            h('div', { className: 'wd-box-head' },
              h('h3', { className: 'wd-box-title' }, '走势与后续研判'),
              h('span', { className: 'wd-trend ' + watchTrendTone(trend) }, WATCH_TREND_LABEL[trend]),
            ),
            h('p', { className: 'wd-summary' }, WATCH_SUMMARY[trend]),
            h('div', { className: 'wd-score-row' },
              h('span', { className: 'wd-score ' + scoreCls }, analysis.score, h('small', null, '分')),
              h('span', { className: 'wd-bias ' + scoreCls }, watchBiasLabel(analysis.bias)),
            ),
            h('div', { className: 'wd-meter' }, h('i', { style: { left: clamp(analysis.score, 0, 100) + '%' } })),
            h('div', { className: 'wd-meter-labels' }, h('span', null, '偏空'), h('span', null, '偏多')),
            h('div', { className: 'wd-metrics' },
              metrics.map(([k, v, tone]) => h('div', { className: 'wd-metric', key: k },
                h('span', null, k), h('strong', { className: tone }, v))),
            ),
          ),
          h('div', { className: 'wd-box' },
            h('div', { className: 'wd-box-head' }, h('h3', { className: 'wd-box-title' }, '关键信号')),
            h('div', { className: 'wd-signals' }, signals.length ? signals : h('span', { className: 'wd-signal' }, '暂无')),
            h('div', { className: 'wd-levels' },
              h('div', { className: 'wd-level' },
                h('span', null, '支撑位'), h('strong', null, fmtLevel(analysis.levels.support1))),
              h('div', { className: 'wd-level' },
                h('span', null, '压力位'), h('strong', null, fmtLevel(analysis.levels.resistance1))),
            ),
            h('p', { className: 'wd-scenario' }, watchScenario(analysis)),
            h('p', { className: 'wd-risk' }, '以上为基于历史价格与成交量的量化统计，不构成投资建议。市场有风险，决策需谨慎。'),
          ),
        ) : h('div', { className: 'wd-loading' }, daily.failed ? 'K 线加载失败（接口受限）' : '正在获取日线数据…'),
      );
    }

    function WatchView({ snap, db, updateDb, pushToast, onLocate, onKline, onOpenAlerts, locateCode }) {
      const [sel, setSel] = useState(null);
      const [input, setInput] = useState('');
      const [pickedCode, setPickedCode] = useState('');
      const [err, setErr] = useState('');
      const byCode = useMemo(() => new Map((snap?.stocks || []).map((s) => [s.code, s])), [snap]);
      const watchSet = useMemo(() => new Set(db.watch), [db.watch]);
      const pickedStock = pickedCode ? byCode.get(pickedCode) : null;
      const dragPreviewRef = useRef(null);
      const dropCommitted = useRef(false);
      const dragStateRef = useRef(null);
      const [dragState, setDragState] = useState(null);

      useEffect(() => {
        if (sel && db.watch.includes(sel)) return;
        setSel(db.watch[0] || null);
      }, [db.watch, sel]);

      useEffect(() => {
        if (locateCode && db.watch.includes(locateCode)) setSel(locateCode);
      }, [locateCode, db.watch]);

      const addCodes = (text) => {
        setErr('');
        if (!snap) { setErr('快照还没加载完成'); return; }
        const raw = String(text || '').toUpperCase().split(/[\s,;，；]+/).filter(Boolean);
        const codes = [];
        for (const part of raw) {
          const m = part.match(/(\d{6})/);
          if (m && !codes.includes(m[1])) codes.push(m[1]);
        }
        if (!codes.length) { setErr('请在下拉里选一只股票，或输入 6 位 A 股代码'); return; }
        const unknown = codes.filter((c) => !byCode.has(c));
        const dup = codes.filter((c) => db.watch.includes(c));
        const fresh = codes.filter((c) => byCode.has(c) && !db.watch.includes(c));
        if (db.watch.length + fresh.length > MAX_WATCH) {
          setErr(`最多 ${MAX_WATCH} 只，当前 ${db.watch.length} 只`);
          return;
        }
        if (fresh.length) {
          updateDb((d) => ({ ...d, watch: [...d.watch, ...fresh] }));
          setSel(fresh[0]);
          setInput('');
          setPickedCode('');
          pushToast('已加入自选', fresh.map((c) => byCode.get(c)?.name || c).join('、'));
        }
        const notes = [];
        if (unknown.length) notes.push(`未识别：${unknown.join(' ')}`);
        if (dup.length) notes.push(`已在自选：${dup.join(' ')}`);
        if (notes.length) setErr(notes.join('；'));
      };

      const remove = (code) => {
        updateDb((d) => ({ ...d, watch: d.watch.filter((c) => c !== code) }));
        pushToast('已移出自选', byCode.get(code)?.name || code);
      };

      /* 自选排序：用浏览器原生 HTML5 拖拽，照搬 DSH 侧栏会话栏的交互——
         拖起时是跟手的卡片副本，落到某张卡片上半/下半就在其前面/后面画
         蓝色小箭头 + 2px 插入线；松手后把新顺序写回 db.watch（Host 持久化）。 */
      const clearDragPreview = () => {
        const image = dragPreviewRef.current;
        dragPreviewRef.current = null;
        if (image) image.remove();
      };

      const startDragPreview = (e, rowEl) => {
        clearDragPreview();
        const rect = rowEl.getBoundingClientRect();
        const style = getComputedStyle(rowEl);
        /* 复制下来的 font 简写会把行高固化成 18.85px；克隆里的 9.5px 小字
           会因此继承错行高、把整张卡片撑高裁掉底部。把行高还原成无单位的
           比例交给子元素自己算（和原卡片继承 1.45 时的结果一致）。 */
        const lineHeight = parseFloat(style.lineHeight) / parseFloat(style.fontSize);
        const copy = rowEl.cloneNode(true);
        copy.removeAttribute('data-code');
        copy.tabIndex = -1;
        for (const control of copy.querySelectorAll('button, a[href], input, select, textarea, [tabindex], [contenteditable]')) {
          control.tabIndex = -1;
        }
        copy.style.color = style.color;
        const image = document.createElement('div');
        image.className = 'sf-app wl-drag-preview';
        image.inert = true;
        image.setAttribute('aria-hidden', 'true');
        Object.assign(image.style, {
          left: `${-rect.width}px`,
          width: `${rect.width}px`,
          height: `${rect.height}px`,
          font: style.font,
          lineHeight: Number.isFinite(lineHeight) && lineHeight > 0 ? String(lineHeight) : 'normal',
          background: style.backgroundColor,
        });
        image.append(copy);
        document.body.append(image);
        dragPreviewRef.current = image;
        try {
          e.dataTransfer.setDragImage(image, e.clientX - rect.left, e.clientY - rect.top);
        } catch {
          image.remove();
          dragPreviewRef.current = null;
        }
      };

      const reorderWatch = (watch, code, over) => {
        const from = watch.indexOf(code);
        if (from < 0 || !over) return null;
        const target = watch.indexOf(over.code);
        if (target < 0 || target === from) return null;
        const rest = watch.filter((c) => c !== code);
        rest.splice(rest.indexOf(over.code) + (over.half === 'after' ? 1 : 0), 0, code);
        return rest.every((c, i) => c === watch[i]) ? null : rest;
      };

      const commitWatchDrag = (activeDrag, over) => {
        if (dropCommitted.current) return;
        dropCommitted.current = true;
        dragStateRef.current = null;
        setDragState(null);
        updateDb((d) => {
          const next = reorderWatch(d.watch, activeDrag.code, over);
          return next ? { ...d, watch: next } : d;
        });
      };

      /* 落点只用指针坐标算，和 dragover 的 target 无关：
         卡片上半 → 这张卡的 before；卡片下半 → 下一张卡的 before（最后一张才 after）。
         卡间的 8px 缝归到下一张卡的 before，所以同一道插入槽永远只有一张卡、
         只有一个 before 表示，不会再在上一张的 after / 下一张的 before 之间跳。 */
      const dropTargetAt = (clientX, clientY) => {
        const list = document.querySelector('#watchView .wl-list');
        if (!list) return null;
        const lr = list.getBoundingClientRect();
        if (clientX < lr.left || clientX > lr.right || clientY < lr.top || clientY > lr.bottom) return null;
        const cards = Array.from(list.querySelectorAll(':scope > .wl-card'));
        for (const el of cards) {
          const r = el.getBoundingClientRect();
          if (clientY <= r.top + r.height / 2) return { code: el.dataset.code, half: 'before' };
        }
        if (cards.length) return { code: cards[cards.length - 1].dataset.code, half: 'after' };
        return null;
      };

      const setDropTarget = (code, half) => {
        setDragState((d) => {
          if (!d) return d;
          if (d.over && d.over.code === code && d.over.half === half) return d;
          const next = { ...d, over: { code, half } };
          dragStateRef.current = next;
          return next;
        });
      };

      const startCardDrag = (e, code) => {
        dropCommitted.current = false;
        e.dataTransfer.effectAllowed = 'copyMove';
        e.dataTransfer.setData('application/x-dsh-stock-watch', code);
        e.dataTransfer.setData('text/plain', code);
        /* 拖起时先用同一套几何落点放好插入线，不等第一个 dragover。 */
        const hit = dropTargetAt(e.clientX, e.clientY) || { code, half: 'after' };
        const next = { code, over: hit };
        dragStateRef.current = next;
        setDragState(next);
        startDragPreview(e, e.currentTarget);
      };

      const endCardDrag = () => {
        clearDragPreview();
        const activeDrag = dragStateRef.current;
        if (!dropCommitted.current) {
          if (activeDrag && activeDrag.over) commitWatchDrag(activeDrag, activeDrag.over);
          else {
            dragStateRef.current = null;
            setDragState(null);
          }
        }
        dropCommitted.current = false;
      };

      /* 整个文档都接住 dragover/drop：拖出列表再松开也会按最后的插入线落位（和 DSH 会话栏一致）。
         dragover 的 target 在原生拖拽里并不可靠（可能在卡片子节点、列表缝里，甚至还是
         起拖的源卡），所以这里完全不用 target/closest，直接用指针的 clientX/clientY
         和各卡片的 rect 做几何判断；只要指针在列表范围内，就一定能算出 before/after。
         卡片自己的 onDragOver/onDragEnter/onDrop 不再挂，落点只有一个来源。 */
      const dragActive = dragState !== null;
      useEffect(() => {
        if (!dragActive) return undefined;
        const acceptDrag = (ev) => {
          ev.preventDefault();
          if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'move';
          const hit = dropTargetAt(ev.clientX, ev.clientY);
          if (hit) setDropTarget(hit.code, hit.half);
        };
        const acceptDrop = (ev) => {
          ev.preventDefault();
          const activeDrag = dragStateRef.current;
          if (!activeDrag) return;
          const hit = dropTargetAt(ev.clientX, ev.clientY);
          commitWatchDrag(activeDrag, hit || activeDrag.over);
        };
        document.addEventListener('dragover', acceptDrag);
        document.addEventListener('drop', acceptDrop);
        return () => {
          document.removeEventListener('dragover', acceptDrag);
          document.removeEventListener('drop', acceptDrop);
        };
      }, [dragActive]);

      /* 兜底：拖拽结束时万一有卡片还留着插入线 class（Chrome 原生拖拽偶发），手动清掉 */
      useEffect(() => {
        if (dragState) return;
        for (const el of document.querySelectorAll('#watchView .wl-card.wl-drop-before, #watchView .wl-card.wl-drop-after')) {
          el.classList.remove('wl-drop-before', 'wl-drop-after');
        }
      }, [dragState]);

      useEffect(() => () => { clearDragPreview(); }, []);

      const importMd = async (file) => {
        if (!file) return;
        try {
          const text = await readFileText(file);
          const codes = [];
          for (const line of text.split('\n')) {
            const m = line.match(/\|\s*(\d{6})\s*\|/) || line.match(/(?<!\d)(\d{6})(?!\d)/);
            if (m && !codes.includes(m[1])) codes.push(m[1]);
          }
          if (!codes.length) { setErr('文件里没有 6 位股票代码'); return; }
          addCodes(codes.join(' '));
        } catch (e) {
          setErr('读取文件失败：' + e.message);
        }
      };

      const stock = sel ? byCode.get(sel) : null;
      const meta = snap?.meta;
      const asof = meta ? `${meta.session} · 行情 ${meta.tickTime ? meta.tickTime.slice(11) : '—'}` : '等待行情…';
      const onStockQuery = (text) => {
        setInput(text);
        setErr('');
        const t = text.trim();
        if (/^\d{6}$/.test(t) && byCode.has(t)) setPickedCode(t);
        else setPickedCode('');
      };
      const onStockPick = (st) => {
        setPickedCode(st.code);
        setInput(`${st.name} ${st.code}`);
        setErr('');
      };

      return h('main', { id: 'watchView', className: 'watch-page' },
        h('div', { className: 'watch-head' },
          h('div', { className: 'watch-heading' },
            h('div', { className: 'watch-eyebrow' }, h('i', { className: 'dot' }), 'WATCHLIST'),
            h('h2', { className: 'watch-title' }, '自选'),
            h('p', { className: 'watch-subtitle' }, '自选行情、趋势结构与后续涨跌情景'),
          ),
          h('div', { className: 'watch-head-side' },
            h('span', { className: 'watch-asof' }, asof),
          ),
        ),
        h('div', { className: 'watch-body' },
          h('aside', { className: 'wl-panel' },
            h('div', { className: 'wl-head' },
              h('h2', null, '自选股'),
              h('span', { className: 'wl-count' }, `共 ${db.watch.length} 只`),
            ),
            h('form', {
              className: 'wl-add',
              onSubmit: (e) => { e.preventDefault(); addCodes(input); },
              noValidate: true,
            },
              h(StockPicker, {
                inputId: 'wsearch', stocks: snap?.stocks, query: input, selected: pickedStock, held: watchSet,
                onQuery: onStockQuery, onPick: onStockPick,
                placeholder: '名称或代码，如 茅台 / 600519',
                tagLabel: '已自选',
              }),
              h('button', { className: 'wl-add-btn', type: 'submit' }, '添加'),
            ),
            err ? h('div', { className: 'wl-error' }, err) : null,
            h('p', { className: 'wl-hint' }, `输入股票名称或 6 位代码，在下拉里选一只；也可直接粘贴多个 6 位代码（逗号或空格分隔），最多 ${MAX_WATCH} 只。自选保存在 Host，换窗口也一致。按住卡片上下拖动可调整顺序，拖动时的蓝色插入线就是落点。`),
            h('div', { className: 'wl-imports' },
              h('label', { className: 'wl-link' }, '导入 .md',
                h('input', {
                  type: 'file', accept: '.md,.txt', hidden: true,
                  onChange: (e) => { importMd(e.target.files?.[0]); e.target.value = ''; },
                }),
              ),
            ),
            h('div', { className: 'wl-list' },
              db.watch.map((c) => h(WatchCard, {
                key: c, code: c, stock: byCode.get(c), active: c === sel,
                onSelect: setSel, onRemove: remove,
                dragProps: {
                  marker: dragState && dragState.over && dragState.over.code === c ? dragState.over.half : null,
                  onDragStart: (e) => startCardDrag(e, c),
                  onDragEnd: endCardDrag,
                },
              })),
            ),
            db.watch.length ? null : h('div', { className: 'wl-empty' },
              h('strong', null, '还没有自选股'),
              h('p', null, '输入股票名称或代码，开始跟踪走势与涨跌分析。'),
              h('small', null, '试试：茅台 · 600519 · 000001 · 300750'),
            ),
          ),
          sel
            ? h(WatchDetail, {
              key: sel, stock, code: sel, snap, db, updateDb, pushToast,
              onLocate, onKline, onOpenAlerts,
            })
            : h('section', { className: 'wd-detail' },
              h('div', { className: 'wd-empty' },
                h('strong', null, '还没有自选股'),
                h('p', null, '输入股票名称或代码，开始跟踪走势与涨跌分析。'),
                h('small', null, '试试：茅台 · 600519 · 000001 · 300750'),
              ),
            ),
        ),
      );
    }
