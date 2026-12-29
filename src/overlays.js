    /* --------------------------------------------------------- 预警 / K 线 / 提示 */

    function AlertsDrawer({ open, onClose, snap, db, updateDb, pushToast, presetCode }) {
      const [code, setCode] = useState('');
      const [kind, setKind] = useState('price');
      const [op, setOp] = useState('>=');
      const [value, setValue] = useState('');
      const [msg, setMsg] = useState('');
      const byCode = useMemo(() => new Map((snap?.stocks || []).map((s) => [s.code, s])), [snap]);

      useEffect(() => {
        if (open && presetCode) setCode(presetCode);
      }, [open, presetCode]);

      useEffect(() => {
        if (!open) return undefined;
        const onDocDown = (e) => {
          if (e.target?.closest?.('#alertDrawer')) return;
          onClose();
        };
        document.addEventListener('mousedown', onDocDown);
        return () => document.removeEventListener('mousedown', onDocDown);
      }, [open, onClose]);

      const add = (e) => {
        e.preventDefault();
        const c = String(code).trim().padStart(6, '0');
        const s = byCode.get(c);
        if (!s) { setMsg('代码不在快照覆盖范围'); return; }
        const raw = String(value).trim();
        if (!/^-?\d+(?:\.\d{1,3})?$/.test(raw)) { setMsg('阈值要填数字，最多 3 位小数'); return; }
        const v = Math.round(Number(raw) * 1000) / 1000;
        if (!Number.isFinite(v)) { setMsg('阈值要填数字'); return; }
        if (kind === 'price' && v <= 0) { setMsg('价格阈值要大于 0'); return; }
        if (kind === 'pct' && v === 0) { setMsg('涨跌幅阈值不能为 0'); return; }
        const alert = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          code: c, name: s.name, kind, op, value: v, on: true, last: 0,
        };
        updateDb((d) => ({ ...d, alerts: [alert, ...d.alerts].slice(0, 100) }));
        setMsg('');
        setValue('');
        pushToast('已添加预警', `${s.name} ${condText(alert)}`);
      };

      const toggle = (id) => {
        updateDb((d) => ({ ...d, alerts: d.alerts.map((a) => (a.id === id ? { ...a, on: !a.on } : a)) }));
      };
      const del = (id) => {
        updateDb((d) => ({ ...d, alerts: d.alerts.filter((a) => a.id !== id) }));
      };

      return h('aside', { id: 'alertDrawer', className: 'drawer' + (open ? ' open' : '') },
        h('div', { className: 'drawer-head' },
          h('h3', null, '价格 / 涨跌幅预警'),
          h('button', { className: 'iconbtn', title: '关闭', onClick: onClose }, '✕'),
        ),
        h('div', { className: 'drawer-body' },
          h('form', { className: 'alert-form', onSubmit: add },
            h('input', {
              className: 'input mono', value: code, placeholder: '代码', autoComplete: 'off', required: true,
              onChange: (e) => { setCode(e.target.value.replace(/\D/g, '').slice(0, 6)); setMsg(''); },
            }),
            h('select', { id: 'alertKind', value: kind, onChange: (e) => setKind(e.target.value) },
              h('option', { value: 'price' }, '价格'),
              h('option', { value: 'pct' }, '涨跌幅 %'),
            ),
            h('select', { id: 'alertOp', value: op, onChange: (e) => setOp(e.target.value) },
              h('option', { value: '>=' }, '≥'),
              h('option', { value: '<=' }, '≤'),
            ),
            h('input', {
              className: 'input mono', type: 'text', inputMode: 'decimal', value,
              placeholder: '阈值（最多 3 位小数）', required: true,
              onChange: (e) => { setValue(e.target.value); setMsg(''); },
            }),
            h('button', { className: 'btn primary full' }, '添加预警'),
          ),
          msg ? h('div', { className: 'wl-error' }, msg) : null,
          h('div', { className: 'hint', style: { fontSize: '10.5px', color: 'var(--dim2)', margin: '2px 0 10px' } },
            '页面打开时每 15 秒检查一次；同一条件 30 分钟内只提醒一次。'),
          db.alerts.length
            ? db.alerts.map((a) => h('div', { className: 'alert-row' + (a.on ? '' : ' off'), key: a.id },
              h('div', { className: 'ar-main' },
                h('b', null, byCode.get(a.code)?.name || a.name || a.code),
                h('span', { className: 'mono' }, a.code),
                h('span', { className: 'ar-cond' }, condText(a)),
              ),
              h('div', { className: 'ar-act' },
                h('label', { className: 'switch' },
                  h('input', { type: 'checkbox', checked: a.on, onChange: () => toggle(a.id) }),
                  h('span'),
                ),
                h('button', { className: 'iconbtn warn', title: '删除', onClick: () => del(a.id) }, '✕'),
              ),
            ))
            : h('div', { className: 'empty sm' }, '还没有预警。上面填代码和阈值即可添加。'),
          h('div', { className: 'subhead' },
            h('h3', null, '触发记录'),
            h('span', { className: 'hint' }, '最多保留 100 条'),
          ),
          db.alertLog.length
            ? db.alertLog.slice(0, 30).map((x, i) => h('div', { className: 'log-row', key: x.id || i },
              h('span', { className: 'mono' }, fmtTs(x.t)),
              h('b', null, x.name),
              h('span', { className: 'cond' }, x.cond),
              h('span', { className: 'mono' }, fmtPrice(x.price)),
              h('span', { className: signCls(x.pct) }, fmtPct(x.pct)),
            ))
            : h('div', { className: 'empty sm' }, '暂无触发记录'),
        ),
      );
    }

    const K_PERIODS = [['day', '日'], ['week', '周'], ['month', '月']];

    function KlineModal({ code, onClose, snap, db }) {
      const stock = snap?.stocks.find((s) => s.code === code);
      const [period, setPeriod] = useState('day');
      const [count, setCount] = useState(120);
      const [end, setEnd] = useState(0);
      const [hover, setHover] = useState(null);
      const geomRef = useRef(null);
      const dragRef = useRef(null);
      const boxRef = useRef(null);
      const canvasRef = useRef(null);
      const [size, setSize] = useState({ w: 0, h: 0 });
      const k = useKline(stock?.symbol, period, period === 'day' ? 320 : period === 'week' ? 200 : 120);
      const bars = k.bars;
      const holding = db.holdings.find((hobj) => hobj.code === code);
      const cost = holding ? holding.cost : null;

      useLayoutEffect(() => {
        const box = boxRef.current;
        if (!box) return undefined;
        const ro = new ResizeObserver(() => setSize({ w: box.clientWidth, h: box.clientHeight }));
        ro.observe(box);
        setSize({ w: box.clientWidth, h: box.clientHeight });
        return () => ro.disconnect();
      }, []);

      useEffect(() => {
        if (bars.length) {
          setEnd(bars.length);
          setCount(period === 'day' ? 120 : period === 'week' ? 100 : 80);
        }
      }, [bars, period]);

      useLayoutEffect(() => {
        const cv = canvasRef.current;
        const box = boxRef.current;
        if (!cv || !box) return;
        const sized = sizeCanvas(cv, box);
        if (!sized) return;
        const { ctx, W, H } = sized;
        const all = bars;
        if (!all.length) {
          ctx.fillStyle = '#5b6574';
          ctx.font = '12px -apple-system,sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'alphabetic';
          ctx.fillText(k.loading ? '加载中…' : '暂无数据', 14, 26);
          geomRef.current = null;
          return;
        }
        const cnt = Math.min(count, all.length);
        const e = clamp(end || all.length, cnt, all.length);
        const start = Math.max(0, e - cnt);
        const vis = all.slice(start, e);
        const padL = 10, padR = 66, padT = 30, padB = 22;
        const cw = Math.max(10, W - padL - padR);
        const ch = Math.max(10, H - padT - padB);
        const priceH = ch * 0.72;
        const volGap = ch * 0.07;
        const volH = ch * 0.21;
        const volTop = padT + priceH + volGap;

        let lo = Infinity, hi = -Infinity;
        for (const b of vis) {
          if (b.l < lo) lo = b.l;
          if (b.h > hi) hi = b.h;
          for (const p of [5, 10, 20, 60]) {
            const v = b['ma' + p];
            if (v != null) { if (v < lo) lo = v; if (v > hi) hi = v; }
          }
        }
        if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi <= lo) {
          hi = (hi || 1) * 1.01 + 0.01;
          lo = (lo || 0) * 0.99 - 0.01;
        }
        const pad = (hi - lo) * 0.06 || 0.01;
        lo -= pad;
        hi += pad;
        const y = (v) => padT + ((hi - v) / (hi - lo)) * priceH;
        const cx = (i) => padL + (i + 0.5) * (cw / vis.length);
        const bw = cw / vis.length;
        geomRef.current = { padL, cw, bw, start, len: vis.length };

        ctx.font = '10px "SF Mono",Menlo,monospace';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        for (let g = 0; g <= 4; g++) {
          const v = hi - ((hi - lo) * g) / 4;
          const yy = y(v);
          ctx.strokeStyle = '#1b212b';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + cw, yy); ctx.stroke();
          ctx.fillStyle = '#5b6574';
          ctx.fillText(v.toFixed(3), padL + cw + 6, yy);
        }
        ctx.strokeStyle = '#1b212b';
        ctx.beginPath(); ctx.moveTo(padL, volTop + volH); ctx.lineTo(padL + cw, volTop + volH); ctx.stroke();

        const vmax = Math.max(1, ...vis.map((b) => b.v));
        const bodyW = Math.max(1, bw * 0.62);
        vis.forEach((b, i) => {
          const up = b.c >= b.o;
          const color = up ? '#ff4d5e' : '#35d08a';
          const x = cx(i);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(x, y(b.h)); ctx.lineTo(x, y(b.l)); ctx.stroke();
          ctx.fillStyle = color;
          const yo = y(b.o), yc = y(b.c);
          const top = Math.min(yo, yc);
          const hh = Math.max(1, Math.abs(yc - yo));
          ctx.fillRect(x - bodyW / 2, top, bodyW, hh);
          const vh = Math.max(0, (b.v / vmax) * volH);
          ctx.globalAlpha = 0.5;
          ctx.fillRect(x - bodyW / 2, volTop + volH - vh, bodyW, vh);
          ctx.globalAlpha = 1;
        });

        const maColors = { 5: '#ffd400', 10: '#7aa2ff', 20: '#ff8ad8', 60: '#8de0c0' };
        for (const p of [5, 10, 20, 60]) {
          ctx.strokeStyle = maColors[p];
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          let started = false;
          vis.forEach((b, i) => {
            const v = b['ma' + p];
            if (v == null) { started = false; return; }
            if (!started) { ctx.moveTo(cx(i), y(v)); started = true; }
            else ctx.lineTo(cx(i), y(v));
          });
          ctx.stroke();
        }

        ctx.font = '10px "SF Mono",Menlo,monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        let lx = padL;
        for (const p of [5, 10, 20, 60]) {
          ctx.fillStyle = maColors[p];
          ctx.fillText('MA' + p, lx, 13);
          lx += 40;
        }

        ctx.fillStyle = '#5b6574';
        ctx.textAlign = 'center';
        const ticks = Math.min(5, vis.length);
        for (let t = 0; t < ticks; t++) {
          const i = Math.round((t * (vis.length - 1)) / Math.max(1, ticks - 1));
          const label = String(vis[i].d).slice(period === 'month' ? 2 : 5);
          ctx.fillText(label, clamp(cx(i), padL + 18, padL + cw - 18), H - 8);
        }

        if (cost != null && cost >= lo && cost <= hi) {
          const yy = y(cost);
          ctx.strokeStyle = '#ffd400';
          ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + cw, yy); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#ffd400';
          ctx.textAlign = 'left';
          ctx.fillText('成本 ' + cost.toFixed(3), padL + 4, yy - 8);
        }

        if (hover != null && vis[clamp(hover, 0, vis.length - 1)]) {
          const i = clamp(hover, 0, vis.length - 1);
          const b = vis[i];
          const x = cx(i);
          const yy = y(b.c);
          ctx.strokeStyle = '#7a8496';
          ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, volTop + volH); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + cw, yy); ctx.stroke();
          ctx.setLineDash([]);
          const tagY = clamp(yy - 9, padT, padT + priceH - 18);
          ctx.fillStyle = '#2a3140';
          ctx.fillRect(padL + cw + 2, tagY, 62, 18);
          ctx.fillStyle = '#e6eaf0';
          ctx.textAlign = 'left';
          ctx.fillText(b.c.toFixed(3), padL + cw + 6, tagY + 9);
        }
      }, [size, bars, count, end, hover, cost, period, k.loading]);

      useEffect(() => {
        const cv = canvasRef.current;
        if (!cv) return undefined;
        const onWheel = (e) => {
          e.preventDefault();
          const total = bars.length;
          if (!total) return;
          setCount((c) => {
            const next = chunkCount(c, e.deltaY < 0 ? 0.85 : 1.18, total);
            return next;
          });
        };
        cv.addEventListener('wheel', onWheel, { passive: false });
        return () => cv.removeEventListener('wheel', onWheel);
      }, [bars.length]);

      const onDown = (e) => {
        dragRef.current = { x: e.clientX, end: end || bars.length };
      };
      const onMove = (e) => {
        const geom = geomRef.current;
        if (!geom) return;
        if (dragRef.current) {
          const dx = e.clientX - dragRef.current.x;
          const shift = Math.round(-dx / Math.max(1, geom.bw));
          const total = bars.length;
          const cnt = Math.min(count, total || 1);
          if (total) setEnd(clamp(dragRef.current.end + shift, cnt, total));
          return;
        }
        const rect = e.currentTarget.getBoundingClientRect();
        const rel = Math.floor(((e.clientX - rect.left - geom.padL) / geom.cw) * geom.len);
        if (rel >= 0 && rel < geom.len) setHover(rel);
        else setHover(null);
      };
      const onUp = () => { dragRef.current = null; };

      const s = stock;
      const last = bars[bars.length - 1];
      const meta = last
        ? `${fmtPrice(last.c)} · ${bars.length} 根 · ${bars[0].d} 起`
        : k.loading ? '加载中…' : '暂无数据';

      return h('div', {
        id: 'kmodal', className: 'modal',
        onMouseDown: (e) => { if (e.target === e.currentTarget) onClose(); },
      },
        h('div', { className: 'kpanel' },
          h('div', { className: 'khead' },
            h('div', { className: 'ktitle' },
              h('span', null, s?.name || code),
              h('span', { className: 'mono' }, code),
            ),
            h('div', { className: 'kmeta' }, meta),
            h('div', { className: 'grow' }),
            h('div', { className: 'seg' },
              K_PERIODS.map(([k2, l]) => h('button', {
                key: k2, className: period === k2 ? 'on' : '',
                onClick: () => setPeriod(k2),
              }, l)),
            ),
            h('button', { className: 'iconbtn', title: '关闭', onClick: onClose }, '✕'),
          ),
          h('div', { className: 'kbody', ref: boxRef },
            h('canvas', {
              id: 'kcv', ref: canvasRef,
              onMouseDown: onDown,
              onMouseMove: onMove,
              onMouseUp: onUp,
              onMouseLeave: () => { setHover(null); dragRef.current = null; },
              onDoubleClick: () => { setEnd(bars.length); setCount(period === 'day' ? 120 : period === 'week' ? 100 : 80); },
            }),
          ),
          h('div', { className: 'kfoot' }, '滚轮缩放 · 按住拖动平移 · 双击复位 · 腾讯前复权'),
        ),
      );
    }

    function chunkCount(c, factor, total) {
      const next = Math.round(c * factor);
      return clamp(next, 20, Math.min(400, Math.max(20, total)));
    }

    function Toasts({ toasts }) {
      return h('div', { id: 'toasts' },
        toasts.map((t) => h('div', { className: 'toast', key: t.id },
          h('b', null, t.title),
          t.body ? h('div', null, t.body) : null,
        )),
      );
    }

    function ErrBar({ error, onClose }) {
      if (!error) return null;
      return h('div', { id: 'errbar' },
        h('span', null, error),
        h('button', { className: 'iconbtn', title: '关闭', onClick: onClose }, '✕'),
      );
    }
