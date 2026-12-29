    /* --------------------------------------------------------- 应用外壳 */

    function SidebarIcon(props) {
      const active = props && props.active;
      return h('svg', {
        viewBox: '0 0 24 24', width: 20, height: 20,
        style: { display: 'block', color: active ? 'var(--dsw-alias-brand-primary)' : 'currentColor' },
        'aria-hidden': true, focusable: false,
      },
        h('rect', { x: 3, y: 3, width: 9, height: 12, rx: 1, fill: 'currentColor', opacity: 0.9 }),
        h('rect', { x: 14, y: 3, width: 7, height: 7, rx: 1, fill: 'currentColor', opacity: 0.55 }),
        h('rect', { x: 3, y: 17, width: 6, height: 4, rx: 1, fill: 'currentColor', opacity: 0.55 }),
        h('rect', { x: 14, y: 12, width: 7, height: 9, rx: 1, fill: 'currentColor', opacity: 0.9 }),
        h('path', { d: 'M5 12l3-2.6 2.4 2 4-3.4', fill: 'none', stroke: '#ffd400', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }

    function useSystemTheme() {
      const read = () => {
        try {
          return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        } catch {
          return 'dark';
        }
      };
      const [theme, setTheme] = useState(read);
      useEffect(() => {
        let mq;
        try { mq = window.matchMedia('(prefers-color-scheme: light)'); } catch { return undefined; }
        const onChange = () => setTheme(mq.matches ? 'light' : 'dark');
        onChange();
        if (mq.addEventListener) mq.addEventListener('change', onChange);
        else if (mq.addListener) mq.addListener(onChange);
        return () => {
          if (mq.removeEventListener) mq.removeEventListener('change', onChange);
          else if (mq.removeListener) mq.removeListener(onChange);
        };
      }, []);
      return theme;
    }

    function App() {
      const { snap, db, ready, error, setError, snapshotAt, savedAt, countdown, loadSnapshot, updateDb, replaceDb } = useAppData();
      const { toasts, push } = useToasts();
      const [tab, setTab] = useState('map');
      const [inds, setInds] = useState(null);
      const [filterOpen, setFilterOpen] = useState(false);
      const [alertsOpen, setAlertsOpen] = useState(false);
      const [alertCode, setAlertCode] = useState('');
      const [klineCode, setKlineCode] = useState(null);
      const [locate, setLocate] = useState(null);
      const [dataMenu, setDataMenu] = useState(false);
      const [settingsOpen, setSettingsOpen] = useState(false);
      const indsInit = useRef(false);
      const systemTheme = useSystemTheme();

      const byCode = useMemo(() => new Map((snap?.stocks || []).map((s) => [s.code, s])), [snap]);
      const lang = normalizeLang(db.settings.lang);
      setLang(lang);
      const themePref = ['system', 'light', 'dark'].includes(db.settings.theme) ? db.settings.theme : 'system';
      const effectiveTheme = themePref === 'system' ? systemTheme : themePref;

      const period = db.settings.period || 'day';
      // 快照刚从随包种子回退时（generatedAt 很旧）先别按旧交易日建周/月基准，等实时快照到位
      const snapFresh = snap && Date.now() - (Date.parse(snap.meta?.generatedAt || '') || 0) < 3600e3;
      const periodTradeDate = snapFresh ? snap.meta.tradeDate : '';
      const periodQuery = usePeriodData(period, periodTradeDate);
      const periodReady = period === 'day'
        || Boolean(periodQuery.data?.ready && periodQuery.data.tradeDate === snap?.meta?.tradeDate);
      const mapSnap = useMemo(() => {
        if (period === 'day' || !periodReady || !snap) return snap;
        const bases = periodQuery.data?.[period]?.bases;
        return (bases && buildPeriodView(snap, bases)) || snap;
      }, [snap, period, periodReady, periodQuery.data]);
      const periodState = period === 'day' ? null : {
        ready: periodReady,
        loading: periodQuery.loading,
        error: periodQuery.error,
        done: periodQuery.done,
        total: periodQuery.total,
        retry: periodQuery.retry,
        since: periodQuery.data?.[period]?.since || '',
      };

      useEffect(() => {
        if (!snap || indsInit.current) return;
        indsInit.current = true;
        setInds(new Set(snap.industries.map((i) => i.name)));
      }, [snap]);

      useEffect(() => {
        const onDoc = (e) => {
          if (!e.target.closest?.('.ind-wrap')) setFilterOpen(false);
          if (!e.target.closest?.('.data-menu')) setDataMenu(false);
          if (!e.target.closest?.('.settings-wrap')) setSettingsOpen(false);
        };
        document.addEventListener('click', onDoc);
        return () => document.removeEventListener('click', onDoc);
      }, []);

      useEffect(() => {
        const onKey = (e) => {
          if (e.key !== 'Escape') return;
          setKlineCode(null);
          setAlertsOpen(false);
          setFilterOpen(false);
          setDataMenu(false);
          setSettingsOpen(false);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
      }, []);

      /* 组合净值：每个交易日记录一次浮动盈亏率 */
      useEffect(() => {
        if (!snap || !db.holdings.length) return;
        const t = computeTotals(snap, db);
        const date = snap.meta.tradeDate;
        const pct = Number((t.plPct ?? 0).toFixed(2));
        const mv = Math.round(t.mv);
        const pl = Math.round(t.pl);
        const rec = db.equity.find((e) => e.d === date);
        if (rec && rec.plPct === pct && rec.mv === mv && rec.pl === pl) return;
        updateDb((d) => {
          const list = d.equity.filter((e) => e.d !== date);
          list.push({ d: date, mv, pl, plPct: pct });
          list.sort((a, b) => a.d.localeCompare(b.d));
          return { ...d, equity: list.slice(-180) };
        });
      }, [snap, db, updateDb]);

      /* 预警：快照刷新后检查 */
      useEffect(() => {
        if (!snap || !db.alerts.length) return;
        const now = Date.now();
        const fired = [];
        for (const a of db.alerts) {
          if (!a.on) continue;
          const s = byCode.get(a.code);
          if (!s) continue;
          const v = a.kind === 'pct' ? s.pct : s.price;
          if (v == null) continue;
          const hit = a.op === '>=' ? v >= a.value : v <= a.value;
          if (!hit) continue;
          if (a.last && now - a.last < 30 * 60e3) continue;
          fired.push({ id: a.id, at: now, code: a.code, name: s.name, cond: condText(a), price: s.price, pct: s.pct });
        }
        if (!fired.length) return;
        updateDb((d) => ({
          ...d,
          alerts: d.alerts.map((a) => {
            const f = fired.find((x) => x.id === a.id);
            return f ? { ...a, last: f.at } : a;
          }),
          alertLog: [
            ...fired.map((f) => ({ t: f.at, code: f.code, name: f.name, cond: f.cond, price: f.price, pct: f.pct })),
            ...d.alertLog,
          ].slice(0, 100),
        }));
        for (const f of fired) {
          push('预警触发 · ' + f.name, `${f.cond}，现价 ${fmtPrice(f.price)}（${fmtPct(f.pct)}）`);
        }
      }, [snap, db.alerts, byCode, updateDb, push]);

      const openAlerts = (code) => {
        setAlertCode(code || '');
        setAlertsOpen(true);
      };
      const locateTo = (code) => {
        setTab('map');
        setLocate({ code, n: Date.now() });
      };

      const exportData = () => {
        const body = {
          app: 'dsh-stock-flick',
          version: 1,
          exportedAt: new Date().toISOString(),
          watch: db.watch, holdings: db.holdings, trades: db.trades,
          alerts: db.alerts, alertLog: db.alertLog, equity: db.equity, settings: db.settings,
        };
        const blob = new Blob([JSON.stringify(body, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `stock-flick-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
        setDataMenu(false);
        push('已导出', '自选、持仓、流水、预警会存成 JSON');
      };

      const importData = async (file) => {
        if (!file) return;
        try {
          const text = await readFileText(file);
          const raw = JSON.parse(text);
          const next = normalizeDb(raw);
          replaceDb(next);
          push('已导入数据', `自选 ${next.watch.length} · 持仓 ${next.holdings.length} · 流水 ${next.trades.length}`);
        } catch (e) {
          push('导入失败', e.message);
        }
        setDataMenu(false);
      };

      const alertOn = db.alerts.filter((a) => a.on).length;
      const meta = snap?.meta;
      const indTotal = snap?.industries.length || 0;
      const indOn = inds ? inds.size : indTotal;

      const themeOptions = [['light', '浅色'], ['dark', '深色'], ['system', '跟随系统']];
      const langOptions = [['zh-Hans', '简体中文'], ['zh-Hant', '繁体中文'], ['en', 'English']];

      return h('div', { className: 'sf-app', 'data-theme': effectiveTheme, lang: lang },
        h('header', { id: 'top' },
          h('div', { className: 'brand' }, 'stock flick', h('span', { className: 'tag' }, 'P2')),
          h('nav', { className: 'tabs' },
            h('button', { className: tab === 'map' ? 'on' : '', onClick: () => setTab('map') }, '云图'),
            h('button', { className: tab === 'watch' ? 'on' : '', onClick: () => setTab('watch') },
              '自选', h('span', { className: 'n' }, db.watch.length)),
            h('button', { className: tab === 'hold' ? 'on' : '', onClick: () => setTab('hold') },
              '持仓', h('span', { className: 'n' }, db.holdings.length)),
          ),
          tab === 'map' ? h('div', { id: 'mapTools' },
            h('div', { className: 'seg' },
              [['nmc', '流通市值'], ['mktcap', '总市值'], ['amount', '成交额']].map(([k, l]) => h('button', {
                key: k, className: db.settings.metric === k ? 'on' : '',
                onClick: () => updateDb((d) => ({ ...d, settings: { ...d.settings, metric: k } })),
              }, l)),
            ),
            h('div', { className: 'seg' },
              [['day', '今日'], ['week', '本周'], ['month', '本月']].map(([k, l]) => h('button', {
                key: k,
                className: period === k ? 'on' : '',
                title: k === 'day' ? '今日涨跌幅' : k === 'week'
                  ? '本周涨跌幅：自上周最后一个交易日收盘起'
                  : '本月涨跌幅：自上个月最后一个交易日收盘起',
                onClick: () => updateDb((d) => ({ ...d, settings: { ...d.settings, period: k } })),
              }, l)),
            ),
            h('div', { className: 'ind-wrap' },
              h('button', {
                className: 'btn',
                onClick: (e) => { e.stopPropagation(); setFilterOpen((v) => !v); },
              }, '行业 ', h('span', { className: 'n' }, `${indOn}/${indTotal}`), ' ▾'),
              filterOpen && snap ? h(IndustryPanel, {
                snap: mapSnap, inds: inds || new Set(), setInds, onClose: () => setFilterOpen(false),
              }) : null,
            ),
          ) : null,
          h('div', { className: 'right' },
            h('button', {
              className: 'btn bell' + (alertOn ? ' on' : ''),
              onClick: () => openAlerts(''),
            }, '预警 ', h('span', { className: 'n' }, alertOn)),
            h('button', { className: 'btn', title: '立即刷新快照', onClick: () => loadSnapshot(true) }, '刷新'),
            h('div', { className: 'settings-wrap', style: { position: 'relative' } },
              h('button', {
                className: 'btn', title: '设置',
                onClick: (e) => { e.stopPropagation(); setSettingsOpen((v) => !v); },
              }, '⚙ ', '设置'),
              settingsOpen ? h('div', {
                className: 'dropdown settings-menu',
                style: { right: 0, top: 34, width: 250, padding: 10 },
                onClick: (e) => e.stopPropagation(),
              },
                h('div', { className: 'settings-title' }, '外观'),
                h('div', { className: 'seg settings-options' },
                  themeOptions.map(([k, l]) => h('button', {
                    key: k, type: 'button', className: themePref === k ? 'on' : '',
                    onClick: () => updateDb((d) => ({ ...d, settings: { ...d.settings, theme: k } })),
                  }, l)),
                ),
                h('div', { className: 'settings-title', style: { marginTop: 12 } }, '语言'),
                h('div', { className: 'seg settings-options' },
                  langOptions.map(([k, l]) => h('button', {
                    key: k, type: 'button', className: lang === k ? 'on' : '',
                    onClick: () => updateDb((d) => ({ ...d, settings: { ...d.settings, lang: k } })),
                  }, l)),
                ),
              ) : null,
            ),
            h('div', { className: 'data-menu', style: { position: 'relative' } },
              h('button', {
                className: 'btn', title: '数据',
                onClick: (e) => { e.stopPropagation(); setDataMenu((v) => !v); },
              }, '⋯'),
              dataMenu ? h('div', { className: 'dropdown', style: { right: 0, top: 34, width: 190, padding: 6 } },
                h('div', { className: 'inditem', style: { cursor: 'pointer' }, onClick: exportData }, '导出 JSON'),
                h('label', { className: 'inditem', style: { cursor: 'pointer' } }, '导入 JSON',
                  h('input', {
                    type: 'file', accept: '.json', hidden: true,
                    onChange: (e) => { importData(e.target.files?.[0]); e.target.value = ''; },
                  }),
                ),
              ) : null,
            ),
            h('div', { id: 'status' },
              meta ? [
                h('b', { key: 't' }, meta.session || '—'),
                h('span', { key: 'g', className: 'mono', style: { marginLeft: 6 } },
                  meta.generatedAt ? meta.generatedAt.slice(11, 19) : '—'),
                h('span', { key: 'c', className: 'mono', style: { marginLeft: 6, color: 'var(--dim2)' } }, `${countdown}s`),
                savedAt ? h('span', { key: 's', title: '已保存', style: { marginLeft: 6, color: 'var(--down)' } }, '●') : null,
              ] : h('span', { key: 'w' }, ready ? '等待快照…' : '连接 Host…'),
            ),
          ),
        ),
        h('div', { className: 'sf-view' + (tab === 'map' ? '' : ' hide') },
          h(MapView, {
            snap: mapSnap, daySnap: snap, period, periodState,
            db, updateDb, inds, setInds,
            metric: db.settings.metric,
            pushToast: push,
            onKline: setKlineCode,
            onOpenAlerts: openAlerts,
            onLocate: locateTo,
            locate,
            active: tab === 'map',
            overlayOpen: Boolean(klineCode) || alertsOpen,
          }),
        ),
        tab === 'watch' ? h(WatchView, {
          snap, db, updateDb, pushToast: push,
          onLocate: locateTo,
          onKline: setKlineCode,
          onOpenAlerts: openAlerts,
          locateCode: locate?.code || null,
        }) : null,
        tab === 'hold' ? h(HoldView, {
          snap, db, updateDb, pushToast: push,
          onKline: setKlineCode,
        }) : null,
        h(AlertsDrawer, {
          open: alertsOpen, onClose: () => setAlertsOpen(false),
          snap, db, updateDb, pushToast: push, presetCode: alertCode,
        }),
        klineCode && snap ? h(KlineModal, {
          key: klineCode, code: klineCode, snap, db,
          onClose: () => setKlineCode(null),
        }) : null,
        h(Toasts, { toasts }),
        h(ErrBar, { error, onClose: () => setError('') }),
      );
    }

    const inject = ['slots'];

    function injectCss() {
      if (typeof document === 'undefined') return;
      const id = 'dsh-stock-flick/app.css';
      let tag = document.querySelector(`style[data-plugin-css="${id}"]`);
      if (!tag) {
        tag = document.createElement('style');
        tag.dataset.plugin = 'dsh-stock-flick';
        tag.dataset.pluginCss = id;
        document.head.appendChild(tag);
      }
      if (tag.textContent !== CSS) tag.textContent = CSS;
    }

    function apply(ctx) {
      injectCss();
      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: 'stock-flick',
        order: 30,
        label: () => 'stock flick',
      }, SidebarIcon));

      const Page = () => h(App);
      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: 'stock-flick',
      }, Page));
    }
