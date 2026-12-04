import { useEffect, useState, type SubmitEvent } from 'react'
import Home from './components/Home'
import { request } from './services/accountApi'
import './App.css'

type View = 'login' | 'register'
type Account = { email: string }

function App() {
  const [account, setAccount] = useState<Account | null>(null)
  const [view, setView] = useState<View>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.has('confirmed')) setNotice('Email confirmed. You can now sign in.')
    if (params.has('confirmation-invalid')) setNotice('That confirmation link is invalid or has expired. Create a new account to request another link.')
    if (params.size) window.history.replaceState({}, '', window.location.pathname)
    request('/api/me')
      .then((result) => { if (result.email) setAccount({ email: result.email }) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setNotice('')
    try {
      const result = await request(view === 'login' ? '/api/login' : '/api/register', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      if (view === 'register') {
        setNotice(result.message || 'Check your email to confirm your account.')
        setPassword('')
      } else if (result.email) {
        setAccount({ email: result.email })
      }
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Something went wrong.')
    }
  }

  async function handleLogout() {
    await request('/api/logout', { method: 'POST' }).catch(() => {})
    setAccount(null)
    setEmail('')
    setPassword('')
  }

  function switchView(nextView: View) {
    setView(nextView)
    setError('')
    setNotice('')
  }

  if (loading) return <main className="login-page"><p className="login-intro">Loading…</p></main>

  if (!account) {
    const registering = view === 'register'
    return (
      <main className="login-page">
        <section className="login-card" aria-labelledby="login-title">
          <img className="brand-logo" src="/menisa-logo.svg" alt="Menisa Mall Directory" />
          <h1 id="login-title">{registering ? 'Create account' : 'Welcome'}</h1>
          <p className="login-intro">{registering ? 'Create an account to explore the mall map.' : 'Sign in to explore the mall map.'}</p>

          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete={registering ? 'new-password' : 'current-password'} placeholder={registering ? 'At least 8 characters' : 'Enter your password'} value={password} onChange={(event) => setPassword(event.target.value)} minLength={registering ? 8 : undefined} required />
            {error && <p className="login-error" role="alert">{error}</p>}
            {notice && <p className="success-message" role="status">{notice}</p>}
            <button className="login-button" type="submit">{registering ? 'Create account' : 'Sign in'}</button>
          </form>

          <p className="account-switch">
            {registering ? 'Already have an account?' : 'New to Menisa?'}{' '}
            <button type="button" className="text-button" onClick={() => switchView(registering ? 'login' : 'register')}>
              {registering ? 'Sign in' : 'Create an account'}
            </button>
          </p>
          <p className="login-footnote">New accounts must confirm their email address before signing in.</p>
        </section>
      </main>
    )
  }

  return <Home email={account.email} onLogout={handleLogout} />
}

export default App
