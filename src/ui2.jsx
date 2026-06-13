import D from './data.js'
import { Label, IconButton, Card } from './ds.jsx'
import { Icon, STATUS_COLOR } from './ui.jsx'

/* ─────────────────────────────────────────── Transaction table ───── */
const COLUMNS = [
  { key: 'date', label: 'Redeemed at', sortable: true },
  { key: 'orderId', label: 'Order ID', sortable: true },
  { key: 'msisdn', label: 'MSISDN', sortable: false },
  { key: 'product', label: 'Product', sortable: true },
  { key: 'merchant', label: 'Merchant', sortable: true },
  { key: 'amount', label: 'Amount', sortable: true, num: true },
  { key: 'status', label: 'Status', sortable: true },
];
const INTERNAL_COLS = [
  { key: 'hpp', label: 'HPP', sortable: true, num: true, internal: true },
  { key: 'marginPct', label: 'Margin %', sortable: true, num: true, internal: true },
];

function SortHead({ col, sort, onSort }) {
  const active = sort.key === col.key;
  if (!col.sortable) return <th className={col.num ? 'num' : ''}>{col.label}</th>;
  return (
    <th className={'sortable' + (col.num ? ' num' : '') + (active ? ' sorted' : '') + (col.internal ? ' col-internal' : '')}
      onClick={() => onSort(col.key)}>
      <span className="th-inner">
        {col.label}
        <Icon icon={active ? (sort.dir === 'asc' ? 'solar:alt-arrow-up-bold' : 'solar:alt-arrow-down-bold') : 'solar:sort-vertical-linear'} width={16} />
      </span>
    </th>
  );
}

