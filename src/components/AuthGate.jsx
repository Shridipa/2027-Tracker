import { useEffect, useState } from 'react'
import App from '../App'
import { supabase } from '../lib/supabase'

function SignIn() {
  const [msg, setMsg] = useState('')
  const submit = async e => {
    e.preventDefault()
    const create = e.nativeEvent.submitter?.value === 'new'
    const cred = { email: e.target.email.value, password: e.target.password.value }
    setMsg('Please wait…')
    const { data, error } = create ? await supabase.auth.signUp({ ...cred, options: { emailRedirectTo: location.origin } }) : await supabase.auth.signInWithPassword(cred)
    setMsg(error ? error.message : create && !data.session ? 'Check your email to confirm your account.' : '')
  }
  return <main className="mx-auto max-w-sm px-4 py-16"><form className="card grid gap-3" onSubmit={submit}><h1 className="font-serif text-4xl">Year in Motion</h1>
    <input className="field" name="email" type="email" required placeholder="Email" aria-label="Email" autoComplete="email" />
    <input className="field" name="password" type="password" required minLength="8" placeholder="Password (8+ characters)" aria-label="Password" autoComplete="current-password" />
    <button className="btn primary" value="in">Sign in</button><button className="btn" value="new">Create account</button><p aria-live="polite">{msg}</p></form></main>
}

export default function AuthGate() {
  const [session, setSession] = useState()
  useEffect(() => {
    if (!supabase) return
    const { data } = supabase.auth.onAuthStateChange((_, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])
  if (!supabase) return <App />
  if (session === undefined) return <p className="p-10 text-center">Loading…</p>
  return session ? <App key={session.user.id} userId={session.user.id} /> : <SignIn />
}
