import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageHead from '../PageHead'
import ReflectionsView from './ReflectionsView'
import { Badge } from '../ResolutionCard'
import { dayKey, pretty } from '../../utils/dates'
const PROMPTS = ['What felt light today?', 'What did I learn from a difficulty?', 'Who am I grateful for, and why?', 'What would I tell myself a year ago?', 'Where did I show patience?', 'What is one small hope for tomorrow?']
const MOODS = { Joyful: '喜', Calm: '静', Hopeful: '望', Tired: '倦', Heavy: '忧' }
export default function JournalView(props) {
  const { journal, draft, setDraft, saveEntry, removeEntry, editEntry, clearExamples } = props
  const [editing, setEditing] = useState(null)
  const [armed, setArmed] = useState()
  return <div className=""><PageHead seal="记" title="Journal" sub="The quiet pavilion, where the heart is written." />
    <div className="mb-5 grid items-start gap-5 lg:grid-cols-[minmax(260px,1fr)_2.4fr]">
      <div className="grid min-w-0 gap-5">
        <section className="card !mb-0"><h3 className="text-2xl">How does today feel?</h3>
          <div className="my-3 flex flex-wrap gap-2">{Object.entries(MOODS).map(([m, i]) => <motion.button whileTap={{ scale: .9 }} key={m} aria-pressed={draft.mood === m} onClick={() => setDraft({ mood: m })} className={`btn !rounded-full !px-3 ${draft.mood === m ? 'primary' : ''}`}><span className="han mr-1 text-xl">{i}</span>{m}</motion.button>)}</div>
          <button className="btn w-full" onClick={() => { const p = PROMPTS[Math.floor(Math.random() * PROMPTS.length)]; setDraft({ text: draft.text ? `${draft.text}\n\n${p}\n` : `${p}\n` }) }}>✎ Draw a writing prompt</button></section>
        <section className="card !mb-0 max-h-[30rem] overflow-y-auto"><h3 className="mb-2 text-2xl">Saved pages</h3>
          <AnimatePresence>{journal.map(e => <motion.article layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} key={e.id} className="border-t border-gold/30 py-3"><div className="flex justify-between"><b>{e.mood && <span className="seal han mr-2 h-9 w-9 text-xl">{MOODS[e.mood]}</span>}{pretty(e.date)}<Badge r={e} /></b><button className="text-muted underline" onBlur={() => setArmed()} onClick={() => armed === e.id ? removeEntry(e.id) : setArmed(e.id)}>{armed === e.id ? 'Confirm delete' : 'Delete'}</button></div>{editing?.id === e.id ? <div className="mt-2"><div className="mb-2 flex flex-wrap gap-2">{Object.entries(MOODS).map(([m, i]) => <button key={m} aria-pressed={editing.mood === m} className={`btn ${editing.mood === m ? 'primary' : ''}`} onClick={() => setEditing({ ...editing, mood: m })}><span className="han mr-1">{i}</span>{m}</button>)}</div>
      <textarea autoFocus aria-label="Edit entry" className="field min-h-40 w-full text-xl" value={editing.text} onChange={x => setEditing({ ...editing, text: x.target.value })} />
      <button className="btn primary mr-2" disabled={!editing.text.trim()} onClick={() => { editEntry(e.id, { text: editing.text, mood: editing.mood }); setEditing(null) }}>Save changes</button><button className="btn" onClick={() => setEditing(null)}>Cancel</button></div>
      : <><p className="mt-2 whitespace-pre-wrap font-hand text-base">{e.text}</p><button className="btn mt-2" onClick={() => setEditing({ id: e.id, text: e.text, mood: e.mood })}>Edit</button></>}</motion.article>)}</AnimatePresence>
    {!journal.length && <p>Your first page is waiting.</p>}
    {journal.some(e => e.example) && <button className="btn" onClick={clearExamples}>Clear examples</button>}</section>
      </div>
      <section className="card !mb-0 flex flex-col self-stretch !p-6 md:!p-8"><h3 className="text-3xl">{pretty(dayKey())}</h3>
        <textarea aria-label="Today's writing" value={draft.text} onChange={e => setDraft({ text: e.target.value })} placeholder="Dear 2027, today…" className="manuscript mt-3 min-h-[24rem] w-full flex-1 resize-y" />
        <div className="mt-3 flex items-center justify-between gap-3"><small className="text-muted">{draft.text.trim() ? draft.text.trim().split(/\s+/).length : 0} words · Draft kept in this browser</small><button className="btn primary disabled:opacity-40" disabled={!draft.text.trim()} onClick={saveEntry}>Save entry</button></div></section>
    </div>
    <ReflectionsView {...props} /></div>
}
