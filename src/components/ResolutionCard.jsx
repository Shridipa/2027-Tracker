import { useState } from 'react'
import { motion } from 'framer-motion'
import { MONTHS, STATUS } from '../types/resolution'
import { isFuture } from '../utils/dates'
import { count, momentum } from '../utils/momentum'

export const Badge = ({ r }) => r.example ? <span className="badge">EXAMPLE</span> : null
export const Ring = ({ value }) => <svg width="108" height="108" viewBox="0 0 108 108" role="img" aria-label={`${value}% momentum`} className="shrink-0">
  <g fill="none" strokeWidth="9" transform="rotate(-90 54 54)"><circle cx="54" cy="54" r="45" stroke="#f0e3cc" />
    <motion.circle cx="54" cy="54" r="45" stroke="#8B1E24" strokeDasharray="282.7" initial={{ strokeDashoffset: 282.7 }} animate={{ strokeDashoffset: 282.7 * (1 - value / 100) }} transition={{ duration: 1 }} /></g>
  <text x="54" y="57" textAnchor="middle" fontSize="25" fontWeight="600" fill="#8B1E24">{value}%</text><text x="54" y="73" textAnchor="middle" fontSize="10" fill="#57534E">momentum</text>
</svg>

export default function ResolutionCard({ r, openCheck, openForm, remove }) {
  const [armed, setArmed] = useState(false)
  const next = MONTHS.findIndex((_, i) => !r.checks[i])
  return <motion.article initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="card border-2 !border-gold outline outline-1 outline-offset-4 outline-gold">
    <h2 className="font-serif text-4xl">{r.title}<Badge r={r} /></h2>
    <p className="text-ink2">{r.why} {count(r)} of 12 months checked in.</p>
    <div className="my-3 flex items-center gap-5 border-y border-hair py-3"><Ring value={momentum([r])} />
      <ul className="flex-1">{Object.entries(STATUS).map(([k, t]) => <li key={k} className="flex justify-between border-b border-hair py-2"><span><i className={`${k} mr-2 inline-block h-2 w-2 rounded-full`} />{t}</span><b>{count(r, k)}</b></li>)}</ul></div>
    <div className="grid grid-cols-6 gap-1 sm:grid-cols-12">{MONTHS.map((m, i) => { const s = r.checks[i]?.s; return <motion.button whileHover={{ y: -3 }} key={m} onClick={() => openCheck(r.id, i)} aria-label={`${m} ${s ? STATUS[s] : 'not checked in'}`} className={`h-12 rounded-md border border-hair bg-amber-50/50 text-xs ${s || ''} ${isFuture(i) ? 'opacity-40' : ''}`}>{m}<span className="block">{s === 'done' ? '✓' : s ? STATUS[s].split(' ')[0] : ''}</span></motion.button> })}</div>
    <div className="mt-4 flex gap-2"><button className="btn primary" onClick={() => openCheck(r.id, Math.max(next, 0))}>Check in</button><button className="btn" onClick={() => openForm(r)}>Edit</button><button className="btn" onClick={() => armed ? remove(r.id) : setArmed(true)} onBlur={() => setArmed(false)}>{armed ? 'Confirm delete' : 'Delete'}</button></div>
    <small className="mt-2 block text-muted">Momentum counts months marked Done out of 12.</small>
  </motion.article>
}
