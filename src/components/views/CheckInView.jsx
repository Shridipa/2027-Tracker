import { useState } from 'react'
import { MONTHS } from '../../types/resolution'
import { Editor } from '../CheckInDrawer'
import { Badge } from '../ResolutionCard'
export default function CheckInView({ list, check }) {
  const [m, setM] = useState(0)
  const done = list.filter(r => r.checks[m]).length
  return <><div className="card sticky top-20 z-10"><div className="flex gap-1 overflow-x-auto">{MONTHS.map((t, i) => <button key={t} aria-pressed={m === i} className={`btn flex-1 !px-2 ${m === i ? 'primary' : ''}`} onClick={() => setM(i)}>{t}</button>)}</div><p className="mt-2">{done} checked in, {list.length - done} remaining. The Year of the Goat begins in February 2027.</p></div>
    {list.map(r => <div className="card" key={r.id}><h2 className="font-serif text-2xl">{r.title}<Badge r={r} /></h2><Editor key={m} r={r} m={m} check={check} /></div>)}
    <button className="btn primary" disabled={m === 11} onClick={() => { setM(m + 1); window.scrollTo(0, 0) }}>Save &amp; Next</button></>
}
