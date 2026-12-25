    /* ------------------------------------------------------- 数据 hooks */

    const minuteCache = new Map();   // symbol -> { at, data }
    const minuteInflight = new Map();
    const klineCache = new Map();    // symbol|period -> { at, bars }
    const klineInflight = new Map();

    function cachedMinute(symbol) {
      const hit = minuteCache.get(symbol);
      if (hit && Date.now() - hit.at < 60_000) return hit.data;
      return null;
    }
    function loadMinute(symbol) {
      if (!symbol) return Promise.reject(new Error('缺少代码'));
      const hit = cachedMinute(symbol);
      if (hit) return Promise.resolve(hit);
      if (minuteInflight.has(symbol)) return minuteInflight.get(symbol);
      const p = fetchJson(`${API}/api/minute?symbol=${encodeURIComponent(symbol)}`)
        .then((data) => {
          if (!data || !Array.isArray(data.bars)) throw new Error(data?.error || '分时数据为空');
          minuteCache.set(symbol, { at: Date.now(), data });
          if (minuteCache.size > 60) minuteCache.delete(minuteCache.keys().next().value);
          return data;
        })
        .finally(() => minuteInflight.delete(symbol));
      minuteInflight.set(symbol, p);
      return p;
    }

    function loadKline(symbol, period = 'day', count = 320) {
      if (!symbol) return Promise.reject(new Error('缺少代码'));
      const key = `${symbol}|${period}|${count}`;
      const hit = klineCache.get(key);
      if (hit && Date.now() - hit.at < 60_000) return Promise.resolve(hit.bars);
      if (klineInflight.has(key)) return klineInflight.get(key);
      const p = fetchJson(`${API}/api/kline?symbol=${encodeURIComponent(symbol)}&period=${period}&count=${count}`)
        .then((data) => {
          if (!data || !Array.isArray(data.bars)) throw new Error(data?.error || 'K 线数据为空');
          klineCache.set(key, { at: Date.now(), bars: data.bars });
          if (klineCache.size > 60) klineCache.delete(klineCache.keys().next().value);
          return data.bars;
        })
        .finally(() => klineInflight.delete(key));
      klineInflight.set(key, p);
      return p;
    }

    /** 分时：返回 5 个交易日的 bars（按需要切片在组件里做） */
    function useMinute(symbol) {
      const [v, setV] = useState(() => ({ data: symbol ? cachedMinute(symbol) : null, loading: false, failed: false }));
      useEffect(() => {
        if (!symbol) { setV({ data: null, loading: false, failed: false }); return undefined; }
        let alive = true;
        const hit = cachedMinute(symbol);
        if (hit) { setV({ data: hit, loading: false, failed: false }); return undefined; }
        setV({ data: null, loading: true, failed: false });
        loadMinute(symbol)
          .then((data) => { if (alive) setV({ data, loading: false, failed: false }); })
          .catch(() => { if (alive) setV({ data: null, loading: false, failed: true }); });
        return () => { alive = false; };
      }, [symbol]);
      return v;
    }

    function useKline(symbol, period = 'day', count = 320) {
      const [v, setV] = useState(() => {
        const hit = symbol ? klineCache.get(`${symbol}|${period}|${count}`) : null;
        return { bars: hit && Date.now() - hit.at < 60_000 ? hit.bars : [], loading: !hit, failed: false };
      });
      useEffect(() => {
        if (!symbol) { setV({ bars: [], loading: false, failed: false }); return undefined; }
        let alive = true;
        const key = `${symbol}|${period}|${count}`;
        const hit = klineCache.get(key);
        if (hit && Date.now() - hit.at < 60_000) { setV({ bars: hit.bars, loading: false, failed: false }); return undefined; }
        setV({ bars: [], loading: true, failed: false });
        loadKline(symbol, period, count)
          .then((bars) => { if (alive) setV({ bars, loading: false, failed: false }); })
          .catch(() => { if (alive) setV({ bars: [], loading: false, failed: true }); });
        return () => { alive = false; };
      }, [symbol, period, count]);
      return v;
    }

    /** 周/月涨跌幅基准：Host 按交易日算一次（首次约 30 秒），这里轮询到 ready 或 error。 */
    function usePeriodData(period, tradeDate) {
      const active = period !== 'day' && Boolean(tradeDate);
      const [state, setState] = useState({ loading: false, data: null, error: '', done: 0, total: 0 });
      const [retryNo, setRetryNo] = useState(0);
      useEffect(() => {
        if (!active) {
          setState((old) => (old.loading || old.error ? { loading: false, data: null, error: '', done: 0, total: 0 } : old));
          return undefined;
        }
        let alive = true;
        let timer = null;
        let failures = 0;
        const load = async () => {
          try {
            const q = new URLSearchParams({ tradeDate, t: String(Date.now()) });
            if (retryNo > 0) q.set('retry', '1');
            const v = await fetchJson(`${API}/api/period?${q.toString()}`);
            if (!alive) return;
            if (v && v.ready && v.tradeDate === tradeDate) {
              setState({ loading: false, data: v, error: '', done: v.total || 0, total: v.total || 0 });
              return;
            }
            if (v && v.error) {
              setState({ loading: false, data: null, error: v.error, done: v.done || 0, total: v.total || 0 });
              return;
            }
            setState({ loading: true, data: null, error: '', done: v?.done || 0, total: v?.total || 0 });
            timer = setTimeout(load, 800);
          } catch (e) {
            if (!alive) return;
            failures++;
            if (failures <= 2) timer = setTimeout(load, 1200);
            else setState({ loading: false, data: null, error: e?.message || '加载失败', done: 0, total: 0 });
          }
        };
        setState((old) => (
          old.data && old.data.tradeDate === tradeDate
            ? old
            : { loading: true, data: null, error: '', done: 0, total: 0 }
        ));
        load();
        return () => { alive = false; if (timer) clearTimeout(timer); };
      }, [active, tradeDate, retryNo]);
      return { ...state, retry: () => setRetryNo((n) => n + 1) };
    }

    function useElementSize() {
      const ref = useRef(null);
      const [size, setSize] = useState({ w: 0, h: 0 });
      useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        const ro = new ResizeObserver((entries) => {
          const r = entries[0]?.contentRect;
          if (r) setSize((old) => (old.w === r.width && old.h === r.height ? old : { w: r.width, h: r.height }));
        });
        ro.observe(el);
        setSize({ w: el.clientWidth, h: el.clientHeight });
        return () => ro.disconnect();
      }, []);
      return [ref, size];
    }

    function useToasts() {
      const [toasts, setToasts] = useState([]);
      const timers = useRef(new Map());
      useEffect(() => () => { for (const t of timers.current.values()) clearTimeout(t); }, []);
      const push = useCallback((title, body, kind) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        setToasts((list) => [...list.slice(-3), { id, title, body, kind }]);
        const timer = setTimeout(() => {
          setToasts((list) => list.filter((x) => x.id !== id));
          timers.current.delete(id);
        }, 3200);
        timers.current.set(id, timer);
      }, []);
      return { toasts, push };
    }

    function useAppData() {
      const [snap, setSnap] = useState(null);
      const [db, setDb] = useState(() => defaultDb());
      const [ready, setReady] = useState(false);
      const [error, setError] = useState('');
      const [snapshotAt, setSnapshotAt] = useState(0);
      const [savedAt, setSavedAt] = useState(0);
      const [countdown, setCountdown] = useState(15);
      const dbRef = useRef(db);
      const saveTimer = useRef(null);
      const loadedRef = useRef(false);
      const inflight = useRef(false);

      const persist = useCallback((next) => {
        if (!loadedRef.current) return;
        clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => {
          fetch(`${API}/api/state`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(next),
          })
            .then((r) => r.json())
            .then((v) => {
              if (v && v.ok) setSavedAt(Date.now());
              else if (v && v.error) setError('状态保存失败：' + v.error);
            })
            .catch((e) => setError('状态保存失败：' + e.message));
        }, 450);
      }, []);

      const updateDb = useCallback((fn) => {
        setDb((prev) => {
          const next = typeof fn === 'function' ? fn(prev) : fn;
          dbRef.current = next;
          persist(next);
          return next;
        });
      }, [persist]);

      const loadSnapshot = useCallback(async (force) => {
        if (inflight.current && !force) return;
        inflight.current = true;
        try {
          const data = await fetchJson(`${API}/api/snapshot${force ? `?t=${Date.now()}` : ''}`);
          if (data && Array.isArray(data.stocks)) {
            setSnap(data);
            setSnapshotAt(Date.now());
            setError('');
          } else {
            setError(data?.error || '快照尚未就绪');
          }
        } catch (e) {
          setError('快照刷新失败：' + e.message);
        } finally {
          inflight.current = false;
        }
      }, []);

      useEffect(() => {
        let alive = true;
        (async () => {
          const [snapRes, stateRes] = await Promise.allSettled([
            fetchJson(`${API}/api/snapshot`),
            fetchJson(`${API}/api/state`),
          ]);
          if (!alive) return;
          if (snapRes.status === 'fulfilled' && snapshotOk(snapRes.value)) {
            setSnap(snapRes.value);
            setSnapshotAt(Date.now());
          } else if (snapRes.status === 'fulfilled') {
            setError(snapRes.value?.error || '快照尚未就绪');
          } else {
            setError('快照请求失败：' + (snapRes.reason?.message || '未知错误'));
          }
          if (stateRes.status === 'fulfilled' && stateRes.value?.state) {
            const next = normalizeDb(stateRes.value.state);
            dbRef.current = next;
            setDb(next);
          }
          loadedRef.current = true;
          setReady(true);
        })();
        return () => { alive = false; };
      }, []);

      useEffect(() => {
        const t = setInterval(() => loadSnapshot(false), 15_000);
        const c = setInterval(() => setCountdown((n) => (n <= 1 ? 15 : n - 1)), 1000);
        return () => { clearInterval(t); clearInterval(c); };
      }, [loadSnapshot]);

      /* 首次打开时 Host 会先回随包种子、后台再抓实时报价；种子旧就补两次快速刷新 */
      const refreshedOnce = useRef(false);
      useEffect(() => {
        if (!snap || refreshedOnce.current) return undefined;
        refreshedOnce.current = true;
        const gen = Date.parse(snap.meta?.generatedAt || '');
        if (gen && Date.now() - gen < 60_000) return undefined;
        const a = setTimeout(() => loadSnapshot(true), 4000);
        const b = setTimeout(() => loadSnapshot(true), 9000);
        return () => { clearTimeout(a); clearTimeout(b); };
      }, [snap, loadSnapshot]);

      useEffect(() => {
        if (!snapshotAt) return;
        setCountdown(15);
      }, [snapshotAt]);

      useEffect(() => () => clearTimeout(saveTimer.current), []);

      const replaceDb = useCallback((next) => {
        const clean = normalizeDb(next);
        dbRef.current = clean;
        setDb(clean);
        persist(clean);
      }, [persist]);

      return { snap, db, dbRef, ready, error, setError, snapshotAt, savedAt, countdown, loadSnapshot, updateDb, replaceDb };
    }

    function snapshotOk(v) {
      return Boolean(v && Array.isArray(v.stocks) && v.meta);
    }
