import { useState } from 'react'
import { supabase } from '../lib/supabase'
export default function Backup({ backup, restore, cloud, busy, importLocal }) {
  const [text, setText] = useState(null)
  const [msg, setMsg] = useState('')
  const [armed, setArmed] = useState(false)
  const show = t => { setText(t); setMsg(''); setArmed(false) }
  const download = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([backup()], { type: 'application/json' })); a.download = 'year-in-motion-backup.json'; a.click() }
  const copy = () => navigator.clipboard.writeText(backup()).then(() => setMsg('Copied. Paste it somewhere safe.'), () => { setText(backup()); setMsg('Select the text and copy it.') })
  return <footer className="mt-8 text-center text-sm text-muted"><p>{cloud ? 'Your year is saved to your account.' : 'Demo mode: saved in this browser only.'}</p>
    {cloud && <div className="mt-2 flex justify-center gap-2">{importLocal && <button className="btn primary" onClick={importLocal}>Move my records from this browser</button>}<button className="btn" disabled={busy} onClick={() => supabase.auth.signOut()}>Sign out</button></div>}
    <div className="mt-2 flex flex-wrap justify-center gap-2"><button className="btn" onClick={download}>Download backup</button><button className="btn" onClick={copy}>Copy backup</button><button className="btn" onClick={() => show(text === null ? '' : null)}>Restore</button></div>
    {text !== null && <div className="mx-auto mt-3 max-w-xl"><input type="file" accept=".json" aria-label="Backup file" onChange={e => e.target.files[0]?.text().then(show)} /><textarea className="field mt-2 h-28 w-full text-ink" aria-label="Backup text" placeholder="Or paste your backup here" value={text} onChange={e => show(e.target.value)} />
      <button className="btn primary" disabled={!text} onClick={() => { if (!armed) return setArmed(true); const ok = restore(text); if (ok) setText(null); setArmed(false); setMsg(ok ? 'Restored.' : 'That is not a valid backup. Nothing changed.') }}>{armed ? 'Confirm: replace current data' : 'Restore this backup'}</button></div>}
    <p aria-live="polite" className="mt-2">{msg}</p></footer>
}
