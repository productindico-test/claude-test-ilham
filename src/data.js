/* Indigift Client Portal — mock data layer (prototype only, no backend) */

// ── Seeded RNG (mulberry32) ────────────────────────────────────────────
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20260610);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const randInt = (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1));

// ── Reward catalog ────────────────────────────────────────────────────
export const CATALOG = [
  { product: 'OVO Top Up',                  category: 'E-Wallet',     merchant: 'OVO',          value: 50000 },
  { product: 'GoPay Top Up',                category: 'E-Wallet',     merchant: 'GoPay',        value: 100000 },
  { product: 'DANA Top Up',                 category: 'E-Wallet',     merchant: 'DANA',         value: 25000 },
  { product: 'Telkomsel Data 5GB',          category: 'Data Package', merchant: 'Telkomsel',    value: 55000 },
  { product: 'Telkomsel Data 10GB',         category: 'Data Package', merchant: 'Telkomsel',    value: 95000 },
  { product: 'Mobile Legends 86 Diamonds',  category: 'Game Voucher', merchant: 'Moonton',      value: 25000 },
  { product: 'Mobile Legends 172 Diamonds', category: 'Game Voucher', merchant: 'Moonton',      value: 49000 },
  { product: 'Garena 70 Shells',            category: 'Game Voucher', merchant: 'Garena',       value: 20000 },
  { product: 'Free Fire 100 Diamonds',      category: 'Game Voucher', merchant: 'Garena',       value: 15000 },
  { product: 'Alfamart Voucher 50K',        category: 'Voucher',      merchant: 'Alfamart',     value: 50000 },
  { product: 'Alfamart Voucher 100K',       category: 'Voucher',      merchant: 'Alfamart',     value: 100000 },
  { product: 'Indomaret Voucher 50K',       category: 'Voucher',      merchant: 'Indomaret',    value: 50000 },
  { product: 'Grab Voucher 25K',            category: 'Voucher',      merchant: 'Grab',         value: 25000 },
  { product: 'Google Play Gift Card 100K',  category: 'Gift Card',    merchant: 'Google Play',  value: 100000 },
  { product: 'Steam Wallet 90K',            category: 'Gift Card',    merchant: 'Steam',        value: 90000 },
];

export const CATEGORY_ICON = {
  'E-Wallet':     'solar:wallet-money-bold-duotone',
  'Data Package': 'solar:signal-bold-duotone',
  'Game Voucher': 'solar:gamepad-bold-duotone',
  'Voucher':      'solar:ticket-sale-bold-duotone',
  'Gift Card':    'solar:gift-bold-duotone',
};

export const STATUS_META = {
  Success: { color: 'success', icon: 'solar:check-circle-bold' },
  Failed:  { color: 'error',   icon: 'solar:close-circle-bold' },
  Pending: { color: 'warning', icon: 'solar:clock-circle-bold' },
};

// ── Status distribution ────────────────────────────────────────────────
const TOTAL = 222, N_SUCCESS = 157, N_FAILED = 13;
const N_PENDING = TOTAL - N_SUCCESS - N_FAILED;
const statusPool = []
  .concat(Array(N_SUCCESS).fill('Success'))
  .concat(Array(N_FAILED).fill('Failed'))
  .concat(Array(N_PENDING).fill('Pending'));
for (let i = statusPool.length - 1; i > 0; i--) {
  const j = Math.floor(rand() * (i + 1));
  [statusPool[i], statusPool[j]] = [statusPool[j], statusPool[i]];
}

const FAIL_REASONS = [
  'Provider timeout', 'Insufficient stock', 'Invalid destination number',
  'Provider rejected transaction', 'Reward temporarily unavailable',
];
const CHANNELS = ['Mobile App', 'Web Portal', 'USSD'];

function msisdn() {
  const mid = ['811', '812', '813', '821', '822', '852', '853'][randInt(0, 6)];
  return '+62 ' + mid + '-' + randInt(1000, 9999) + '-' + randInt(1000, 9999);
}
function userName() {
  const first = ['Budi', 'Siti', 'Andi', 'Dewi', 'Rizky', 'Putri', 'Agus', 'Wulan', 'Fajar', 'Indah', 'Bayu', 'Nadia', 'Eko', 'Maya', 'Dimas'];
  const last = ['Santoso', 'Wijaya', 'Pratama', 'Lestari', 'Nugroho', 'Anggraini', 'Saputra', 'Halim', 'Kusuma', 'Permata'];
  return pick(first) + ' ' + pick(last);
}

