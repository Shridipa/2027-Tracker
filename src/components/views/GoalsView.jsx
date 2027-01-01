import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHead from '../PageHead'
import CheckInView from './CheckInView'
import { Badge } from '../ResolutionCard'
import { CATS, catOf } from '../../utils/categories'
import { count, momentum } from '../../utils/momentum'
import { MONTHS } from '../../types/resolution'
const REALMS = [[12, '化神', 'Spirit Ascension'], [9, '元婴', 'Nascent Soul'], [5, '金丹', 'Golden Core'], [2, '筑基', 'Foundation'], [0, '练气', 'Qi Gathering']]
export default function GoalsView(props) {
  const { list, openForm, openCheck, remove } = props
  const [cat, setCat] = useState('All')
  const [monthly, setMonthly] = useState(false)
  const [armed, setArmed] = useState()
  const [tier, setTier] = useState()
  const shown = list.filter(r => (cat === 'All' || catOf(r) === cat) && (!tier || REALMS.find(x => count(r, 'done') >= x[0])[1] === tier))
  return <><PageHead seal="志" title="My Goals" sub="What you’re working towards, one month at a time.">
    <div className="flex flex-wrap justify-center gap-2"><button className="btn primary" onClick={() => openForm()}>Begin a new path</button><button className="btn" onClick={() => setMonthly(!monthly)}>{monthly ? 'Back to scrolls' : 'Monthly check-in'}</button></div></PageHead>
    {monthly ? <CheckInView {...props} /> : <>
      <div className="card"><h3 className="text-center text-2xl">The five realms · tap one to see who has reached it</h3><div className="mt-3 grid grid-cols-5 gap-2">{[...REALMS].reverse().map(([min, han, name]) => <button key={han} aria-pressed={tier === han} onClick={() => setTier(tier === han ? undefined : han)} className={`btn !px-1 ${tier === han ? 'primary' : ''}`}><span className="han block text-2xl">{han}</span><span className="hidden sm:block">{name}</span><small>{min}+ done · {list.filter(r => REALMS.find(x => count(r, 'done') >= x[0])[1] === han).length} goals</small></button>)}</div></div>
      <div className="mb-6 flex flex-wrap justify-center gap-2">{['All', ...Object.keys(CATS)].map(c => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`btn !rounded-full ${cat === c ? 'primary' : ''}`}><span className="han mr-1">{CATS[c]}</span>{c}</button>)}</div>
      <div className="grid gap-x-8 gap-y-10 px-3 md:grid-cols-2 lg:grid-cols-3">{shown.map(r => { const next = Math.max(0, MONTHS.findIndex((_, i) => !r.checks[i])); const n = count(r, 'done'); const [, han, realm] = REALMS.find(x => n >= x[0]); return <motion.article layout whileHover={{ y: -6, rotate: .4 }} key={r.id} className="flex flex-col">
        <div className="card !mb-0 flex flex-1 flex-col !p-5">
          <div className="flex gap-3"><div className="flex-1"><small className="italic">{catOf(r)} path</small><h3 className="text-3xl leading-tight">{r.title}<Badge r={r} /></h3><p className="mt-2 text-lg italic">{r.why}</p></div>
            <div className="han border-l border-[#b8975f] pl-2 text-3xl text-[#5e141a] [writing-mode:vertical-rl]">{han}境</div></div>
          <div className="mt-auto pt-5"><div className="flex justify-between text-base"><b>{realm}</b><span>{n} of 12 months</span></div>
            <div role="progressbar" aria-label={`${r.title} progress`} aria-valuenow={momentum([r])} aria-valuemin="0" aria-valuemax="100" className="my-2 grid grid-cols-12 gap-1">{MONTHS.map((m, i) => <i key={m} className={`jade aspect-square ${i < n ? 'lit' : ''}`} />)}</div>
            <div className="mt-3 flex items-start gap-2"><button className="btn primary flex-1" onClick={() => openCheck(r.id, next)}>Check in</button>
              <details className="relative"><summary className="btn cursor-pointer list-none" aria-label={`More for ${r.title}`}>⋯</summary><div className="absolute right-0 z-10 mt-1 grid gap-1 rounded-lg border border-gold bg-white p-2 shadow-lg"><button className="btn" onClick={() => openForm(r)}>Edit</button><button className="btn" onBlur={() => setArmed()} onClick={() => armed === r.id ? remove(r.id) : setArmed(r.id)}>{armed === r.id ? 'Confirm' : 'Delete'}</button></div></details></div></div>
        </div>
      </motion.article> })}</div>
      {!shown.length && <div className="card text-center">No goals match this choice yet.</div>}</>}</>
}
