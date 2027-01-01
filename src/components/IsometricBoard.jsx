import { useState } from 'react'
import { motion } from 'framer-motion'
import GoatMascot from './GoatMascot'
import { count } from '../utils/momentum'

const P = (u, v) => [300 + (u - v) * 280, 90 + (u + v) * 160]
const pts = a => a.map(p => p.join()).join(' ')
const down = ([x, y], h = 30) => [x, y + h]
const T = P(0, 0), R = P(1, 0), B = P(1, 1), L = P(0, 1)
const TINTS = [['#d9ffe4', '#5fbf86', '#7d6bb0'], ['#ffd0b8', '#ee6a45', '#a92514'], ['#fff2bd', '#f0bd45', '#b97c12']]
const Poly = ({ a, ...p }) => <polygon points={pts(a)} stroke="#C8963E" strokeWidth="2" {...p} />

function Rail({ a, b }) {
  const l = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  return <path stroke="#b9853a" strokeWidth="4" fill="none" d={`M${down(a, -26)}L${down(b, -26)}M${down(a, -9)}L${down(b, -9)}` + [0, .25, .5, .75, 1].map(t => `M${l(t)}v-32`).join('')} />
}

function GlassCube({ x, y, i, r, selected, onPick, onHover }) {
  const [top, side, deep] = TINTS[i]
  const A = [x, y - 106], Rt = [x + 52, y - 77], Lt = [x - 52, y - 77], C = [x, y - 48], Rb = [x + 52, y], Lb = [x - 52, y], Bt = [x, y + 29], Bk = [x, y - 29]
  const face = { stroke: '#fff', strokeOpacity: .9, strokeWidth: 2, strokeLinejoin: 'round' }
  return <motion.g className="cursor-pointer" role="button" tabIndex={0} aria-pressed={selected} aria-label={`${r.title}: ${count(r)}/12 checked in`}
    whileHover={{ y: -8 }} whileFocus={{ y: -8 }} whileTap={{ scale: .97 }} onClick={() => onPick(r.id)} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onPick(r.id))}
    onHoverStart={() => onHover({ r, x, y })} onHoverEnd={() => onHover(null)} onFocus={() => onHover({ r, x, y })} onBlur={() => onHover(null)}>
    <ellipse cx={x} cy={y + 14} rx="66" ry="28" fill={side} opacity={selected ? .75 : .4} filter="url(#blur)" />
    <path d={`M${Bk}L${A}M${Bk}L${Lb}M${Bk}L${Rb}`} stroke="#fff" strokeOpacity=".7" />
    <polygon points={pts([Lt, C, Bt, Lb])} fill={`url(#l${i})`} {...face} />
    <polygon points={pts([C, Rt, Rb, Bt])} fill={`url(#r${i})`} {...face} />
    <polygon points={pts([A, Rt, C, Lt])} fill={top} fillOpacity=".62" {...face} />
    <ellipse cx={x} cy={y - 30} rx="26" ry="34" fill="#fff" opacity=".28" filter="url(#blur)" />
    <path d={`M${x - 44} ${y - 66}V${y - 12}`} stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".7" />
    <path d={`M${x - 36} ${y - 60}V${y - 36}M${x - 18} ${y - 87}L${x} ${y - 97}`} stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <text transform={`translate(${x + 26} ${y + 3}) skewY(-29)`} textAnchor="middle" fontFamily="Instrument Serif" fontSize="56" fill="#fff3c4" stroke="#a8741f" strokeWidth="1.2">{count(r, 'done')}</text>
    <defs>{[['l', top, side], ['r', side, deep]].map(([k, a, b]) => <linearGradient key={k} id={k + i} x1="0" y1="0" x2="1" y2="1"><stop stopColor={a} stopOpacity=".75" /><stop offset=".55" stopColor={b} stopOpacity=".45" /><stop offset="1" stopColor={b} stopOpacity=".85" /></linearGradient>)}</defs>
  </motion.g>
}

const Cloud = ({ x, y }) => <path transform={`translate(${x} ${y})`} d="M0 20q-2-14 14-12q4-18 24-10q18-4 18 12q20-2 16 12q14 2 22 8H10q18-6 10-14q-12-6-12 6" fill="#f8ead0" stroke="#d5ad66" strokeWidth="2" />

export default function IsometricBoard({ list, selected, onPick }) {
  const [tip, setTip] = useState(null)
  const spots = [.78, .5, .22]
  return <div className="relative">
    <svg viewBox="0 0 600 470" className="block w-full">
      <defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter></defs>
      {[[30, 80], [440, 30], [40, 390], [480, 380]].map(([x, y]) => <Cloud key={x} x={x} y={y} />)}
      <Poly a={[L, B, down(B), down(L)]} fill="#e9d3a6" /><Poly a={[B, R, down(R), down(B)]} fill="#d7b87c" />
      <Poly a={[T, R, B, L]} fill="#f3dfae" /><Poly a={[P(.05, .05), P(.95, .05), P(.95, .95), P(.05, .95)]} fill="#5f8f7c" /><Poly a={[P(.1, .1), P(.9, .1), P(.9, .9), P(.1, .9)]} fill="#fbf3e1" />
      {[.367, .633].map(t => <path key={t} d={`M${P(t, .1)}L${P(t, .9)}M${P(.1, t)}L${P(.9, t)}`} stroke="#C8963E" strokeWidth="3" />)}
      <Rail a={T} b={P(.4, 0)} /><Rail a={T} b={P(0, .4)} /><Rail a={R} b={P(1, .35)} /><Rail a={L} b={P(0, .65)} />
      {list.slice(0, 3).map((r, i) => [r, i]).reverse().map(([r, i]) => { const [x, y] = P(.22, spots[i]); return <GlassCube key={r.id} {...{ x, y, i, r, onPick }} selected={selected === r.id} onHover={setTip} /> })}
    </svg>
    <GoatMascot />
    {tip && <div role="tooltip" className="pointer-events-none absolute -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-gold bg-white px-3 py-1 shadow-lg" style={{ left: `${tip.x / 6}%`, top: `${(tip.y - 118) / 4.7}%` }}>{tip.r.title} · {count(tip.r)}/12 checked in</div>}
  </div>
}
