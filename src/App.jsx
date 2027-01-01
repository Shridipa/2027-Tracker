import { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import useStore from './hooks/useResolutionsStorage'
import Navbar from './components/Navbar'
import CheckInDrawer, { Modal } from './components/CheckInDrawer'
import ResolutionsView from './components/views/ResolutionsView'
import GoalsView from './components/views/GoalsView'
import HabitsView from './components/views/HabitsView'
import JournalView from './components/views/JournalView'
import Backup from './components/Backup'
import Cultivator from './components/Cultivator'
import GoalForm from './components/GoalForm'
import InsightsView from './components/views/InsightsView'

export default function App({ userId, onSignOut }) {
  const store = useStore(userId)
  const [tab, setTab] = useState(0)
  const [sel, setSel] = useState()
  const [drawer, setDrawer] = useState(null)
  const [form, setForm] = useState(null)
  const openCheck = (id, m) => setDrawer({ id, m })
  const openForm = r => setForm(r || { title: '', why: '' })
  const write = text => { store.setDraft({ text: store.draft.text ? `${store.draft.text}\n\n${text}\n` : `${text}\n` }); setTab(3) }
  const jump = id => { setSel(id); setTab(0) }
  const submit = data => {
    if (form.id) store.update(form.id, data)
    else { const id = store.add(data); setSel(id); }
    setForm(null)
  }
  const props = { ...store, setTab, sel, setSel, openCheck, openForm, jump, write }
  const View = [ResolutionsView, GoalsView, HabitsView, JournalView, InsightsView][tab]
  const target = drawer && store.list.find(r => r.id === drawer.id)
  const { sync } = store
  if (!sync.ready) return <div className="p-10 text-center"><p>{sync.status || 'Loading your year…'}</p>{sync.status && <button className="btn mt-3" onClick={sync.retry}>Try again</button>}</div>
  return <MotionConfig reducedMotion="user">
    <Navbar {...{ tab, setTab, openForm, onSignOut }} sample={[...store.list, ...store.habits, ...store.journal].some(x => x.example)} />
    <main className="w-full px-4 pb-24 md:pb-6"><p className="mb-3 text-center text-muted">A year, at your pace. The Year of the Goat begins in February 2027.</p><div className={tab ? 'xian' : ''}>{tab > 0 && <Cultivator {...props} />}<View {...props} /></div><Backup backup={store.backup} restore={store.restore} cloud={!!userId} busy={sync.status !== '' && sync.status !== 'Saved'} importLocal={store.importLocal} /></main>
    {userId && sync.status && <div role="status" className="fixed bottom-20 right-3 z-30 rounded-lg border border-gold bg-white px-3 py-2 shadow md:bottom-3">{sync.status}{sync.status.startsWith('Not') && <button className="ml-2 underline" onClick={sync.retry}>Retry</button>}</div>}
    <AnimatePresence>
      {target && <CheckInDrawer key="check" r={target} m={drawer.m} check={store.check} go={openCheck} onClose={() => setDrawer(null)} />}
      {form && <Modal key="form" label="Goal" onClose={() => setForm(null)}><div className="xian"><GoalForm goal={form} onSave={submit} onCancel={() => setForm(null)} /></div></Modal>}
    </AnimatePresence>
  </MotionConfig>
}
