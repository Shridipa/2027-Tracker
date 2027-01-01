const Crane = ({ x, y, s = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0q18-16 34 0q10-22 40-24q-20 12-28 28l22 8l-26-2l-18 14l4-14q-14-2-28-10z" fill="#fffaf0" stroke="#4d4a44" strokeWidth="1.2" />
import { motion } from 'framer-motion'
import citadel from '../assets/citadel.webp'
import arena from '../assets/arena.webp'
import wanderer from '../assets/wanderer.webp'
import DailyQuote from './DailyQuote'

const SCENES = { 志: [citadel, '50% 48%'], 修: [arena, '50% 52%'], 记: [wanderer, '50% 45%'], 观: [citadel, '50% 12%'] }
const Lantern = ({ className, delay = 0 }) => <svg aria-hidden="true" viewBox="0 0 60 150" className={`lantern ${className}`} style={{ animationDelay: `${delay}s` }}>
  <path d="M30 0V34" stroke="#c8963e" strokeWidth="2" /><rect x="18" y="32" width="24" height="9" rx="2" fill="#d9a84e" />
  <ellipse cx="30" cy="68" rx="28" ry="29" fill="#c0262c" /><path d="M30 39C8 50 8 86 30 97C52 86 52 50 30 39M30 39V97" fill="none" stroke="#f3c766" strokeWidth="1.5" />
  <text x="30" y="77" textAnchor="middle" fontSize="25" fill="#ffe3a1" className="han">福</text>
  <rect x="18" y="95" width="24" height="9" rx="2" fill="#d9a84e" /><path d="M30 104v14M24 118v28M30 118v30M36 118v28" stroke="#c0262c" strokeWidth="2.5" />
</svg>

export default function PageHead({ seal, title, sub, children }) {
  return <div className="relative mb-8 mt-3 px-2">
    <div className="scroll-rod" />
    <div className="relative overflow-hidden border-x border-[#9c7a46] bg-[#f3e9d2]">
      <motion.img key={seal} src={SCENES[seal][0]} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: SCENES[seal][1] }} initial={{ scale: 1.12, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.8 }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/60" />
      <Lantern className="left-[3%]" /><Lantern className="right-[3%]" delay={-2} />
      <div className="relative flex min-h-[220px] flex-col items-start justify-end px-6 py-4 text-left md:px-24 text-white [text-shadow:0_2px_8px_#000a]">
        <span className="seal han h-11 w-11 text-2xl">{seal}</span>
        <h2 className="mt-2 text-4xl tracking-wide !text-white">{title}</h2><p className="text-xl italic">{sub}</p>
        <div className="mt-4 text-[#2b2622] [text-shadow:none] [&>p]:text-white">{children}</div>
      </div>
    </div>
    <div className="scroll-rod" />
    {(seal === '志' || seal === '记') && <DailyQuote />}
  </div>
}
