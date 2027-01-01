import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchDb, pushChanges } from '../lib/cloud'
export default function useCloudSync(userId, db, setDb) {
  const saved = useRef(null), latest = useRef(db), queue = useRef(Promise.resolve())
  const [ready, setReady] = useState(!userId)
  const [status, setStatus] = useState('')
  latest.current = db
  const load = useCallback(() => { setStatus(''); fetchDb().then(x => { saved.current = x; setDb(x); setReady(true) }, e => setStatus(`Could not load: ${e.message}`)) }, [setDb])
  const save = useCallback(() => {
    queue.current = queue.current.then(async () => {
      const next = latest.current
      if (next === saved.current) return
      try { await pushChanges(userId, saved.current, next); saved.current = next; setStatus(latest.current === next ? 'Saved' : 'Saving…') }
      catch (e) { setStatus(`Not saved: ${e.message}`) }
    })
  }, [userId])
  useEffect(() => { if (userId) load() }, [userId, load])
  useEffect(() => {
    if (!userId || !saved.current || db === saved.current) return
    setStatus('Saving…')
    const t = setTimeout(save, 600)
    return () => clearTimeout(t)
  }, [db, userId, save])
  useEffect(() => {
    const warn = e => { if (userId && saved.current && latest.current !== saved.current) e.preventDefault() }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [userId])
  return { ready, status, retry: ready ? save : load }
}
