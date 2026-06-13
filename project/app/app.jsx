/* global React, ReactDOM, IndigiftData, Header, KpiRow, FiltersBar, FunnelCard,
   ConversionCard, TransactionTable, Pagination, DetailDrawer, ToastStack */
const { useState, useMemo, useEffect, useRef, useCallback } = React;
const DATA = window.IndigiftData;
const PAGE_SIZE = 10;

const todayISO = DATA.toISODate(DATA.range.to);
const DEFAULT_FILTERS = { msisdn: '', category: '', merchant: '', status: '', from: '', to: '', preset: 'all' };

// ── Tweakable accent palettes (each keeps the Engage tint structure) ──────
const ACCENTS = {
  Raspberry: { main: '#C72C65', dark: '#8B1F47', light: '#E486AC', rgb: '199, 44, 101' },
  Violet:    { main: '#8E33FF', dark: '#5119B7', light: '#C684FF', rgb: '142, 51, 255' },
  Cyan:      { main: '#00B8D9', dark: '#006C9C', light: '#61F3F3', rgb: '0, 184, 217' },
  Emerald:   { main: '#22C55E', dark: '#118D57', light: '#77ED8B', rgb: '34, 197, 94' },
};
function accentStyle(key) {
  const a = ACCENTS[key] || ACCENTS.Raspberry;
  return {
    '--primary-main': a.main, '--primary-dark': a.dark, '--primary-light': a.light,
    '--primary-main-rgb': a.rgb,
    '--primary-8':  `rgba(${a.rgb}, 0.08)`, '--primary-12': `rgba(${a.rgb}, 0.12)`,
    '--primary-16': `rgba(${a.rgb}, 0.16)`, '--primary-24': `rgba(${a.rgb}, 0.24)`,
    '--primary-32': `rgba(${a.rgb}, 0.32)`, '--primary-48': `rgba(${a.rgb}, 0.48)`,
  };
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "Raspberry",
  "density": "Comfortable",
  "highlightFailed": false
}/*EDITMODE-END*/;

function presetFrom(preset) {
  if (!preset || preset === 'all') return '';
  const p = { today: 1, '7d': 7, '30d': 30 }[preset];
  const d = new Date(DATA.range.to.getTime() - (p - 1) * 86400000);
  return DATA.toISODate(d);
}