// ── Build transactions ─────────────────────────────────────────────────
const now = new Date('2026-06-10T17:40:00');
const DAY = 86400000;
export const txns = [];
for (let i = 0; i < TOTAL; i++) {
  const item = pick(CATALOG);
  const status = statusPool[i];
  const minsAgo = randInt(5, 29 * 24 * 60);
  const date = new Date(now.getTime() - minsAgo * 60000);
  const amount = item.value;
  const costRatio = 0.80 + rand() * 0.13;
  const hpp = status === 'Success' ? Math.round((amount * costRatio) / 100) * 100 : 0;
  const margin = status === 'Success' ? amount - hpp : 0;
  txns.push({
    id: i,
    orderId: 'IGX-' + (260000 + i),
    date,
    msisdn: msisdn(),
    user: userName(),
    product: item.product,
    category: item.category,
    merchant: item.merchant,
    amount,
    hpp,
    margin,
    marginPct: status === 'Success' ? +(margin / amount * 100).toFixed(1) : 0,
    status,
    channel: pick(CHANNELS),
    reason: status === 'Failed' ? pick(FAIL_REASONS) : null,
    points: Math.round(amount / 100),
  });
}
txns.sort((a, b) => b.date - a.date);

// ── Funnel & conversion ────────────────────────────────────────────────
export const funnel = [
  { key: 'whitelisted', label: 'Whitelisted users', desc: 'Eligible to participate', value: 1000, icon: 'solar:users-group-rounded-bold-duotone' },
  { key: 'loggedIn',    label: 'Logged-in users',   desc: 'Successfully signed in',  value: 650,  icon: 'solar:login-3-bold-duotone' },
  { key: 'redeemed',    label: 'Redeemed users',    desc: 'Completed a redemption',  value: 40,   icon: 'solar:hand-money-bold-duotone' },
];
export const conversion = {
  whitelisted: 1000,
  loggedIn: 650,
  redeemed: 40,
  loginRate: 65.0,
  redemptionFromLogin: 6.2,
  overallRate: 4.0,
};

export function summarize(list) {
  let success = 0, failed = 0, pending = 0, value = 0, cost = 0;
  for (const t of list) {
    if (t.status === 'Success') { success++; value += t.amount; cost += t.hpp; }
    else if (t.status === 'Failed') failed++;
    else pending++;
  }
  const margin = value - cost;
  return {
    total: list.length,
    success, failed, pending,
    value, cost, margin,
    successRate: list.length ? +(success / list.length * 100).toFixed(1) : 0,
    marginPct: value ? +(margin / value * 100).toFixed(1) : 0,
  };
}

export const IDENTITY = {
  client:   { org: 'Telkomsel', name: 'Telkomsel Admin', role: 'Client · Read only', initials: 'TA' },
  internal: { org: 'Indigift',  name: 'Arya Wibowo',     role: 'Indigift Ops · Internal', initials: 'AW' },
};

export const fmtInt = (n) => n.toLocaleString('en-US');
export const fmtRp = (n) => 'Rp ' + n.toLocaleString('en-US');
export function fmtRpCompact(n) {
  if (n >= 1e9) return 'Rp ' + (n / 1e9).toFixed(2).replace(/\.?0+$/, '') + 'B';
  if (n >= 1e6) return 'Rp ' + (n / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M';
  if (n >= 1e3) return 'Rp ' + (n / 1e3).toFixed(0) + 'K';
  return 'Rp ' + n;
}
export function fmtDate(d) {
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
export function fmtTime(d) {
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}
export function fmtDateTime(d) { return fmtDate(d) + ' · ' + fmtTime(d); }
export function toISODate(d) { return d.toISOString().slice(0, 10); }

export const categories = [...new Set(CATALOG.map((c) => c.category))];
export const merchants = [...new Set(CATALOG.map((c) => c.merchant))].sort();
export const statuses = ['Success', 'Failed', 'Pending'];
export const range = { from: new Date(now.getTime() - 30 * DAY), to: now };

const IndigiftData = {
  txns, funnel, conversion, summarize,
  CATALOG, categories, merchants, statuses,
  CATEGORY_ICON, STATUS_META, IDENTITY,
  fmtInt, fmtRp, fmtRpCompact, fmtDate, fmtTime, fmtDateTime, toISODate,
  range,
};

export default IndigiftData;
