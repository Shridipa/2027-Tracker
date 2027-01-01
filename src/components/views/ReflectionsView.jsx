import { useState } from 'react'
import { MONTHS, STATUS } from '../../types/resolution'
import { Badge } from '../ResolutionCard'
export default function ReflectionsView({ list, openCheck, jump }) {
  const [f, setF] = useState({ r: '', m: '', s: '', x: true })
  const select = (k, label, opts) => <select className="field" aria-label={label} value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })}><option value="">{label}</option>{opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
  const groups = MONTHS.map((name, m) => ({ name, m, items: list.filter(r => { const c = r.checks[m]; return c && (!f.r || f.r === String(r.id)) && (!f.m || f.m === String(m)) && (!f.s || f.s === c.s) && (f.x || !r.example) }) })).filter(g => g.items.length)
  return <section className="card"><h3 className="mb-3 font-serif text-2xl">Notes from the year</h3>
    <div className="mb-4 flex flex-wrap items-center gap-2">{select('r', 'All resolutions', list.map(r => [r.id, r.title]))}{select('m', 'All months', MONTHS.map((t, i) => [i, t]))}{select('s', 'All statuses', Object.entries(STATUS))}<label><input type="checkbox" checked={f.x} onChange={e => setF({ ...f, x: e.target.checked })} /> Include sample notes</label></div>
    {groups.map(g => <section key={g.m}><h4 className="border-b border-gold/40 py-1 font-serif text-xl text-cin">{g.name}</h4>{g.items.map(r => <div className="border-b border-hair px-2 py-3" key={r.id}><span className={`badge !ml-0 mr-2 ${r.checks[g.m].s}`}>{STATUS[r.checks[g.m].s]}</span><b>{r.title}</b><Badge r={r} /><p className="my-1">{r.checks[g.m].n || 'No note this month.'}</p><button className="btn mr-2" onClick={() => openCheck(r.id, g.m)}>Edit</button><button className="btn" onClick={() => jump(r.id)}>Jump to resolution</button></div>)}</section>)}
    {!groups.length && <p>No notes here yet. Check in on a month to start one.</p>}</section>
}