export function TransactionTable({ rows, sort, onSort, isInternal, onRowClick }) {
  const cols = isInternal
    ? [...COLUMNS.slice(0, 6), ...INTERNAL_COLS, COLUMNS[6]]
    : COLUMNS;
  return (
    <div className="table-wrap">
      <table className="txn">
        <thead>
          <tr>{cols.map((c) => <SortHead key={c.key} col={c} sort={sort} onSort={onSort} />)}</tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={cols.length}>
              <div className="table-empty">
                <Icon icon="solar:inbox-line-linear" width={48} />
                <div style={{ marginTop: 12, fontWeight: 600 }}>No redemptions match your filters</div>
                <div style={{ fontSize: 13 }}>Try widening the date range or clearing a filter.</div>
              </div>
            </td></tr>
          ) : rows.map((t) => (
            <tr key={t.id} className={'row-' + t.status.toLowerCase()} onClick={() => onRowClick(t)}>
              <td>
                <div className="cell-date__d">{D.fmtDate(t.date)}</div>
                <div className="cell-date__t">{D.fmtTime(t.date)}</div>
              </td>
              <td className="cell-order">{t.orderId}</td>
              <td className="cell-msisdn">{t.msisdn}</td>
              <td>
                <div className="cell-product">
                  <span className="cell-product__icon"><Icon icon={D.CATEGORY_ICON[t.category]} width={20} /></span>
                  <span>
                    <div className="cell-product__name">{t.product}</div>
                    <div className="cell-product__merchant">{t.category}</div>
                  </span>
                </div>
              </td>
              <td>{t.merchant}</td>
              <td className="num cell-amount">{D.fmtRp(t.amount)}</td>
              {isInternal ? <td className="num col-internal cell-msisdn">{t.status === 'Success' ? D.fmtRp(t.hpp) : '—'}</td> : null}
              {isInternal ? <td className="num col-internal">{t.status === 'Success' ? <span className="cell-margin-pos">{t.marginPct}%</span> : '—'}</td> : null}
              <td><Label color={STATUS_COLOR[t.status]} startIcon={<Icon icon={D.STATUS_META[t.status].icon} width={14} />}>{t.status}</Label></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ────────────────────────────────────────────────────── Pagination */
export function Pagination({ page, pageCount, total, pageSize, onPage }) {
  if (total === 0) return null;
  const from = page * pageSize + 1;
  const to = Math.min(total, (page + 1) * pageSize);
  const nums = [];
  const win = 1;
  for (let i = 0; i < pageCount; i++) {
    if (i === 0 || i === pageCount - 1 || (i >= page - win && i <= page + win)) nums.push(i);
    else if (nums[nums.length - 1] !== '…') nums.push('…');
  }
  return (
    <div className="pager">
      <span className="pager__info">Showing <b>{from}–{to}</b> of {D.fmtInt(total)} redemptions</span>
      <div className="pager__controls">
        <button className="pg-btn" disabled={page === 0} onClick={() => onPage(page - 1)} aria-label="Previous">
          <Icon icon="eva:arrow-ios-back-fill" width={18} /></button>
        {nums.map((n, i) => n === '…'
          ? <span key={'e' + i} className="pg-btn" style={{ pointerEvents: 'none' }}>…</span>
          : <button key={n} className={'pg-btn' + (n === page ? ' pg-btn--active' : '')} onClick={() => onPage(n)}>{n + 1}</button>)}
        <button className="pg-btn" disabled={page >= pageCount - 1} onClick={() => onPage(page + 1)} aria-label="Next">
          <Icon icon="eva:arrow-ios-forward-fill" width={18} /></button>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────── Drawer ───── */
function DetailRow({ label, value, mono }) {
  return <div><div className="dt-label">{label}</div><div className={'dt-val' + (mono ? ' mono' : '')}>{value}</div></div>;
}

export function DetailDrawer({ txn, isInternal, open, onClose }) {
  const t = txn;
  const meta = t ? D.STATUS_META[t.status] : null;
  const steps = t ? (() => {
    const base = t.date.getTime();
    const arr = [
      { title: 'Redemption requested', time: new Date(base - 90000) },
      { title: 'Points deducted (' + D.fmtInt(t.points) + ' pts)', time: new Date(base - 60000) },
      { title: 'Sent to ' + t.merchant, time: new Date(base - 30000) },
    ];
    if (t.status === 'Success') arr.push({ title: 'Reward delivered', time: t.date });
    else if (t.status === 'Failed') arr.push({ title: 'Failed — ' + t.reason, time: t.date, bad: true });
    else arr.push({ title: 'Awaiting provider confirmation', time: t.date, pending: true });
    return arr;
  })() : [];
  return (
    <>
      <div className={'scrim' + (open ? ' scrim--open' : '')} onClick={onClose} />
      <aside className={'drawer' + (open ? ' drawer--open' : '')} aria-hidden={!open}>
        {t ? (
          <>
            <div className="drawer__head">
              <span className="drawer__title">Redemption detail</span>
              <IconButton aria-label="Close" onClick={onClose}><Icon icon="solar:close-circle-bold" width={24} /></IconButton>
            </div>
            <div className="drawer__body">
              <div className="drawer-hero">
                <span className="drawer-hero__icon"><Icon icon={D.CATEGORY_ICON[t.category]} width={30} /></span>
                <div>
                  <div className="drawer-hero__name">{t.product}</div>
                  <div className="drawer-hero__merchant">{t.category} · {t.merchant}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <div className="dt-label">Amount redeemed</div>
                  <div className="drawer-amount">{D.fmtRp(t.amount)}</div>
                </div>
                <Label color={STATUS_COLOR[t.status]} startIcon={<Icon icon={meta.icon} width={14} />}>{t.status}</Label>
              </div>

              <div className="detail-grid">
                <DetailRow label="Order ID" value={t.orderId} mono />
                <DetailRow label="Redeemed at" value={D.fmtDateTime(t.date)} />
                <DetailRow label="MSISDN" value={t.msisdn} mono />
                <DetailRow label="Account" value={t.user} />
                <DetailRow label="Channel" value={t.channel} />
                <DetailRow label="Points used" value={D.fmtInt(t.points) + ' pts'} mono />
              </div>

              {isInternal ? (
                <div className="profit-box">
                  <div><div className="dt-label">HPP (cost)</div><div className="dt-val mono">{t.status === 'Success' ? D.fmtRp(t.hpp) : '—'}</div></div>
                  <div><div className="dt-label">Margin</div><div className="dt-val mono">{t.status === 'Success' ? D.fmtRp(t.margin) : '—'}</div></div>
                  <div><div className="dt-label">Margin %</div><div className="dt-val mono">{t.status === 'Success' ? t.marginPct + '%' : '—'}</div></div>
                </div>
              ) : null}

              <div>
                <div className="dt-label" style={{ marginBottom: 12 }}>Status timeline</div>
                <div className="timeline">
                  {steps.map((s, i) => (
                    <div className="tl-item" key={i}>
                      <span className="tl-dot">
                        <i style={s.bad ? { background: 'var(--error-main)' } : s.pending ? { background: 'var(--warning-main)' } : null} />
                        <span />
                      </span>
                      <div className="tl-body">
                        <div className="tl-title">{s.title}</div>
                        <div className="tl-time">{D.fmtDateTime(s.time)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : null}
      </aside>
    </>
  );
}

/* ────────────────────────────────────────────────────── Toasts ───── */
export function ToastStack({ toasts }) {
  return (
    <div className="toast-stack">
      {toasts.map((t) => (
        <div key={t.id} className={'toast toast--' + t.type}>
          <Icon icon={t.icon} width={22} className={t.spin ? 'toast__spin' : ''} />
          <div className="toast__body" dangerouslySetInnerHTML={{ __html: t.msg }} />
        </div>
      ))}
    </div>
  );
}
