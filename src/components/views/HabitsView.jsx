import { useState } from 'react'
import { motion } from 'framer-motion'
import Breathing from '../Breathing'
import PageHead from '../PageHead'
import { Badge } from '../ResolutionCard'
import { dayKey, pretty, streak } from '../../utils/dates'
export default function HabitsView({ habits, addHabit, removeHabit, toggleHabit, clearExamples }) {
  const [name, setName] = useState('')
  const [armed, setArmed] = useState()
  const today = dayKey()
  const done = habits.filter(h => h.days[today]).length
  return <div className="mx-auto max-w-4xl"><PageHead seal="修" title="Habits" sub="Small things, done today."><p>{pretty(today)} · {done} of {habits.length} practised today</p></PageHead>
    <Breathing />
    <form className="mb-6 flex gap-2" onSubmit={e => { e.preventDefault(); if (name.trim()) { addHabit(name.trim()); setName('') } }}><input className="field min-w-0 flex-1" aria-label="New habit" placeholder="A small thing to do each day…" value={name} onChange={e => setName(e.target.value)} /><button className="btn primary">Add habit</button></form>
    <div className="grid gap-5 md:grid-cols-2">{habits.map(h => <div key={h.id} className="card !mb-0">
      <div className="flex items-center gap-3"><motion.button whileTap={{ scale: .8 }} aria-pressed={!!h.days[today]} aria-label={`${h.name} done today`} onClick={() => toggleHabit(h.id, today)} className={`han h-16 w-16 shrink-0 text-3xl ${h.days[today] ? 'seal stamp -rotate-6' : 'rounded-md border-2 border-dashed border-[#8b1e24] text-[#8b1e24]'}`}>{h.days[today] ? '成' : '修'}</motion.button>
        <div className="flex-1"><h3 className="font-serif text-2xl">{h.name}<Badge r={h} /></h3><small>{streak(h.days)} day streak</small></div>
        <button className="text-muted underline" onBlur={() => setArmed()} onClick={() => armed === h.id ? removeHabit(h.id) : setArmed(h.id)}>{armed === h.id ? 'Confirm' : 'Remove'}</button></div>
      <small className="mt-4 block text-muted">Last four weeks</small>
      <div aria-hidden="true" className="mt-1 grid grid-cols-7 gap-1.5 text-center text-xs text-muted">{Array.from({ length: 7 }, (_, i) => <span key={i}>{'SMTWTFS'[new Date(dayKey(27 - i) + 'T12:00').getDay()]}</span>)}</div>
      <div className="mt-1 grid grid-cols-7 gap-1.5">{Array.from({ length: 28 }, (_, i) => dayKey(27 - i)).map(k => <button key={k} title={pretty(k)} aria-label={`${h.name}, ${pretty(k)}`} aria-pressed={!!h.days[k]} onClick={() => toggleHabit(h.id, k)} className={`jade aspect-square text-sm ${h.days[k] ? 'lit' : ''} ${k === today ? 'ring-2 ring-gold' : ''}`}>{+k.slice(8)}</button>)}</div></div>)}</div>
    {!habits.length && <div className="card text-center">No habits yet. Start with one small thing.</div>}
    {habits.some(h => h.example) && <p className="mt-4 text-center"><button className="btn" onClick={clearExamples}>Clear examples</button></p>}</div>
}
