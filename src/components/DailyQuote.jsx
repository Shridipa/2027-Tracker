import { useState } from 'react'
// Classical sayings with plain English renderings; one per day, repeating after the list ends.
const Q = `千里之行，始于足下|A thousand-mile journey begins under your feet.
不积跬步，无以至千里|Without small steps, no great distance is covered.
锲而不舍，金石可镂|Keep carving, and even metal and stone give way.
水滴石穿|Dripping water wears through stone.
天行健，君子以自强不息|As heaven keeps moving, keep strengthening yourself.
学而不思则罔|Learning without reflection leaves you lost.
温故而知新|Revisit the old and you will find the new.
知人者智，自知者明|Knowing others is wisdom; knowing yourself is clarity.
胜人者有力，自胜者强|Overcoming yourself is the truest strength.
合抱之木，生于毫末|The broadest tree grew from a tiny shoot.
上善若水|The highest good is like water.
知足者富|One who knows contentment is rich.
大器晚成|Great vessels take long to finish.
有志者事竟成|Where there is resolve, the work gets done.
失败乃成功之母|Failure is the mother of success.
一寸光阴一寸金|An inch of time is worth an inch of gold.
业精于勤，荒于嬉|Skill grows with diligence and fades with neglect.
欲速则不达|Hurry, and you will not arrive.
三人行，必有我师焉|Among any three people, one can teach me.
过而不改，是谓过矣|The real mistake is the one left uncorrected.
日日新，又日新|Renew yourself today, and again tomorrow.
宝剑锋从磨砺出|A sword’s edge comes from the grindstone.
梅花香自苦寒来|Plum blossoms earn their fragrance through bitter cold.
路遥知马力|A long road shows a horse’s strength.
静以修身，俭以养德|Stillness refines the self; simplicity nurtures character.
非淡泊无以明志|Without calm detachment, purpose stays unclear.
少壮不努力，老大徒伤悲|Effort put off in youth becomes regret later.
己所不欲，勿施于人|Do not press on others what you would not want.
博观而约取，厚积而薄发|Gather widely, choose carefully, let it ripen.
绳锯木断|Even a rope, drawn long enough, cuts wood.
山重水复疑无路，柳暗花明又一村|When the road seems to end, a village appears.`.split('\n').map(x => x.split('|'))
export default function DailyQuote() {
  const now = new Date(), today = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5)
  const [extra, setExtra] = useState(0)
  const [zh, en] = Q[(today + extra) % Q.length]
  return <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-y border-[#b8975f] py-2 text-center" aria-live="polite">
    <span className="han text-2xl text-[#7f1d22]">{zh}</span><span className="italic">{en}</span>
    <button className="text-sm underline" onClick={() => setExtra(extra + 1)}>Another</button></div>
}
