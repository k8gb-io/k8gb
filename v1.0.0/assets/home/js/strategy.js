// The strategy model every view renders from. Pure functions, no DOM, so it is testable in Node.
// `ups` is always an array of booleans in CLUSTERS order.

export const CLUSTERS = [
  { id: 'eu-west-1',  ip: '10.0.4.17', weight: 40 },
  { id: 'us-east-1',  ip: '10.1.8.27', weight: 30 },
  { id: 'ap-south-1', ip: '10.2.6.40', weight: 20 },
  { id: 'us-west-2',  ip: '10.3.2.91', weight: 10 },
];
export const MODES = ['roundRobin', 'weighted', 'failover', 'geoip'];
export const PRIMARY = 'eu-west-1';

const indexOf = id => CLUSTERS.findIndex(c => c.id === id);
const healthy = ups => ups.flatMap((up, i) => (up ? [i] : []));

// Failover: the primary alone while it is healthy, otherwise every other healthy cluster.
const failoverTargets = ups => (ups[indexOf(PRIMARY)] ? [indexOf(PRIMARY)] : healthy(ups));

// Integer percentages that always sum to 100 (largest remainder, ties go to fleet order).
function toPercent(values) {
  const sum = values.reduce((a, b) => a + b, 0);
  if (!sum) return values.map(() => 0);
  const exact = values.map(v => (v / sum) * 100);
  const out = exact.map(Math.floor);
  let left = 100 - out.reduce((a, b) => a + b, 0);
  const byRemainder = exact.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, i] of byRemainder) { if (left-- <= 0) break; out[i] += 1; }
  return out;
}

// Share of traffic per cluster as integer percent, or null when there is no global split (GeoIP).
export function shares(mode, ups) {
  if (mode === 'geoip') return null;
  if (mode === 'failover') {
    const targets = failoverTargets(ups);
    return toPercent(ups.map((_, i) => (targets.includes(i) ? 1 : 0)));
  }
  return toPercent(ups.map((up, i) => (up ? (mode === 'weighted' ? CLUSTERS[i].weight : 1) : 0)));
}

// The A records a resolver gets back, as cluster indexes in answer order.
// tick: TTL periods elapsed (records rotate). rand: 0..1 draw (weighted). caller: region id (GeoIP).
export function answer(mode, ups, { tick = 0, rand = 0, caller = 'eu-west-1' } = {}) {
  const live = healthy(ups);
  if (!live.length) return [];
  // the cluster in the caller's region, or every healthy one when that region has none
  if (mode === 'geoip' && ups[indexOf(caller)]) return [indexOf(caller)];
  if (mode === 'weighted') {
    const byWeight = [...live].sort((a, b) => CLUSTERS[b].weight - CLUSTERS[a].weight || a - b);
    const total = live.reduce((s, i) => s + CLUSTERS[i].weight, 0);
    let point = rand * total;
    const first = live.find(i => (point -= CLUSTERS[i].weight) < 0) ?? live[live.length - 1];
    return [first, ...byWeight.filter(i => i !== first)];
  }
  const targets = mode === 'failover' ? failoverTargets(ups) : live;
  const start = tick % targets.length;
  return [...targets.slice(start), ...targets.slice(0, start)];
}

// One line on what the strategy does with the clusters as they are now ([{ id, up, draining }]).
export function hintFor(mode, clusters) {
  const ups = clusters.map(c => c.up), live = healthy(ups);
  if (!live.length) return 'No healthy cluster is left to answer.';
  if (live.length === 1) return `Only ${CLUSTERS[live[0]].id} is healthy, so it gets every query.`;
  if (mode === 'weighted') return `Traffic splits ${shares(mode, ups).filter((_, i) => ups[i]).join(' / ')} by weight.`;
  if (mode === 'geoip') return live.length === ups.length ? 'Each caller gets the cluster in its own region.' : 'Callers whose region is out get every healthy cluster.';
  if (mode === 'failover') {
    const primary = clusters[indexOf(PRIMARY)];
    return primary.up && !primary.draining ? `${PRIMARY} takes everything while it is healthy.` : `${PRIMARY} is out. The other healthy clusters take over.`;
  }
  return 'Every healthy cluster takes a turn.';
}

// A rough guess at the caller's region from their time zone. k8gb itself uses EDNS client subnet.
export function regionForTimeZone(tz = '') {
  if (/^America\/(Los_Angeles|Vancouver|Tijuana|Denver|Phoenix|Boise|Anchorage|Edmonton|Whitehorse)$|^Pacific\/Honolulu$/.test(tz)) return 'us-west-2';
  if (/^America\//.test(tz)) return 'us-east-1';
  if (/^(Asia|Australia|Indian|Pacific)\//.test(tz)) return 'ap-south-1';
  return 'eu-west-1';
}
