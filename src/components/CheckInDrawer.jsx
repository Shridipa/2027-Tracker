import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { MONTHS, STATUS } from '../types/resolution'
import { isFuture } from '../utils/dates'

export function Editor({ r, m, check }) {
  const c = r.checks[m]
  const [saved, setSaved] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const note = n => { check(r.id, m, { n }); setSaved('Saving…'); clearTimeout(timer.current); timer.current = setTimeout(() => setSaved('Saved'), 500) }
  if (isFuture(m)) return <p className="my-3 italic">{MONTHS[m]} hasn’t started yet. You can check in once it begins.</p>
  return <div><div className="my-2 inline-flex gap-1 rounded-xl bg-amber-100/60 p-1">{Object.entries(STATUS).map(([k, t]) => <button key={k} aria-pressed={c?.s === k} onClick={() => check(r.id, m, { s: k })} className={`btn ${c?.s === k ? k : ''}`}>{t}</button>)}</div>
    <textarea className="field min-h-24 w-full" aria-label="Reflection" disabled={!c} placeholder={c ? 'What happened this month?' : 'Pick a status first'} value={c?.n || ''} onChange={e => note(e.target.value)} />
    <small aria-live="polite" className="text-muted">{saved}</small></div>
}

export function Modal({ onClose, children, label }) {
  const ref = useRef()
  useEffect(() => { ref.current.showModal() }, [])
  return <motion.dialog ref={ref} aria-label={label} onCancel={e => { e.preventDefault(); onClose() }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} className="w-[min(520px,94vw)] rounded-2xl border-2 border-gold bg-canvas p-5 backdrop:bg-stone-900/40">{children}</motion.dialog>
}

export default function CheckInDrawer({ r, m, check, go, onClose }) {
  return <Modal onClose={onClose} label="Monthly check-in"><h2 className="font-serif text-3xl">{r.title} · {MONTHS[m]}</h2>
    <Editor key={m} r={r} m={m} check={check} />
    <div className="mt-3 flex justify-between"><button className="btn" onClick={onClose}>Close</button><button className="btn primary" onClick={() => m < 11 ? go(r.id, m + 1) : onClose()}>Save &amp; Next</button></div></Modal>
}
