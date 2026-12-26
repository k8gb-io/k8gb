// The shared fleet: which clusters are up, which are draining, and the current strategy.
// Views subscribe and render from it. Every fail and restore says who made it, 'visitor' or
// 'story', so only the visitor's own changes are read out to screen readers.
import { CLUSTERS, MODES } from './strategy.js';

export const DRAIN_MS = 2400; // probes fail now, resolvers keep the old answer until the TTL runs out

export function createFleet({
  mode = 'roundRobin', down = [], drainMs = DRAIN_MS, schedule = setTimeout, cancel = clearTimeout,
} = {}) {
  const state = {
    mode: MODES.includes(mode) ? mode : 'roundRobin',
    clusters: CLUSTERS.map(c => ({ id: c.id, up: !down.includes(c.id), draining: false })),
  };
  const listeners = new Set();
  const drains = new Map();
  const find = id => state.clusters.find(c => c.id === id);
  const emit = change => listeners.forEach(fn => fn(state, change));

  function fail(id, by = 'visitor') {
    const c = find(id);
    if (!c || !c.up || c.draining) return;
    c.draining = true;
    emit({ type: 'drain', id, by });
    drains.set(id, schedule(() => {
      drains.delete(id);
      c.draining = false; c.up = false;
      emit({ type: 'down', id, by });
    }, drainMs));
  }

  function restore(id, by = 'visitor') {
    const c = find(id);
    if (!c) return;
    if (c.draining) { cancel(drains.get(id)); drains.delete(id); c.draining = false; emit({ type: 'up', id, by }); return; }
    if (c.up) return;
    c.up = true;
    emit({ type: 'up', id, by });
  }

  return {
    state,
    ups: () => state.clusters.map(c => c.up),
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    setMode(next) {
      if (!MODES.includes(next) || next === state.mode) return;
      state.mode = next;
      emit({ type: 'mode' });
    },
    fail,
    restore,
    toggle(id) { const c = find(id); if (c) (c.up && !c.draining ? fail : restore)(id); },
  };
}

// ?mode=failover&down=eu-west-1,us-east-1&static
export function optionsFromUrl(search) {
  const p = new URLSearchParams(search);
  return {
    mode: p.get('mode') || 'roundRobin',
    down: (p.get('down') || '').split(',').filter(Boolean),
    isStatic: p.has('static'),
  };
}
