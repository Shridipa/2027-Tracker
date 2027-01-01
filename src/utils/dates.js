export const isFuture = m => new Date(2027, m, 1) > new Date()
export const dayKey = (ago = 0) => { const n = new Date(), d = new Date(n.getFullYear(), n.getMonth(), n.getDate() - ago); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
export const pretty = k => new Date(k + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
// An unticked today does not break a streak until the day is over.
export const streak = days => { let i = days[dayKey()] ? 0 : 1, n = 0; while (days[dayKey(i++)]) n++; return n }
export const longest = days => { let best = 0, run = 0, prev; Object.keys(days).filter(k => days[k]).sort().forEach(k => { const t = Date.parse(k); run = prev && t - prev === 864e5 ? run + 1 : 1; prev = t; best = Math.max(best, run) }); return best }
