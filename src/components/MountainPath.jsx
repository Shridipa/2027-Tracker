import { useState } from 'react'
import { motion } from 'framer-motion'
import { MONTHS, STATUS } from '../types/resolution'
export default function MountainPath({ list, openCheck }) {
  const [m, setM] = useState(0)
  return <div className="card"><h3 className="text-center text-3xl">The year’s ascent · <span className="han">年岁登攀</span></h3><p className="text-center italic">Tap a step. Green steps have goals marked Done.</p>
    <div className="my-4 flex h-44 items-end gap-1">{MONTHS.map((t, i) => { const n = list.filter(r => r.checks[i]?.s === 'done').length; return <motion.button key={t} aria-pressed={m === i} aria-label={`${t}: ${n} done`} onClick={() => setM(i)} initial={{ height: 0 }} animate={{ height: `${30 + i * 4.5 + (list.length ? n / list.length * 20 : 0)}%` }} whileHover={{ y: -6 }} className={`flex-1 rounded-t-lg border border-[#2f5c4d] text-xs ${n ? 'bg-[#4f8a73] text-white' : 'bg-[#dfe6da]'} ${m === i ? 'ring-4 ring-[#c8963e]' : ''}`}>{t}</motion.button> })}</div>
    <div className="flex flex-wrap justify-center gap-2">{list.map(r => <button key={r.id} className="btn" onClick={() => openCheck(r.id, m)}>{r.title}: {r.checks[m] ? STATUS[r.checks[m].s] : 'Check in'}</button>)}</div></div>
}
