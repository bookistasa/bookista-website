import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/unsubscribe')({
  head: () => ({
    meta: [
      { title: 'Unsubscribe - Bookista' },
      { name: 'description', content: 'Unsubscribe from Bookista email communications.' },
      { property: 'og:title', content: 'Unsubscribe - Bookista' },
      { property: 'og:description', content: 'Unsubscribe from Bookista email communications.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'robots', content: 'noindex, nofollow' },
    ],
  }),
  component: UnsubscribePage,
})

type State =
  | { kind: 'loading' }
  | { kind: 'ready' }
  | { kind: 'already' }
  | { kind: 'invalid' }
  | { kind: 'submitting' }
  | { kind: 'success' }
  | { kind: 'error'; message: string }

function UnsubscribePage() {
  const [state, setState] = useState<State>({ kind: 'loading' })
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const t = params.get('token')
    if (!t) {
      setState({ kind: 'invalid' })
      return
    }
    setToken(t)
    fetch(`/email/unsubscribe?token=${encodeURIComponent(t)}`)
      .then(async (r) => {
        const data = await r.json().catch(() => ({}))
        if (!r.ok) {
          setState({ kind: 'invalid' })
          return
        }
        if (data.valid) setState({ kind: 'ready' })
        else if (data.reason === 'already_unsubscribed') setState({ kind: 'already' })
        else setState({ kind: 'invalid' })
      })
      .catch(() => setState({ kind: 'invalid' }))
  }, [])

  const confirm = async () => {
    if (!token) return
    setState({ kind: 'submitting' })
    try {
      const r = await fetch('/email/unsubscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      const data = await r.json().catch(() => ({}))
      if (r.ok && data.success) setState({ kind: 'success' })
      else if (data.reason === 'already_unsubscribed') setState({ kind: 'already' })
      else setState({ kind: 'error', message: data.error || 'Something went wrong' })
    } catch (e) {
      setState({ kind: 'error', message: 'Network error' })
    }
  }

  return (
    <div className="min-h-screen bg-white text-ink flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-3xl border border-ink/15 p-8 md:p-10 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)]">
        <h1 className="font-display text-3xl md:text-4xl">Unsubscribe</h1>
        <div className="mt-6 text-ink/80">
          {state.kind === 'loading' && <p>Checking your link…</p>}
          {state.kind === 'invalid' && (
            <p>This unsubscribe link is invalid or expired.</p>
          )}
          {state.kind === 'already' && (
            <p>You're already unsubscribed. No further emails will be sent.</p>
          )}
          {state.kind === 'ready' && (
            <>
              <p>Confirm you want to unsubscribe from Bookista emails.</p>
              <button
                onClick={confirm}
                className="mt-6 inline-flex items-center gap-3 bg-[color:var(--pink)] text-white rounded-full px-6 py-3 text-sm uppercase tracking-[0.2em] hover:brightness-110 transition"
              >
                Confirm unsubscribe
              </button>
            </>
          )}
          {state.kind === 'submitting' && <p>Processing…</p>}
          {state.kind === 'success' && (
            <p>You've been unsubscribed. Sorry to see you go.</p>
          )}
          {state.kind === 'error' && <p className="text-[color:var(--pink)]">{state.message}</p>}
        </div>
      </div>
    </div>
  )
}
