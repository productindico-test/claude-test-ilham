/* global React, IndigiftData */
const { useState, useMemo, useEffect, useRef } = React;
const DS = window.IndicoEngageDesignSystem_4ab909;
const { Button, Avatar, Label, Card } = DS;
const D = window.IndigiftData;

const Icon = ({ icon, width = 20, ...rest }) =>
  React.createElement('iconify-icon', { icon, width, ...rest });

const STATUS_COLOR = { Success: 'success', Failed: 'error', Pending: 'warning' };

/* ──────────────────────────────────────────────────── Live status ───── */
function LiveStatus() {
  const [lastSync, setLastSync] = useState(() => new Date());
  const [now, setNow] = useState(() => new Date());
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 1000);
    const sync = setInterval(() => {
      setSyncing(true);
      setTimeout(() => { setLastSync(new Date()); setSyncing(false); }, 850);
    }, 10000);
    return () => { clearInterval(tick); clearInterval(sync); };
  }, []);

  const ago = Math.max(0, Math.round((now - lastSync) / 1000));
  const rel = ago < 3 ? 'just now' : ago < 60 ? ago + 's ago' : Math.floor(ago / 60) + 'm ago';

  return (
    <div className={'live-status' + (syncing ? ' is-syncing' : '')} title={'Live data · last synced ' + D.fmtTime(lastSync)}>
      <span className="live-status__dot" aria-hidden="true" />
      <span className="live-status__label">Live data</span>
      <span className="live-status__sep" aria-hidden="true">·</span>
      {syncing
        ? <span className="live-status__sync"><Icon icon="solar:refresh-bold" width={14} /> syncing…</span>
        : <span className="live-status__time">updated {rel}</span>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── Header ───── */
function Header({ portal }) {
  const isInternal = portal === 'internal';
  const id = D.IDENTITY[portal];
  const other = isInternal ? 'Indigift Client Portal.html' : 'Indigift Internal Portal.html';
  return (
    <header className="app-header">
      <a className="brand" href={portal === 'internal' ? 'Indigift Internal Portal.html' : 'Indigift Client Portal.html'}>
        <img className="brand__logo" src={(window.__resources && window.__resources.logo) || 'app/logo-indigift.svg'}
          alt={isInternal ? 'Indigift Internal Portal' : 'Indigift Client Portal'} />
        <span className="brand__divider" />
        <span className="brand__sub">{isInternal ? 'Internal Portal' : 'Client Portal'}</span>
      </a>

      <span className="header-spacer" />

      <div className="header-actions">
        <a className="view-switch" href={other}>
          <Icon icon="solar:transfer-horizontal-bold" width={18} />
          {isInternal ? 'Switch to Client view' : 'Switch to Internal view'}
        </a>
        <span className="brand__divider" />
        <div className="user-chip">
          <div className="user-chip__meta">
            <div className="user-chip__name">{id.name}</div>
            <div className="user-chip__role">{id.role}</div>
          </div>
          <Avatar name={id.name} status="online" />
        </div>
      </div>
    </header>
  );
}

/* ─────────────────────────────────────────────────────────── KPI ──────── */
function KpiCard({ label, value, sub, icon, kMain, kSoft, delta }) {
  return (
    <div className="kpi" style={{ '--k-main': kMain, '--k-soft': kSoft }}>
      <div className="kpi__top">
        <span className="kpi__label">{label}</span>
        <span className="kpi__icon"><Icon icon={icon} width={24} /></span>
      </div>
      <div className="kpi__value">{value}</div>
      {sub ? <div className="kpi__sub">{sub}</div> : null}
      {delta ? (
        <span className={'kpi__delta'}>
          <span className={delta.dir === 'up' ? 'delta-up' : delta.dir === 'down' ? 'delta-down' : ''}>
            <Icon icon={delta.dir === 'up' ? 'solar:alt-arrow-up-linear' : 'solar:alt-arrow-down-linear'} width={16} />
          </span>
          <b className={delta.dir === 'up' ? 'delta-up' : 'delta-down'}>{delta.text}</b>
          <span>{delta.note}</span>
        </span>
      ) : null}
    </div>
  );
}

function KpiRow({ stats, isInternal }) {
  const cards = [
    { label: 'Total redemptions', value: D.fmtInt(stats.total), icon: 'solar:bag-check-bold-duotone',
      kMain: 'var(--primary-main)', kSoft: 'var(--primary-8)',
      delta: { dir: 'up', text: '+8.2%', note: 'vs last 30 days' } },
    { label: 'Successful', value: D.fmtInt(stats.success), sub: stats.successRate + '% success rate',
      icon: 'solar:check-circle-bold-duotone', kMain: 'var(--success-main)', kSoft: 'rgba(var(--success-main-rgb),.12)',
      delta: { dir: 'up', text: '+6.1%', note: 'vs last 30 days' } },
    { label: 'Failed', value: D.fmtInt(stats.failed), sub: (stats.total ? (stats.failed / stats.total * 100).toFixed(1) : 0) + '% of volume',
      icon: 'solar:close-circle-bold-duotone', kMain: 'var(--error-main)', kSoft: 'rgba(var(--error-main-rgb),.12)',
      delta: { dir: 'down', text: '-1.4%', note: 'vs last 30 days' } },
    { label: 'Total redeemed value', value: D.fmtRpCompact(stats.value), sub: D.fmtRp(stats.value),
      icon: 'solar:wallet-money-bold-duotone', kMain: 'var(--info-main)', kSoft: 'rgba(var(--info-main-rgb),.12)',
      delta: { dir: 'up', text: '+11.7%', note: 'vs last 30 days' } },
  ];
  if (isInternal) {
    cards.push({
      label: 'Gross margin', value: D.fmtRpCompact(stats.margin), sub: stats.marginPct + '% margin · HPP ' + D.fmtRpCompact(stats.cost),
      icon: 'solar:chart-2-bold-duotone', kMain: 'var(--secondary-main)', kSoft: 'rgba(var(--secondary-main-rgb),.12)',
      delta: { dir: 'up', text: '+3.9%', note: 'vs last 30 days' },
    });
  }
  return (
    <div className={'kpi-grid' + (isInternal ? ' kpi-grid--5' : '')}>
      {cards.map((c, i) => <KpiCard key={i} {...c} />)}
    </div>
  );
}

/* ─────────────────────────────────────────────────────── Filters ──────── */
function Field({ label, children }) {
  return <label className="fld"><span className="fld__label">{label}</span>{children}</label>;
}
function Select({ value, onChange, options, allLabel }) {
  return (
    <div className="ig-control ig-select-wrap">
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{allLabel}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <Icon icon="eva:chevron-down-fill" width={18} className="chev" />
    </div>
  );
}

const PRESETS = [
  { key: 'all', label: 'All time', days: null },
  { key: 'today', label: 'Today', days: 1 },
  { key: '7d', label: '7 days', days: 7 },
  { key: '30d', label: '30 days', days: 30 },
];

function FiltersBar({ filters, set, onReset, onExport, resultCount, activeCount }) {
  return (
    <Card title="Filters" subheader="Refine the redemption activity below"
      action={<Button startIcon={<Icon icon="solar:export-bold" width={18} />} onClick={onExport}>Export CSV</Button>}>
      <div className="filters__row">
        <Field label="MSISDN">
          <div className="ig-control">
            <Icon icon="solar:phone-bold" width={20} />
            <input value={filters.msisdn} placeholder="Search number…"
              onChange={(e) => set({ msisdn: e.target.value })} />
          </div>
        </Field>
        <Field label="Category"><Select value={filters.category} onChange={(v) => set({ category: v })} options={D.categories} allLabel="All categories" /></Field>
        <Field label="Merchant"><Select value={filters.merchant} onChange={(v) => set({ merchant: v })} options={D.merchants} allLabel="All merchants" /></Field>
        <Field label="Status"><Select value={filters.status} onChange={(v) => set({ status: v })} options={D.statuses} allLabel="All statuses" /></Field>
        <Field label="Start date">
          <div className="ig-control"><Icon icon="solar:calendar-minimalistic-bold" width={20} />
            <input type="date" value={filters.from} onChange={(e) => set({ from: e.target.value, preset: '' })} /></div>
        </Field>
        <Field label="End date">
          <div className="ig-control"><Icon icon="solar:calendar-minimalistic-bold" width={20} />
            <input type="date" value={filters.to} onChange={(e) => set({ to: e.target.value, preset: '' })} /></div>
        </Field>
      </div>
      <div className="filters__foot">
        <div className="presets">
          {PRESETS.map((p) => (
            <button key={p.key} className={'preset' + (filters.preset === p.key ? ' preset--active' : '')}
              onClick={() => set({ preset: p.key })}>{p.label}</button>
          ))}
        </div>
        <div className="filters__actions">
          <span className="active-count">
            {activeCount > 0 ? <><b>{activeCount}</b> filter{activeCount > 1 ? 's' : ''} active · </> : null}
            <b>{D.fmtInt(resultCount)}</b> result{resultCount === 1 ? '' : 's'}
          </span>
          <Button variant="text" color="inherit" startIcon={<Icon icon="solar:restart-bold" width={18} />} onClick={onReset}>Reset</Button>
        </div>
      </div>
    </Card>
  );
}

/* ─────────────────────────────────────────────────────── Funnel ───────── */
function FunnelCard({ funnel }) {
  const max = funnel[0].value;
  return (
    <Card title="Funnel conversion" subheader="From eligibility to first redemption">
      <div className="funnel">
        {funnel.map((s, i) => {
          const prev = i > 0 ? funnel[i - 1].value : null;
          const drop = prev ? (s.value / prev * 100).toFixed(1) : null;
          return (
            <React.Fragment key={s.key}>
              {prev ? (
                <span className="funnel-drop">
                  <Icon icon="solar:alt-arrow-down-bold" width={13} />
                  {drop}% continue from previous step
                </span>
              ) : null}
              <div className="funnel-step">
                <span className="funnel-step__icon"><Icon icon={s.icon} width={24} /></span>
                <div className="funnel-step__main">
                  <div className="funnel-step__head">
                    <span className="funnel-step__label">{s.label} <span className="funnel-step__desc">· {s.desc}</span></span>
                    <span className="funnel-step__val">{D.fmtInt(s.value)}</span>
                  </div>
                  <div className="funnel-bar">
                    <div className="funnel-bar__fill" style={{ width: (s.value / max * 100) + '%' }} />
                  </div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </Card>
  );
}

/* ──────────────────────────────────────────────── Conversion summary ──── */
function ConversionCard({ c }) {
  const rows = [
    { label: 'Whitelisted users', val: D.fmtInt(c.whitelisted) },
    { label: 'Logged-in users', val: D.fmtInt(c.loggedIn) },
    { label: 'Redeemed users', val: D.fmtInt(c.redeemed) },
    { label: 'Login rate', val: c.loginRate + '%', rate: true },
    { label: 'Redemption rate from login', val: c.redemptionFromLogin + '%', rate: true },
  ];
  return (
    <Card title="Conversion summary" subheader="Adoption at a glance">
      <div className="conv-ring">
        <div className="ring" style={{ '--p': c.overallRate, position: 'relative' }}>
          <div className="ring__hole">{c.overallRate}%</div>
        </div>
        <div className="conv-ring__meta">
          <span className="conv-ring__title">Overall redemption rate</span>
          <span className="conv-ring__desc">Of {D.fmtInt(c.whitelisted)} whitelisted users, {D.fmtInt(c.redeemed)} have redeemed a reward.</span>
        </div>
      </div>
      <div className="conv">
        {rows.map((r, i) => (
          <div key={i} className={'conv-row' + (r.rate ? ' conv-rate' : '')}>
            <span className="conv-row__label">{r.label}</span>
            <span className="conv-row__val">{r.val}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

Object.assign(window, { Icon, Header, LiveStatus, KpiRow, FiltersBar, FunnelCard, ConversionCard, Select, Field, STATUS_COLOR, PRESETS });
