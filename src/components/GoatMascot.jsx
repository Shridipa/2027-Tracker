import { motion } from 'framer-motion'
import goat from '../assets/goat.webp'
export default function GoatMascot() {
  return <div className="pointer-events-none absolute left-[54%] top-[13%] w-[39%]">
    <div className="absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,#ffd67a99,transparent)]" />
    <motion.img src={goat} alt="Goat mascot with a lantern, Happy 2027" className="relative w-full select-none object-contain drop-shadow-xl" animate={{ y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity }} />
  </div>
}
