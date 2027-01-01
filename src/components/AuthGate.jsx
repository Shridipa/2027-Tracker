import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import App from '../App'
import { supabase } from '../lib/supabase'

function Brand({ light = false }) {
  return <div className="flex items-center gap-3">
    <span className={'grid h-11 w-11 place-items-center rounded-xl border-2 border-gold font-serif text-2xl ' + (light ? 'bg-white/10 text-white' : 'bg-cin text-white')}>羊</span>
    <span><span className={'block font-serif text-2xl leading-none ' + (light ? 'text-white' : 'text-ink')}>Year in Motion</span><span className={'mt-1 block text-[10px] uppercase tracking-[.22em] ' + (light ? 'text-white/60' : 'text-muted')}>A year, at your pace</span></span>
  </div>
}

function DashboardPreview() {
  const bars = [34, 48, 42, 62, 56, 76, 68, 88, 73, 94, 82, 100]
  return <div className="relative mx-auto w-full max-w-[610px]">
    <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-amber-200/50 via-rose-100/40 to-transparent blur-2xl" />
    <motion.div initial={{ opacity: 0, y: 22, rotate: 1.2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: .7 }} className="relative overflow-hidden rounded-[1.6rem] border border-[#dfc99e] bg-[#fffdf9] p-4 shadow-2xl shadow-[#6f3020]/10 sm:p-6">
      <div className="flex items-center justify-between border-b border-[#eee5d6] pb-4">
        <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#8b1e24] font-serif text-lg text-white">羊</span><div><p className="font-serif text-lg leading-none text-[#2d211c]">Your year, in motion</p><p className="mt-1 text-[9px] uppercase tracking-[.18em] text-[#9b8879]">2027 · Personal dashboard</p></div></div>
        <span className="rounded-full border border-[#ead9b7] bg-[#fbf4e7] px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#916d35]">A fresh start</span>
      </div>
      <div className="grid grid-cols-3 gap-2 py-4 sm:gap-3">
        {[['04','Resolutions'],['08','Habits'],['12','Months ahead']].map(([n,l]) => <div key={l} className="rounded-xl bg-[#faf5ed] p-3"><p className="font-serif text-2xl text-[#8b1e24] sm:text-3xl">{n}</p><p className="mt-1 text-[9px] text-[#8b7c70] sm:text-[10px]">{l}</p></div>)}
      </div>
      <div className="grid gap-3 sm:grid-cols-[1.15fr_.85fr]">
        <div className="rounded-xl border border-[#eee5d6] p-3 sm:p-4">
          <div className="mb-4 flex items-center justify-between"><div><p className="font-serif text-base text-[#34251e] sm:text-lg">Your resolutions</p><p className="text-[9px] text-[#9b8879]">Small steps, meaningful change</p></div><span className="text-xs text-[#a77b3d]">↗</span></div>
          {[['Learn something new',72],['Move with intention',54],['Make more time to read',38]].map(([label,n]) => <div className="mb-4 last:mb-0" key={label}><div className="mb-1.5 flex justify-between gap-2 text-[9px] text-[#77665b]"><span>{label}</span><span>{n}%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-[#f0e9dd]"><div className="h-full rounded-full bg-[#b78345]" style={{width:n+'%'}} /></div></div>)}
        </div>
        <div className="rounded-xl bg-[#f7eee5] p-3 sm:p-4">
          <p className="font-serif text-base text-[#34251e] sm:text-lg">Momentum</p><p className="text-[9px] text-[#9b8879]">Your progress, over time</p>
          <div className="mt-5 flex h-[88px] items-end gap-1.5">{bars.map((h,i) => <div key={i} className="flex-1 rounded-t-sm" style={{height:h+'%',background:i===11?'#8b1e24':'#cba875',opacity:.45+i*.045}} />)}</div>
          <div className="mt-2 flex justify-between text-[8px] text-[#9b8879]"><span>JAN</span><span>JUN</span><span>DEC</span></div>
          <div className="mt-4 border-t border-[#e8d9c9] pt-3"><p className="font-serif text-sm italic text-[#8b1e24]">“Progress over perfection.”</p></div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-[#eee5d6] px-3 py-2.5"><div className="flex items-center gap-2"><span className="text-base">✦</span><span className="text-[10px] text-[#77665b]">A little progress is still progress.</span></div><span className="text-[9px] text-[#a77b3d]">KEEP GOING →</span></div>
    </motion.div>
    <div className="absolute -bottom-4 -left-3 hidden rounded-xl border border-[#e7d7ba] bg-white/95 px-4 py-3 shadow-lg sm:block"><p className="font-serif text-sm text-[#8b1e24]">Make room for what matters.</p><p className="text-[9px] text-[#8d7e72]">One day at a time</p></div>
  </div>
}

function Welcome({ onCreate, onSignIn }) {
  return <div className="min-h-screen overflow-hidden bg-[#fdf8f2] text-[#2c211c]">
    <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
      <Brand />
      <div className="flex items-center gap-2 sm:gap-3"><button onClick={onSignIn} className="rounded-full px-4 py-2 text-xs font-semibold text-[#6e5546] transition hover:bg-[#f2e8dc] sm:text-sm">Sign in</button><button onClick={onCreate} className="rounded-full bg-[#8b1e24] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#8b1e24]/15 transition hover:bg-[#73171c] sm:px-5 sm:text-sm">Create account <span aria-hidden="true">↗</span></button></div>
    </header>
    <main className="relative mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pt-14 lg:px-12 lg:pb-24">
      <div className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full border border-[#d8bd91]/30" /><div className="pointer-events-none absolute -right-24 top-16 h-[380px] w-[380px] rounded-full border border-[#d8bd91]/30" />
      <div className="relative grid items-center gap-12 lg:grid-cols-[.88fr_1.12fr] lg:gap-14">
        <motion.section initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.55}} className="max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e7d8bf] bg-white/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.17em] text-[#96703d]"><span className="h-1.5 w-1.5 rounded-full bg-[#a77b3d]" /> Your 2027 starts with intention</div>
          <h1 className="font-serif text-[3.35rem] leading-[.98] tracking-[-.045em] text-[#34231d] sm:text-6xl lg:text-[4.6rem]">Make this year <span className="italic text-[#8b1e24]">count.</span></h1>
          <p className="mt-6 max-w-lg text-sm leading-7 text-[#75645a] sm:text-base sm:leading-8">A thoughtful space for the goals you set, the habits you build, and the moments you want to remember. Turn your intentions into a year you can look back on with pride.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3"><button onClick={onCreate} className="rounded-full bg-[#8b1e24] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8b1e24]/20 transition hover:-translate-y-0.5 hover:bg-[#73171c]">Start your year <span className="ml-2">→</span></button><button onClick={onSignIn} className="rounded-full border border-[#d9c8ae] bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#604b3e] transition hover:border-[#b78345]">I already have an account</button></div>
          <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-[10px] uppercase tracking-[.13em] text-[#9a8778]"><span>✦ Goals with purpose</span><span>✦ Habits with rhythm</span><span>✦ Reflections that stay</span></div>
        </motion.section>
        <DashboardPreview />
      </div>
      <section className="relative mt-20 border-t border-[#e9ddcc] pt-8 sm:mt-24">
        <div className="grid gap-6 sm:grid-cols-3 sm:gap-10">
          {[['01','Set your direction','Give your resolutions a home and keep the reasons behind them close.'],['02','Build gentle momentum','Track the habits and small check-ins that move you forward.'],['03','Keep the moments','Write, reflect, and see how far you have come throughout the year.']].map(([n,title,desc]) => <div key={n} className="flex gap-4"><span className="font-serif text-2xl italic text-[#b78345]">{n}</span><div><h2 className="font-serif text-xl text-[#432f26]">{title}</h2><p className="mt-2 max-w-xs text-xs leading-6 text-[#88776b]">{desc}</p></div></div>)}
        </div>
      </section>
      <footer className="mt-16 flex flex-col gap-2 border-t border-[#e9ddcc] pt-5 text-[10px] tracking-wide text-[#a18e7f] sm:flex-row sm:items-center sm:justify-between"><span>© 2027 Year in Motion</span><span>A year, at your pace. Progress over perfection.</span></footer>
    </main>
  </div>
}

function AuthScreen({ initialMode, onBack }) {
  const [mode, setMode] = useState(initialMode)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)

  const submit = async e => {
    e.preventDefault()
    setMessage('')
    setError(false)
    if (mode === 'signup' && password !== confirm) { setError(true); setMessage('Your passwords do not match.'); return }
    setBusy(true)
    try {
      if (mode === 'signup') {
        const { data, error: authError } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin } })
        if (authError) throw authError
        if (!data.session) setMessage('Your account has been created. Check your inbox to confirm your email, then sign in.')
        else setMessage('Account created. Welcome to your year!')
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (authError) throw authError
      }
    } catch (e) {
      setError(true)
      setMessage(e.message || 'Something went wrong. Please try again.')
    } finally { setBusy(false) }
  }

  const resetPassword = async () => {
    if (!email.trim()) { setError(true); setMessage('Enter your email address first, then choose forgot password.'); return }
    setBusy(true); setError(false); setMessage('')
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin })
      if (resetError) throw resetError
      setMessage('Password reset instructions have been sent to your email.')
    } catch (e) { setError(true); setMessage(e.message || 'Could not send the reset email.') }
    finally { setBusy(false) }
  }

  return <div className="min-h-screen bg-[#fdf8f2] text-[#34231d]">
    <div className="grid min-h-screen lg:grid-cols-[.9fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-[#651b20] px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
        <div className="absolute -right-36 top-1/4 h-[520px] w-[520px] rounded-full border border-white/10" /><div className="absolute -right-20 top-[30%] h-[380px] w-[380px] rounded-full border border-white/10" />
        <Brand light />
        <div className="relative z-10 max-w-lg"><p className="mb-5 text-[10px] uppercase tracking-[.24em] text-[#e3c18b]">A new page, whenever you need one</p><h1 className="font-serif text-6xl leading-[1.02]">Your next chapter starts <span className="italic text-[#e7c58f]">here.</span></h1><p className="mt-6 max-w-sm text-sm leading-7 text-white/70">Keep your intentions close. Celebrate the small wins. Make space for the person you are becoming.</p></div>
        <p className="relative z-10 text-xs text-white/45">丁未年 · 2027 · Progress over perfection.</p>
      </aside>
      <main className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-14">
        <div className="flex items-center justify-between"><button onClick={onBack} className="text-xs font-semibold text-[#806a5b] transition hover:text-[#8b1e24]">← Back to overview</button><span className="text-[10px] uppercase tracking-[.18em] text-[#a18e7f] lg:hidden">Year in Motion</span></div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <div className="mb-8 lg:hidden"><Brand /></div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.2em] text-[#a77b3d]">{mode === 'signup' ? 'Your year begins here' : 'Welcome back'}</p>
          <h2 className="font-serif text-4xl leading-tight text-[#34231d] sm:text-5xl">{mode === 'signup' ? 'Create your space.' : 'Good to see you.'}</h2>
          <p className="mt-3 text-sm leading-6 text-[#88776b]">{mode === 'signup' ? 'A little space to plan, grow, and remember what matters.' : 'Sign in to pick up where your year left off.'}</p>
          <div className="mt-8 grid grid-cols-2 rounded-full border border-[#e8ddcd] bg-[#f5eee5] p-1">
            <button type="button" onClick={() => {setMode('signin');setMessage('');setError(false)}} className={'rounded-full py-2.5 text-xs font-semibold transition ' + (mode === 'signin' ? 'bg-white text-[#8b1e24] shadow-sm' : 'text-[#927e6e]')}>Sign in</button>
            <button type="button" onClick={() => {setMode('signup');setMessage('');setError(false)}} className={'rounded-full py-2.5 text-xs font-semibold transition ' + (mode === 'signup' ? 'bg-white text-[#8b1e24] shadow-sm' : 'text-[#927e6e]')}>Create account</button>
          </div>
          <form onSubmit={submit} className="mt-7 grid gap-4">
            <label className="grid gap-2 text-xs font-semibold text-[#5f4a3e]">Email address<input value={email} onChange={e=>setEmail(e.target.value)} className="w-full rounded-xl border border-[#e4d8c8] bg-white px-4 py-3.5 text-sm font-normal text-[#34231d] outline-none transition placeholder:text-[#b7a99c] focus:border-[#b78345] focus:ring-2 focus:ring-[#b78345]/15" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            <label className="grid gap-2 text-xs font-semibold text-[#5f4a3e]">Password<div className="flex rounded-xl border border-[#e4d8c8] bg-white transition focus-within:border-[#b78345] focus-within:ring-2 focus-within:ring-[#b78345]/15"><input value={password} onChange={e=>setPassword(e.target.value)} className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-3.5 text-sm font-normal text-[#34231d] outline-none placeholder:text-[#b7a99c]" type={showPassword?'text':'password'} autoComplete={mode==='signup'?'new-password':'current-password'} placeholder={mode==='signup'?'At least 8 characters':'Your password'} minLength={mode==='signup'?8:undefined} required /><button type="button" onClick={()=>setShowPassword(!showPassword)} className="px-4 text-[10px] font-semibold text-[#9b8068]">{showPassword?'HIDE':'SHOW'}</button></div></label>
            {mode === 'signup' && <label className="grid gap-2 text-xs font-semibold text-[#5f4a3e]">Confirm password<input value={confirm} onChange={e=>setConfirm(e.target.value)} className="w-full rounded-xl border border-[#e4d8c8] bg-white px-4 py-3.5 text-sm font-normal text-[#34231d] outline-none transition placeholder:text-[#b7a99c] focus:border-[#b78345] focus:ring-2 focus:ring-[#b78345]/15" type={showPassword?'text':'password'} autoComplete="new-password" placeholder="Enter your password again" minLength={8} required /></label>}
            {mode === 'signin' && <div className="-mt-1 flex justify-end"><button type="button" disabled={busy} onClick={resetPassword} className="text-[11px] font-semibold text-[#8b1e24] hover:underline">Forgot password?</button></div>}
            {message && <p role="status" className={'rounded-xl border px-3 py-3 text-xs leading-5 ' + (error?'border-red-200 bg-red-50 text-red-700':'border-[#e7d8bf] bg-[#fbf4e7] text-[#76572e]')}>{message}</p>}
            <button disabled={busy} type="submit" className="mt-1 rounded-xl bg-[#8b1e24] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8b1e24]/15 transition hover:bg-[#73171c] disabled:cursor-wait disabled:opacity-60">{busy?'Please wait…':mode==='signup'?'Create my account':'Sign in to my year'} <span className="ml-1">→</span></button>
          </form>
          <p className="mt-6 text-center text-xs text-[#9a887b]">{mode==='signup'?'Already have an account?':'New to Year in Motion?'} <button onClick={()=>{setMode(mode==='signup'?'signin':'signup');setMessage('');setError(false)}} className="font-semibold text-[#8b1e24] hover:underline">{mode==='signup'?'Sign in':'Create an account'}</button></p>
          <p className="mt-10 text-center text-[10px] leading-5 text-[#aa9a8d]">Your goals and reflections are private to your account.</p>
        </div>
      </main>
    </div>
  </div>
}

export default function AuthGate() {
  const [session, setSession] = useState(null)
  const [checking, setChecking] = useState(true)
  const [screen, setScreen] = useState('welcome')

  useEffect(() => {
    if (!supabase) { setChecking(false); return }
    let active = true
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (active) { setSession(nextSession); setChecking(false) }
    })
    supabase.auth.getSession().then(({ data, error }) => {
      if (active) { if (!error) setSession(data.session); setChecking(false) }
    })
    return () => { active = false; subscription.unsubscribe() }
  }, [])

  if (!supabase) return <div className="grid min-h-screen place-items-center bg-[#fdf8f2] p-6"><div className="max-w-lg rounded-2xl border border-[#e7d8bf] bg-white p-8 text-center shadow-xl"><Brand /><h1 className="mt-8 font-serif text-3xl text-[#34231d]">Connect your workspace</h1><p className="mt-3 text-sm leading-6 text-[#88776b]">Supabase environment variables are missing. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your local .env.local file, then restart the development server.</p></div></div>
  if (checking) return <div className="grid min-h-screen place-items-center bg-[#fdf8f2]"><p className="font-serif text-xl text-[#8b1e24]">Preparing your year…</p></div>
  if (session) return <App key={session.user.id} userId={session.user.id} onSignOut={() => supabase.auth.signOut()} />
  return screen === 'welcome'
    ? <Welcome onCreate={() => setScreen('signup')} onSignIn={() => setScreen('signin')} />
    : <AuthScreen key={screen} initialMode={screen} onBack={() => setScreen('welcome')} />
}
