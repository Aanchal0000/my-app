import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { loginRequest } from '../services/authService'
import { useAuthStore } from '../store/authStore'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState({ username: false, password: false })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/list'

  const usernameError = username.trim() ? '' : 'Username is required.'
  const passwordError = password.length >= 6 ? '' : 'Password must be at least 6 characters.'
  const invalid = Boolean(usernameError || passwordError)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (invalid) return
    setSubmitting(true)
    setError(null)
    try {
      const token = await loginRequest(username, password)
      login(username, token)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.')
      setSubmitting(false)
    }
  }

  return (
    <main>
      <h1>Login</h1>
      <p>Demo account: admin / gym12345</p>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="username">Username</label>{' '}
          <input
            id="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, username: true }))}
            aria-invalid={touched.username && Boolean(usernameError)}
          />
          {touched.username && usernameError && <p role="alert">{usernameError}</p>}
        </div>
        <div>
          <label htmlFor="password">Password</label>{' '}
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            aria-invalid={touched.password && Boolean(passwordError)}
          />
          {touched.password && passwordError && <p role="alert">{passwordError}</p>}
        </div>
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={invalid || submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>
    </main>
  )
}