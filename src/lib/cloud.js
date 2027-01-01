import { supabase } from './supabase'
const TABLES = ['goals', 'habits', 'journal', 'check_ins', 'habit_days']
const KEYS = { goals: ['id'], habits: ['id'], journal: ['id'], check_ins: ['goal_id', 'month'], habit_days: ['habit_id', 'day'] }

function toRows(db) {
  const list = db.list.filter(r => !r.example), habits = db.habits.filter(h => !h.example)
  return {
    goals: list.map(r => ({ id: r.id, title: r.title, why: r.why || '', cat: r.cat || null })),
    habits: habits.map(h => ({ id: h.id, name: h.name })),
    journal: db.journal.filter(e => !e.example).map(e => ({ id: e.id, date: e.date, mood: e.mood || '', text: e.text })),
    check_ins: list.flatMap(r => Object.entries(r.checks).filter(([, c]) => c.s).map(([m, c]) => ({ goal_id: r.id, month: +m, status: c.s, note: c.n || '' }))),
    habit_days: habits.flatMap(h => Object.keys(h.days).filter(d => h.days[d]).map(day => ({ habit_id: h.id, day })))
  }
}

async function readAll(table) {
  const rows = []
  for (let from = 0; ; from += 1000) {
    let q = supabase.from(table).select('*')
    KEYS[table].forEach(k => { q = q.order(k) })
    const { data, error } = await q.range(from, from + 999)
    if (error) throw error
    rows.push(...data)
    if (data.length < 1000) return rows
  }
}

export async function fetchDb() {
  const [g, h, j, c, d] = await Promise.all(TABLES.map(readAll))
  return { v: 1, examplesCleared: true,
    list: g.map(r => ({ id: r.id, title: r.title, why: r.why, cat: r.cat || undefined, checks: Object.fromEntries(c.filter(x => x.goal_id === r.id).map(x => [x.month, { s: x.status, n: x.note }])) })),
    habits: h.map(r => ({ id: r.id, name: r.name, days: Object.fromEntries(d.filter(x => x.habit_id === r.id).map(x => [x.day, true])) })),
    journal: j.map(({ id, date, mood, text }) => ({ id, date, mood, text })).sort((a, b) => b.id - a.id) }
}

// Writes only the rows that changed between two snapshots.
export async function pushChanges(userId, before, after) {
  const a = toRows(before), b = toRows(after)
  const id = (t, r) => KEYS[t].map(k => r[k]).join('|')
  const ok = ({ error }) => { if (error) throw error }
  for (const t of TABLES) {
    const old = new Map(a[t].map(r => [id(t, r), JSON.stringify(r)]))
    const changed = b[t].filter(r => old.get(id(t, r)) !== JSON.stringify(r)).map(r => ({ ...r, user_id: userId }))
    if (changed.length) ok(await supabase.from(t).upsert(changed, { onConflict: ['user_id', ...KEYS[t]].join(',') }))
  }
  for (const t of [...TABLES].reverse()) {
    const keep = new Set(b[t].map(r => id(t, r)))
    for (const r of a[t].filter(r => !keep.has(id(t, r)))) ok(await supabase.from(t).delete().match(Object.fromEntries(KEYS[t].map(k => [k, r[k]]))))
  }
}
