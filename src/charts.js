    /* --------------------------------------------------------- 图表 */

    function sessionMinute(time) {
      const [h, m] = String(time || '09:30').split(':').map(Number);
      const minutes = (h || 0) * 60 + (m || 0);
      if (minutes <= 690) return Math.max(0, minutes - 570);
      return 120 + Math.max(0, minutes - 780);
    }

    function nicePctStep(maxAbs) {
      const steps = [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 3, 4, 5, 8, 10, 12, 16, 20];
      const target = Math.max(0.05, maxAbs / 4);
      return steps.find((s) => s >= target) || 20;
    }

    function sizeCanvas(cv, box) {
      if (!cv || !box) return null;
      const W = box.clientWidth;
      const H = box.clientHeight;
      if (W < 20 || H < 20) return null;
      const dpr = window.devicePixelRatio || 1;
      const pw = Math.floor(W * dpr);
      const ph = Math.floor(H * dpr);
      if (cv.width !== pw || cv.height !== ph) {
        cv.width = pw;
        cv.height = ph;
        cv.style.width = W + 'px';
        cv.style.height = H + 'px';
      }
      const ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      return { ctx, W, H };
    }

    function useCanvasDraw(draw, deps) {
      const boxRef = useRef(null);
      const canvasRef = useRef(null);
      const [size, setSize] = useState({ w: 0, h: 0 });
      useLayoutEffect(() => {
        const box = boxRef.current;
        if (!box) return undefined;
        const ro = new ResizeObserver(() => setSize({ w: box.clientWidth, h: box.clientHeight }));
        ro.observe(box);
        setSize({ w: box.clientWidth, h: box.clientHeight });
        return () => ro.disconnect();
      }, []);
      useLayoutEffect(() => {
        const cv = canvasRef.current;
        const box = boxRef.current;
        if (!cv || !box) return;
        const sized = sizeCanvas(cv, box);
        if (sized) draw(sized.ctx, sized.W, sized.H);
      }, [size, ...deps]);
      return { boxRef, canvasRef, size };
    }

    function pickIndex(geom, clientX, rect) {
      if (!geom || !geom.xs || !geom.xs.length) return null;
      const x = clientX - rect.left;
      let best = 0;
      let bestD = Infinity;
      for (let i = 0; i < geom.xs.length; i++) {
        const d = Math.abs(geom.xs[i] - x);
        if (d < bestD) { bestD = d; best = i; }
      }
      return best;
    }

    function WatchMinuteChart({ bars, base, hover, setHover, linePct }) {
      const geomRef = useRef(null);
      const { boxRef, canvasRef } = useCanvasDraw((ctx, W, H) => {
        if (!bars.length) {
          ctx.fillStyle = '#5b6574';
          ctx.font = '11px -apple-system,sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'alphabetic';
          ctx.fillText('暂无分时数据', 12, 22);
          geomRef.current = null;
          return;
        }
        const padL = 8, padR = 100, padT = 18, padB = 22;
        const cw = Math.max(10, W - padL - padR);
        const ch = Math.max(10, H - padT - padB);
        const priceH = ch * 0.72;
        const volGap = ch * 0.06;
        const volH = ch * 0.20;
        const volTop = padT + priceH + volGap;

        const dayList = [];
        for (const b of bars) if (!dayList.includes(b.day)) dayList.push(b.day);
        const dayIdx = new Map(dayList.map((d, i) => [d, i]));
        const xVals = bars.map((b) => (dayIdx.get(b.day) || 0) * 240 + sessionMinute(b.time));
        const oneDay = dayList.length === 1;
        /* 1 日分时按「已走完的时段」缩放：开盘半小时也不会把线挤在最左边；
           3/5 日仍按完整交易日铺开。 */
        const dataMax = xVals.length ? Math.max(...xVals) : 0;
        const minX = 0;
        const maxX = oneDay
          ? Math.max(30, Math.min(240, dataMax))
          : Math.max(...xVals, (dayList.length - 1) * 240 + 240);
        const spanX = Math.max(1, maxX - minX);
        const X = (v) => padL + ((v - minX) / spanX) * cw;
        const minuteLabel = (v) => {
          if (v >= 240) return '15:00';
          if (v === 120) return maxX > 120 ? '11:30/13:00' : '11:30';
          const total = v <= 120 ? 570 + v : 780 + (v - 120);
          const hh = Math.floor(total / 60);
          const mm = Math.round(total % 60);
          return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
        };

        const prices = bars.map((b) => b.price);
        const avgs = bars.map((b) => b.avg || b.price);
        const loP = Math.min(...prices, ...avgs, base);
        const hiP = Math.max(...prices, ...avgs, base);
        const maxAbs = Math.max(Math.abs((loP / base - 1) * 100), Math.abs((hiP / base - 1) * 100), 0.3);
        const step = nicePctStep(maxAbs);
        const axisMax = Math.ceil(maxAbs / step) * step;
        const lo = base * (1 - axisMax / 100);
        const hi = base * (1 + axisMax / 100);
        const Y = (v) => padT + ((hi - v) / (hi - lo)) * priceH;

        ctx.font = '9px "SF Mono",Menlo,monospace';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        for (let p = -axisMax; p <= axisMax + 1e-9; p += step) {
          const price = base * (1 + p / 100);
          const yy = Y(price);
          ctx.strokeStyle = p === 0 ? '#5b6574' : '#1b212b';
          ctx.setLineDash(p === 0 ? [3, 3] : []);
          ctx.beginPath();
          ctx.moveTo(padL, yy);
          ctx.lineTo(padL + cw, yy);
          ctx.stroke();
          ctx.setLineDash([]);
          const tone = p > 0 ? '#ff6b7a' : p < 0 ? '#48d597' : '#5b6574';
          ctx.fillStyle = tone;
          ctx.fillText(price.toFixed(3), padL + cw + 4, yy);
          ctx.fillText(`${p > 0 ? '+' : ''}${p.toFixed(2)}%`, padL + cw + 56, yy);
        }

        ctx.textAlign = 'center';
        if (oneDay) {
          const step = maxX <= 30 ? 10 : maxX <= 60 ? 15 : maxX <= 120 ? 30 : 60;
          for (let v = 0; v <= maxX + 1e-9; v += step) {
            const xx = X(v);
            ctx.strokeStyle = '#1b212b';
            ctx.beginPath();
            ctx.moveTo(xx, padT);
            ctx.lineTo(xx, volTop + volH);
            ctx.stroke();
            ctx.fillStyle = '#5b6574';
            ctx.fillText(minuteLabel(v), clamp(xx, padL + 24, padL + cw - 24), H - 6);
          }
        } else {
          dayList.forEach((d, i) => {
            if (i > 0) {
              const xx = X(i * 240);
              ctx.strokeStyle = '#1b212b';
              ctx.beginPath();
              ctx.moveTo(xx, padT);
              ctx.lineTo(xx, volTop + volH);
              ctx.stroke();
            }
            const center = X(i * 240 + 120);
            ctx.fillStyle = '#5b6574';
            ctx.fillText(d.slice(5), clamp(center, padL + 20, padL + cw - 20), H - 6);
          });
        }

        const vmax = Math.max(1, ...bars.map((b) => b.v || 0));
        const bw = Math.max(1, Math.min(18, (cw / Math.max(1, bars.length)) * 0.7));
        bars.forEach((b, i) => {
          const up = i > 0 ? b.price >= bars[i - 1].price : true;
          ctx.globalAlpha = 0.5;
          ctx.fillStyle = up ? '#ff4d5e' : '#35d08a';
          const vh = Math.max(0, ((b.v || 0) / vmax) * volH);
          ctx.fillRect(X(xVals[i]) - bw / 2, volTop + volH - vh, bw, vh);
          ctx.globalAlpha = 1;
        });
        ctx.strokeStyle = '#1b212b';
        ctx.beginPath();
        ctx.moveTo(padL, volTop + volH);
        ctx.lineTo(padL + cw, volTop + volH);
        ctx.stroke();

        const lastPct = linePct != null ? linePct : (bars[bars.length - 1].price / base - 1) * 100;
        const lineColor = lastPct >= 0 ? '#ff5a5f' : '#35d08a';
        const fill = ctx.createLinearGradient(0, padT, 0, padT + priceH);
        fill.addColorStop(0, lastPct >= 0 ? 'rgba(255,90,95,.22)' : 'rgba(53,208,138,.22)');
        fill.addColorStop(1, lastPct >= 0 ? 'rgba(255,90,95,.02)' : 'rgba(53,208,138,.02)');
        ctx.beginPath();
        ctx.moveTo(X(xVals[0]), Y(bars[0].price));
        for (let i = 1; i < bars.length; i++) ctx.lineTo(X(xVals[i]), Y(bars[i].price));
        ctx.lineTo(X(xVals[xVals.length - 1]), padT + priceH);
        ctx.lineTo(X(xVals[0]), padT + priceH);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(X(xVals[0]), Y(bars[0].price));
        for (let i = 1; i < bars.length; i++) ctx.lineTo(X(xVals[i]), Y(bars[i].price));
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1.25;
        ctx.lineJoin = 'round';
        ctx.stroke();

        ctx.beginPath();
        let prevDay = '';
        let began = false;
        bars.forEach((b, i) => {
          if (b.day !== prevDay) { prevDay = b.day; began = false; }
          const xx = X(xVals[i]);
          const yy = Y(b.avg || b.price);
          if (!began) { ctx.moveTo(xx, yy); began = true; }
          else ctx.lineTo(xx, yy);
        });
        ctx.strokeStyle = '#e8c34a';
        ctx.lineWidth = 1.05;
        ctx.stroke();

        ctx.strokeStyle = '#7a8496';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(padL, Y(base));
        ctx.lineTo(padL + cw, Y(base));
        ctx.stroke();
        ctx.setLineDash([]);

        if (hover != null && bars[hover]) {
          const b = bars[hover];
          const xx = X(xVals[hover]);
          const yy = Y(b.price);
          ctx.strokeStyle = '#8b95a6';
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(xx, padT);
          ctx.lineTo(xx, volTop + volH);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(padL, yy);
          ctx.lineTo(padL + cw, yy);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = lineColor;
          ctx.beginPath();
          ctx.arc(xx, yy, 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#2a3140';
          const tagY = clamp(yy - 8, padT, padT + priceH - 16);
          ctx.fillRect(padL + cw + 1, tagY, 58, 16);
          ctx.fillStyle = '#e6eaf0';
          ctx.textAlign = 'left';
          ctx.font = '10px "SF Mono",Menlo,monospace';
          ctx.fillText(b.price.toFixed(3), padL + cw + 5, tagY + 8);
        }

        geomRef.current = { xs: bars.map((_, i) => X(xVals[i])), bars };
      }, [bars, base, hover, linePct]);

      return h('div', { className: 'wd-chart-wrap', ref: boxRef },
        h('canvas', {
          ref: canvasRef,
          onMouseMove: (e) => {
            const idx = pickIndex(geomRef.current, e.clientX, e.currentTarget.getBoundingClientRect());
            if (idx != null) setHover(idx);
          },
          onMouseLeave: () => setHover(null),
        }),
      );
    }

    function WatchKlineChart({ bars, start, end, hover, setHover }) {
      const geomRef = useRef(null);
      const vis = useMemo(() => (bars.length ? bars.slice(start, end) : []), [bars, start, end]);
      const { boxRef, canvasRef } = useCanvasDraw((ctx, W, H) => {
        if (!vis.length) {
          ctx.fillStyle = '#5b6574';
          ctx.font = '11px -apple-system,sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'alphabetic';
          ctx.fillText('暂无数据', 12, 22);
          geomRef.current = null;
          return;
        }
        const padL = 8, padR = 54, padT = 16, padB = 20;
        const cw = Math.max(10, W - padL - padR);
        const ch = Math.max(10, H - padT - padB);
        const priceH = ch * 0.74;
        const volGap = ch * 0.06;
        const volH = ch * 0.20;
        const volTop = padT + priceH + volGap;

        let lo = Infinity, hi = -Infinity;
        for (const b of vis) {
          if (b.l < lo) lo = b.l;
          if (b.h > hi) hi = b.h;
          for (const key of ['ma5', 'ma20']) {
            const v = b[key];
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

        ctx.font = '9px "SF Mono",Menlo,monospace';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        for (let g = 0; g <= 2; g++) {
          const v = hi - ((hi - lo) * g) / 2;
          const yy = y(v);
          ctx.strokeStyle = '#1b212b';
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + cw, yy); ctx.stroke();
          ctx.fillStyle = '#5b6574';
          ctx.fillText(v.toFixed(3), padL + cw + 4, yy);
        }

        const vmax = Math.max(1, ...vis.map((b) => b.v || 0));
        const bodyW = Math.max(1, bw * 0.6);
        vis.forEach((b, i) => {
          const x = cx(i);
          const up = b.c >= b.o;
          const color = up ? '#ff4d5e' : '#35d08a';
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(x, y(b.h)); ctx.lineTo(x, y(b.l)); ctx.stroke();
          ctx.fillStyle = color;
          const yo = y(b.o);
          const yc = y(b.c);
          const top = Math.min(yo, yc);
          const hh = Math.max(1, Math.abs(yc - yo));
          ctx.fillRect(x - bodyW / 2, top, bodyW, hh);
          const vh = Math.max(0, ((b.v || 0) / vmax) * volH);
          ctx.globalAlpha = 0.5;
          ctx.fillRect(x - bodyW / 2, volTop + volH - vh, bodyW, vh);
          ctx.globalAlpha = 1;
        });

        const drawMA = (key, color) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          let began = false;
          vis.forEach((b, i) => {
            const v = b[key];
            if (v == null) { began = false; return; }
            const X = cx(i), Y = y(v);
            if (!began) { ctx.moveTo(X, Y); began = true; }
            else ctx.lineTo(X, Y);
          });
          ctx.stroke();
        };
        drawMA('ma5', '#f5a623');
        drawMA('ma20', '#d7dde8');

        ctx.strokeStyle = '#1b212b';
        ctx.beginPath(); ctx.moveTo(padL, volTop + volH); ctx.lineTo(padL + cw, volTop + volH); ctx.stroke();

        ctx.fillStyle = '#5b6574';
        ctx.textAlign = 'center';
        const ticks = Math.min(3, vis.length);
        for (let t = 0; t < ticks; t++) {
          const i = Math.round((t * (vis.length - 1)) / Math.max(1, ticks - 1));
          const label = String(vis[i].d).slice(5);
          ctx.fillText(label, clamp(cx(i), padL + 20, padL + cw - 20), H - 7);
        }

        if (hover != null && vis[hover]) {
          const i = clamp(hover, 0, vis.length - 1);
          const b = vis[i];
          const x = cx(i);
          const yy = y(b.c);
          ctx.strokeStyle = '#7a8496';
          ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, volTop + volH); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + cw, yy); ctx.stroke();
          ctx.setLineDash([]);
          const tagY = clamp(yy - 8, padT, padT + priceH - 16);
          ctx.fillStyle = '#2a3140';
          ctx.fillRect(padL + cw + 1, tagY, 58, 16);
          ctx.fillStyle = '#e6eaf0';
          ctx.textAlign = 'left';
          ctx.font = '10px "SF Mono",Menlo,monospace';
          ctx.fillText(b.c.toFixed(3), padL + cw + 5, tagY + 8);
        }

        geomRef.current = { xs: vis.map((_, i) => cx(i)), vis };
      }, [vis, hover]);

      return h('div', { className: 'wd-chart-wrap', ref: boxRef },
        h('canvas', {
          ref: canvasRef,
          onMouseMove: (e) => {
            const idx = pickIndex(geomRef.current, e.clientX, e.currentTarget.getBoundingClientRect());
            if (idx != null) setHover(idx);
          },
          onMouseLeave: () => setHover(null),
        }),
      );
    }

    function EquitySpark({ pts }) {
      if (pts.length < 2) {
        return h('div', { className: 'empty sm', style: { padding: '10px 0', textAlign: 'left', fontSize: '10.5px' } },
          pts.length ? '今天开始记录组合净值，明日起显示曲线。' : '暂无持仓。');
      }
      const { boxRef, canvasRef } = useCanvasDraw((ctx, W, H) => {
        if (pts.length < 2) return;
        const pad = 4;
        const vals = pts.map((p) => p.plPct || 0);
        let lo = Math.min(0, ...vals);
        let hi = Math.max(0, ...vals);
        if (hi - lo < 0.5) { hi += 0.5; lo -= 0.5; }
        const X = (i) => pad + (i / (pts.length - 1)) * (W - pad * 2);
        const Y = (v) => pad + ((hi - v) / (hi - lo)) * (H - pad * 2);
        const last = vals[vals.length - 1];
        const color = last >= 0 ? '#ff4d5e' : '#35d08a';
        ctx.strokeStyle = '#2a3140';
        ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(W, Y(0)); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        pts.forEach((p, i) => { const x = X(i), y = Y(p.plPct || 0); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(X(pts.length - 1), Y(last), 2.2, 0, Math.PI * 2); ctx.fill();
      }, [pts]);
      return h('div', { ref: boxRef, style: { height: 46, width: '100%' } },
        h('canvas', { ref: canvasRef }),
      );
    }
