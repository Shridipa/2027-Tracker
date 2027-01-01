import { useState } from 'react'
import IsometricBoard from '../IsometricBoard'
import ResolutionCard, { Badge } from '../ResolutionCard'
import { count } from '../../utils/momentum'
export default function ResolutionsView({ list, sel, setSel, openCheck, openForm, remove, clearExamples }) {
  const [q, setQ] = useState('')
  const r = list.find(x => x.id === sel) || list[0]
  return <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
    <section className="lg:sticky lg:top-24"><div className="mx-auto w-full" style={{ maxWidth: "max(420px, calc((100vh - 13rem) * 1.276))" }}><IsometricBoard list={list} selected={r?.id} onPick={setSel} /></div><p className="text-center font-serif text-xl italic">{list.length} resolutions on the floor · {list.reduce((a, x) => a + count(x), 0)} monthly check-ins</p><p className="text-center text-xs text-muted">Cube numbers show months marked Done. Tap a cube to see its goal.</p></section>
    <section>{r ? <ResolutionCard key={r.id} {...{ r, openCheck, openForm, remove }} /> : <div className="card">The floor is clear. Add your first resolution.</div>}
      <div className="card scroll-mt-24" id="list"><div className="flex gap-2"><input className="field min-w-0 flex-1" aria-label="Find a resolution" placeholder="Find a resolution…" value={q} onChange={e => setQ(e.target.value)} /><button className="btn" onClick={() => openForm()}>+ Add</button></div>
        {list.filter(x => x.title.toLowerCase().includes(q.toLowerCase())).map(x => <button key={x.id} onClick={() => setSel(x.id)} className={`btn mt-2 flex w-full justify-between ${x.id === r?.id ? '!border-gold !bg-amber-50' : ''}`}><span>{x.title}<Badge r={x} /></span><b>{count(x, 'done')}</b></button>)}
        {list.some(x => x.example) && <div className="mt-3 flex items-center gap-2"><small className="flex-1 text-muted">Examples, to show how it works. Saved in this browser only.</small><button className="btn" onClick={clearExamples}>Clear examples</button></div>}</div></section>
  </div>
}