function App() {
  const portal = window.PORTAL || 'client';
  const isInternal = portal === 'internal';

  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sort, setSort] = useState({ key: 'date', dir: 'desc' });
  const [page, setPage] = useState(0);
  const [active, setActive] = useState(null);   // selected txn
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const toastSeq = useRef(0);

  const set = useCallback((patch) => {
    setFilters((f) => {
      const next = { ...f, ...patch };
      if (patch.preset) { next.from = presetFrom(patch.preset); next.to = patch.preset === 'all' ? '' : todayISO; }
      return next;
    });
    setPage(0);
  }, []);

  const onReset = useCallback(() => { setFilters(DEFAULT_FILTERS); setPage(0); }, []);

  // ── effective date window ──
  const fromISO = filters.from || (filters.preset ? presetFrom(filters.preset) : '');
  const toISO = filters.to || (filters.preset && filters.preset !== 'all' ? todayISO : '');

  // ── filtering ──
  const filtered = useMemo(() => {
    const q = filters.msisdn.replace(/[\s-]/g, '').toLowerCase();
    const fromT = fromISO ? new Date(fromISO + 'T00:00:00').getTime() : -Infinity;
    const toT = toISO ? new Date(toISO + 'T23:59:59').getTime() : Infinity;
    return DATA.txns.filter((t) => {
      if (q && !t.msisdn.replace(/[\s-]/g, '').toLowerCase().includes(q)) return false;
      if (filters.category && t.category !== filters.category) return false;
      if (filters.merchant && t.merchant !== filters.merchant) return false;
      if (filters.status && t.status !== filters.status) return false;
      const tt = t.date.getTime();
      if (tt < fromT || tt > toT) return false;
      return true;
    });
  }, [filters, fromISO, toISO]);

  // ── sorting ──
  const sorted = useMemo(() => {
    const arr = [...filtered];
    const { key, dir } = sort;
    const mul = dir === 'asc' ? 1 : -1;
    arr.sort((a, b) => {
      let av = a[key], bv = b[key];
      if (key === 'date') { av = a.date.getTime(); bv = b.date.getTime(); }
      if (typeof av === 'string') return av.localeCompare(bv) * mul;
      return (av - bv) * mul;
    });
    return arr;
  }, [filtered, sort]);

  const stats = useMemo(() => DATA.summarize(filtered), [filtered]);
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const pageRows = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  useEffect(() => { if (page > pageCount - 1) setPage(pageCount - 1); }, [pageCount, page]);

  const onSort = useCallback((key) => {
    setSort((s) => s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: key === 'date' || key === 'amount' || key === 'hpp' || key === 'marginPct' ? 'desc' : 'asc' });
    setPage(0);
  }, []);

  const openRow = useCallback((t) => { setActive(t); setDrawerOpen(true); }, []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const pushToast = useCallback((t) => {
    const id = ++toastSeq.current;
    setToasts((ts) => [...ts, { id, ...t }]);
    return id;
  }, []);
  const dropToast = useCallback((id) => setToasts((ts) => ts.filter((x) => x.id !== id)), []);

  const onExport = useCallback(() => {
    const n = sorted.length;
    const id = pushToast({ type: 'info', icon: 'solar:refresh-bold', spin: true, msg: `Preparing export of <b>${DATA.fmtInt(n)}</b> redemptions…` });
    setTimeout(() => {
      dropToast(id);
      const fid = pushToast({ type: 'success', icon: 'solar:check-circle-bold', msg: `Export ready · <b>redemptions_${todayISO}.csv</b>` });
      setTimeout(() => dropToast(fid), 4200);
    }, 1400);
  }, [sorted, pushToast, dropToast]);

  // count active filters (excludes the default preset)
  const activeCount = ['msisdn', 'category', 'merchant', 'status', 'from', 'to']
    .filter((k) => filters[k]).length + (filters.preset && filters.preset !== 'all' ? 1 : 0);

  return (
    <div className={'app density-' + tw.density.toLowerCase() + (tw.highlightFailed ? ' hl-failed' : '')} style={accentStyle(tw.accent)}>
      <Header portal={portal} />
      <main className="page">
        <div className="page-head">
          <div>
            <div className="eyebrow">Overview</div>
            <h1 className="page-title">Redemption monitoring</h1>
            <div className="page-sub">{DATA.IDENTITY[portal].org} loyalty program · {DATA.fmtDate(DATA.range.from)} – {DATA.fmtDate(DATA.range.to)}</div>
          </div>
          <div className="page-meta">
            <LiveStatus />
          </div>
        </div>

        <KpiRow stats={stats} isInternal={isInternal} />

        <FiltersBar filters={filters} set={set} onReset={onReset} onExport={onExport}
          resultCount={filtered.length} activeCount={activeCount} />

        <div className="split">
          <FunnelCard funnel={DATA.funnel} />
          <ConversionCard c={DATA.conversion} />
        </div>

        <Card title="Redemption transactions"
          subheader={`${DATA.fmtInt(sorted.length)} records${isInternal ? ' · profitability included' : ''}`}
          action={<span className="active-count" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Icon icon="solar:cursor-bold" width={16} style={{ color: 'var(--text-disabled)' }} /> Click a row for detail
          </span>}>
          <TransactionTable rows={pageRows} sort={sort} onSort={onSort} isInternal={isInternal} onRowClick={openRow} />
          <Pagination page={page} pageCount={pageCount} total={sorted.length} pageSize={PAGE_SIZE} onPage={setPage} />
        </Card>
      </main>

      <DetailDrawer txn={active} isInternal={isInternal} open={drawerOpen} onClose={closeDrawer} />
      <ToastStack toasts={toasts} />

      <TweaksPanel>
        <TweakSection label="Appearance" />
        <TweakColor label="Accent" value={ACCENTS[tw.accent].main}
          options={Object.keys(ACCENTS).map((k) => ACCENTS[k].main)}
          onChange={(hex) => setTweak('accent', Object.keys(ACCENTS).find((k) => ACCENTS[k].main === hex))} />
        <TweakRadio label="Density" value={tw.density} options={['Comfortable', 'Compact']}
          onChange={(v) => setTweak('density', v)} />
        <TweakSection label="Table" />
        <TweakToggle label="Highlight failed rows" value={tw.highlightFailed}
          onChange={(v) => setTweak('highlightFailed', v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
