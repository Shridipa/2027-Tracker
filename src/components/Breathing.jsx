import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
export default function Breathing() {
  const [left, setLeft] = useState(0)
  useEffect(() => { if (!left) return; const t = setTimeout(() => setLeft(left - 1), 1000); return () => clearTimeout(t) }, [left])
  const inhale = left > 0 && (60 - left) % 8 < 4
  return <div className="card flex flex-col items-center gap-3 text-center"><h3 className="text-3xl">One minute of stillness</h3>
    <div className="grid h-44 place-items-center"><motion.div aria-hidden="true" animate={{ scale: inhale ? 1.35 : .85, rotate: left ? (60 - left) * 12 : 0 }} transition={{ duration: left ? 4 : .6 }} className="han grid h-28 w-28 place-items-center text-8xl leading-none">☯</motion.div></div>
    <p className="text-2xl" aria-live="polite">{left ? (inhale ? 'Breathe in…' : 'Breathe out…') : 'Settle your mind before you practise.'}</p>
    <button className="btn primary" onClick={() => setLeft(left ? 0 : 60)}>{left ? `Stop (${left}s)` : 'Begin breathing'}</button></div>
}
