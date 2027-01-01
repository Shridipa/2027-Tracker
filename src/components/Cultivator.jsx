import { useState } from 'react'
import { motion } from 'framer-motion'
import { dayKey, longest } from '../utils/dates'

const LEVELS = [[0, '练气', 'Qi Gathering'], [100, '筑基', 'Foundation'], [300, '金丹', 'Golden Core'], [700, '元婴', 'Nascent Soul'], [1500, '化神', 'Spirit Ascension']]
// Everything is worked out from your own records. Sample data never counts.
export default function Cultivator({ list, habits, journal, setTab }) {
  const [open, setOpen] = useState(false)
  const mine = a => a.filter(x => !x.example)
  const checks = mine(list).flatMap(r => Object.values(r.checks))
  const hs = mine(habits), pages = mine(journal)
  const stamps = hs.reduce((a, h) => a + Object.values(h.days).filter(Boolean).length, 0)
  const done = checks.filter(c => c.s === 'done').length
  const today = dayKey(), best = Math.max(0, ...hs.map(h => longest(h.days)))
  // Journal points count once per day.
  const qi = stamps * 5 + checks.length * 20 + done * 30 + new Set(pages.map(p => p.date)).size * 15
  const i = LEVELS.filter(l => qi >= l[0]).length - 1
  const [floor, han, name] = LEVELS[i], next = LEVELS[i + 1]
  const quests = [['Stamp one habit', hs.some(h => h.days[today]), 2], ['Write today’s page', pages.some(p => p.date === today), 3], ['Finish every habit', hs.length > 0 && hs.every(h => h.days[today]), 2]]
  const badges = [['印', 'First stamp', stamps > 0], ['七', '7-day streak', best >= 7], ['文', '10 journal pages', pages.length >= 10], ['成', 'First month done', done > 0], ['山', '12 months done', done >= 12]]
  return <section aria-label="Your progress" className="card !py-3">
    <div className="flex flex-wrap items-center gap-4"><span className="seal han h-12 w-12 text-xl">{han}</span>
      <div className="min-w-[200px] flex-1"><div className="flex justify-between"><b>{name}</b><span>{qi} qi{next ? ` · ${next[0] - qi} to ${next[2]}` : ''}</span></div>
        <div className="mt-1 h-3 overflow-hidden rounded-full bg-emerald-950/10"><motion.div className="h-full rounded-full bg-gradient-to-r from-emerald-800 to-emerald-400" animate={{ width: `${next ? (qi - floor) / (next[0] - floor) * 100 : 100}%` }} /></div></div>
      <button className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>Today’s quests {quests.filter(q => q[1]).length}/3</button></div>
    {open && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 grid gap-4 border-t border-gold/40 pt-3 md:grid-cols-2">
      <ul>{quests.map(([t, ok, tab]) => <li key={t}><button className="flex w-full gap-2 py-1 text-left" onClick={() => setTab(tab)}><span className="han text-xl text-cin">{ok ? '成' : '○'}</span><span className={ok ? 'line-through' : ''}>{t}</span></button></li>)}</ul>
      <div className="flex flex-wrap gap-3">{badges.map(([c, t, ok]) => <div key={t} className={`w-20 text-center text-xs ${ok ? '' : 'opacity-40 grayscale'}`}><span className="seal han h-10 w-10 text-xl">{c}</span><p>{t}</p><small>{ok ? 'Earned' : 'Locked'}</small></div>)}</div>
      <small className="md:col-span-2">A habit stamp is 5 qi, a journal day 15, a monthly check-in 20, and 30 more if it’s Done. Sample data doesn’t count.</small></motion.div>}
  </section>
}
