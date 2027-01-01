import { useEffect, useState } from 'react'
import useCloudSync from './useCloudSync'
import { dayKey, isFuture } from '../utils/dates'
const KEY = 'yim2027.v1'
const ex = (id, title, why, checks) => ({ id, title, why, checks, example: true })
const seed = () => ({ v: 1, examplesCleared: false, list: [
  ex(1, 'Run a 10K', 'I love how clear my head feels after a run.', { 0: { s: 'done', n: 'First 3 km without stopping.' }, 1: { s: 'done', n: '' }, 2: { s: 'on', n: 'Rainy week, still went twice.' } }),
  ex(2, 'Read 12 books', 'More quiet evenings.', { 0: { s: 'done', n: '' } }),
  ex(3, 'Build my first app', 'To make something of my own.', {})] })
const habit = (id, name, ago) => ({ id, name, example: true, days: Object.fromEntries(ago.map(i => [dayKey(i), true])) })
// Adds the newer habit and journal fields to data saved by earlier versions.
const past = r => r.example ? { ...r, checks: Object.fromEntries(Object.entries(r.checks).filter(([m]) => !isFuture(+m))) } : r
const extend = x => ({ ...x, list: x.list.map(past),
  habits: x.habits || (x.examplesCleared ? [] : [habit(11, 'Morning stretch', [1, 2, 3, 5, 6, 8]), habit(12, 'Read 10 pages', [1, 2, 4, 7])]),
  journal: x.journal || (x.examplesCleared ? [] : [{ id: 21, date: dayKey(1), mood: 'Calm', text: 'A slow evening. I noticed how much a short walk helps.', example: true }]) })
const load = () => { try { const x = JSON.parse(localStorage.getItem(KEY)); if (x?.v === 1 && Array.isArray(x.list)) return extend(x) } catch {} return extend(seed()) }

const EMPTY = { v: 1, examplesCleared: true, list: [], habits: [], journal: [] }
const stored = k => { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }
// Your own records from demo mode, ready to move into a new account.
const localRecords = () => { const x = stored(KEY); if (x?.v !== 1) return null
  const own = a => (a || []).filter(i => !i.example)
  const list = own(x.list).map(r => ({ ...r, checks: Object.fromEntries(Object.entries(r.checks).filter(([m]) => !isFuture(+m))) }))
  const out = { list, habits: own(x.habits), journal: own(x.journal) }
  return out.list.length + out.habits.length + out.journal.length ? out : null }

export default function useResolutionsStorage(userId) {
  const [db, setDb] = useState(() => userId ? EMPTY : load())
  const draftKey = `${KEY}.draft.${userId}`
  const [cloudDraft, setCloudDraft] = useState(() => userId ? stored(draftKey) : null)
  useEffect(() => { try { localStorage.setItem(userId ? draftKey : KEY, JSON.stringify(userId ? cloudDraft : db)) } catch {} }, [db, cloudDraft, userId, draftKey])
  const sync = useCloudSync(userId, db, setDb)
  const draft = { text: '', mood: '', ...(userId ? cloudDraft : db.draft) }
  const edit = fn => setDb(d => ({ ...d, list: fn(d.list) }))
  const set = (k, fn) => setDb(d => ({ ...d, [k]: fn(d[k]) }))
  return {
    list: db.list, habits: db.habits, journal: db.journal, draft, sync,
    importLocal: userId && sync.ready && !db.list.length && !db.habits.length && !db.journal.length && localRecords() ? () => setDb(d => ({ ...d, ...localRecords() })) : null,
    setDraft: patch => userId ? setCloudDraft(d => ({ ...d, ...patch })) : setDb(d => ({ ...d, draft: { text: '', mood: '', ...d.draft, ...patch } })),
    saveEntry: () => { setDb(d => ({ ...d, draft: { text: '', mood: '' }, journal: [{ id: Date.now(), date: dayKey(), ...draft }, ...d.journal] })); setCloudDraft(null) },
    editEntry: (id, patch) => set('journal', l => l.map(e => e.id === id ? { ...e, ...patch, example: false } : e)),
    backup: () => JSON.stringify(db),
    restore: text => { try { const x = JSON.parse(text), obj = o => o && typeof o === 'object'
      const ok = x?.v === 1 && Array.isArray(x.list) && x.list.every(r => typeof r?.title === 'string' && obj(r.checks)) && (x.habits || []).every(h => typeof h?.name === 'string' && obj(h.days)) && (x.journal || []).every(e => typeof e?.text === 'string' && typeof e.date === 'string')
      if (ok) setDb(extend(x)); return ok } catch { return false } },
    removeEntry: id => set('journal', l => l.filter(e => e.id !== id)),
    addHabit: name => set('habits', l => [...l, { id: Date.now(), name, days: {} }]),
    removeHabit: id => set('habits', l => l.filter(h => h.id !== id)),
    toggleHabit: (id, k) => set('habits', l => l.map(h => h.id === id ? { ...h, days: { ...h.days, [k]: !h.days[k] } } : h)),
    add: data => { const id = Date.now(); edit(l => [...l, { id, checks: {}, ...data }]); return id },
    update: (id, data) => edit(l => l.map(r => r.id === id ? { ...r, ...data } : r)),
    remove: id => edit(l => l.filter(r => r.id !== id)),
    check: (id, m, patch) => !isFuture(m) && edit(l => l.map(r => r.id === id ? { ...r, checks: { ...r.checks, [m]: { n: '', ...r.checks[m], ...patch } } } : r)),
    clearExamples: () => setDb(d => ({ ...d, examplesCleared: true, list: d.list.filter(r => !r.example), habits: d.habits.filter(h => !h.example), journal: d.journal.filter(e => !e.example) }))
  }
}
