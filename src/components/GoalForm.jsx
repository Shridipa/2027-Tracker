import { useState } from 'react'
import { CATS, catOf } from '../utils/categories'
const IDEAS = { Health: 'Walk 30 minutes most days', Learning: 'Learn 500 words of a new language', Creativity: 'Finish one painting a month', Relationships: 'Call family every Sunday', Wealth: 'Save for a rainy day', Mindfulness: 'Ten quiet minutes each morning' }
export default function GoalForm({ goal, onSave, onCancel }) {
  const [f, setF] = useState({ title: goal.title, why: goal.why, cat: goal.id ? catOf(goal) : 'Health' })
  const set = k => e => setF({ ...f, [k]: e.target.value })
  return <form className="grid gap-3" onSubmit={e => { e.preventDefault(); if (f.title.trim()) onSave({ ...f, title: f.title.trim() }) }}>
    <h2 className="font-serif text-3xl">{goal.id ? 'Tend your goal' : 'Begin a new path'}</h2>
    <div className="flex flex-wrap gap-2" role="group" aria-label="Category">{Object.entries(CATS).map(([c, i]) => <button type="button" key={c} aria-pressed={f.cat === c} onClick={() => setF({ ...f, cat: c })} className={`btn !rounded-full ${f.cat === c ? 'primary' : ''}`}><span className="han mr-1">{i}</span>{c}</button>)}</div>
    <label>What would you love to grow this year?<input required className="field mt-1 w-full" value={f.title} onChange={set('title')} placeholder={IDEAS[f.cat]} /></label>
    {!f.title && <button type="button" className="text-left text-cin underline" onClick={() => setF({ ...f, title: IDEAS[f.cat] })}>Use this idea</button>}
    <label>Why does it matter to you?<textarea className="field mt-1 w-full" value={f.why} onChange={set('why')} placeholder="When this goes well, I will feel…" /></label>
    <div className="flex gap-2"><button className="btn primary">Save goal</button><button type="button" className="btn" onClick={onCancel}>Cancel</button></div>
  </form>
}
