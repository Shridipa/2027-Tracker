export const count = (r, s) => Object.values(r.checks).filter(c => !s || c.s === s).length
// Only months marked Done count, out of 12 per resolution.
export const momentum = list => list.length ? Math.floor(list.reduce((a, r) => a + count(r, 'done'), 0) / (12 * list.length) * 100) : 0
