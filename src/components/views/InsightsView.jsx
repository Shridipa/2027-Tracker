import { MONTHS, STATUS } from '../../types/resolution'
import { count, momentum } from '../../utils/momentum'
import { Ring } from '../ResolutionCard'
import MountainPath from '../MountainPath'
import PageHead from '../PageHead'
import { dayKey, longest } from '../../utils/dates'
export default function InsightsView({ list, habits, journal, openCheck, write }) {
  let best = 0, run = 0
  MONTHS.forEach((_, m) => { run = list.some(r => r.checks[m]) ? run + 1 : 0; best = Math.max(best, run) })
  const top = [...list].sort((a, b) => count(b, 'done') - count(a, 'done'))[0]
  const need = list.filter(r => count(r, 'off') || !count(r))
  const milestones = MONTHS.flatMap((t, m) => list.filter(r => r.checks[m]?.s === 'done').map(r => ({ key: r.id + t, text: `${t} · ${r.title}`, example: r.example })))
  const prompts = ['What am I proud of this month?', 'Which goal needs more kindness from me?', 'What small moment do I want to remember?']
  return <><PageHead seal="观" title="Insights" sub="What you’ve actually done so far."><p>{milestones.length} milestones · {journal.length} journal pages · {habits.length} habits</p></PageHead>
    <MountainPath list={list} openCheck={openCheck} />
    <div className="mb-4 grid gap-4 md:grid-cols-3"><div className="card !mb-0"><Ring value={momentum(list)} /><p>Yearly momentum across all resolutions.</p></div>
    <div className="card !mb-0"><h3 className="text-2xl">Progress summary</h3>{Object.entries(STATUS).map(([k, t]) => <p key={k} className="py-1">{t}: <b>{list.reduce((a, r) => a + count(r, k), 0)}</b></p>)}{list.some(r => r.example) && <small>Includes example check-ins.</small>}</div>
    <div className="card !mb-0"><h3 className="text-2xl">Streak</h3><b className="font-serif text-6xl">{best}</b><p>month best streak with a check-in</p></div></div>
    <div className="card overflow-x-auto"><div className="grid min-w-[640px] grid-cols-[140px_repeat(12,1fr)] items-center gap-1"><span />{MONTHS.map(m => <small key={m}>{m}</small>)}
      {list.map(r => [<span key={r.id}>{r.title}</span>, ...MONTHS.map((t, m) => { const s = r.checks[m]?.s; return <button key={r.id + t} aria-label={`${r.title} ${t} ${s ? STATUS[s] : 'empty'}`} title={s ? STATUS[s] : 'Check in'} onClick={() => openCheck(r.id, m)} className={`h-9 rounded border border-hair bg-amber-50 ${s || ''}`}>{s ? { done: '✓', on: '→', off: '·' }[s] : ''}</button> })])}</div></div>
    <div className="grid gap-4 md:grid-cols-2"><div className="card"><h3 className="font-serif text-3xl">Breakthroughs</h3>{milestones.map(x => <p key={x.key} className="border-b border-hair py-2"><span className="seal han mr-2 h-7 w-7 text-base">成</span>{x.text}{x.example && <span className="badge">EXAMPLE</span>}</p>)}{!milestones.length && <p>Months marked Done will appear here.</p>}</div>
      <div className="card"><h3 className="font-serif text-3xl">Habit records</h3>{habits.map(h => <p key={h.id} className="border-b border-hair py-2"><b>{h.name}</b>{h.example && <span className="badge">EXAMPLE</span>}<br />Best streak {longest(h.days)} days · {Array.from({ length: 28 }, (_, i) => dayKey(i)).filter(k => h.days[k]).length} of last 28</p>)}{!habits.length && <p>Add a habit to start a record.</p>}</div></div>
    <div className="card text-center"><h3 className="font-serif text-3xl">Reflection prompts</h3>{prompts.map(p => <button key={p} className="btn m-1" onClick={() => write(p)}>{p}</button>)}</div>
    <div className="card"><b>Needs attention:</b> {need.map(r => r.title).join(', ') || 'Nothing right now.'}</div><div className="card"><b>Most consistent:</b> {top && count(top, 'done') ? top.title : 'Mark a month Done to find out.'}</div></>
}
