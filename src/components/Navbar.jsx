import { motion } from 'framer-motion'
import avatar from '../assets/avatar.webp'
export const TABS = ['Dashboard', 'My Goals', 'Habits', 'Journal', 'Insights']
export default function Navbar({ tab, setTab, openForm, sample, onSignOut }) {
  return <>
    <header className="sticky top-[env(safe-area-inset-top)] z-20 mx-auto my-3 flex w-[calc(100%-2rem)] items-center justify-between gap-3 rounded-2xl border border-hair bg-[#FDF8F2]/85 px-4 py-2 shadow-lg shadow-amber-900/5 backdrop-blur-md">
      <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-md border-2 border-gold bg-cin font-serif text-2xl text-white">羊</span><div><h1 className="font-serif text-2xl leading-none">Year in Motion</h1><small className="text-ink2">2027 Year of the Goat (丁未年)</small></div></div>
      <nav className="hidden whitespace-nowrap lg:flex">{TABS.map((t, i) => <button key={t} onClick={() => setTab(i)} className={`relative px-3 py-3 ${tab === i ? 'text-cin' : ''}`}>{t}{tab === i && <motion.i layoutId="tab" className="absolute inset-x-1 bottom-0 h-0.5 bg-cin" />}</button>)}</nav>
      <div className="flex items-center gap-2"><span className="badge hidden xl:inline">{sample ? 'Sample data' : 'Your data'}</span><img src={avatar} alt="" className="hidden h-9 w-9 rounded-full border-2 border-gold object-cover sm:block" /><button className="btn primary !rounded-full whitespace-nowrap" onClick={() => openForm()}>+ Add<span className="hidden sm:inline"> Resolution</span></button>{onSignOut && <button className="btn !rounded-full whitespace-nowrap !px-3 text-xs" onClick={onSignOut}>Sign out</button>}</div>
    </header>
    <div className="mx-3 mb-2 flex gap-1 overflow-x-auto whitespace-nowrap lg:hidden">{TABS.map((t, i) => <button key={t} className={`btn ${tab === i ? 'primary' : ''}`} onClick={() => setTab(i)}>{t}</button>)}</div>
    <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-hair bg-canvas pb-[env(safe-area-inset-bottom)] md:hidden">{['Home', 'Goals', 'Habits', 'Journal', 'Insights'].map((t, i) => <button key={t} aria-current={tab === i} className={`whitespace-nowrap py-4 text-xs ${tab === i ? 'font-semibold text-cin' : ''}`} onClick={() => { setTab(i); window.scrollTo(0, 0) }}>{t}</button>)}</nav>
  </>
}
