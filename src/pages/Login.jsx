import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { login as loginApi } from '../services/api.js'

const styles = {
  page: {
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'radial-gradient(ellipse at 60% 0%, rgba(108,99,255,0.12) 0%, transparent 60%), var(--bg)',
  },
  card: {
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: '20px', padding: '48px', width: '100%', maxWidth: '420px',
    boxShadow: 'var(--shadow), var(--shadow-accent)',
    animation: 'fadeIn 0.4s ease both',
  },
  logo: {
    fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem',
    background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
    marginBottom: '8px',
  },
  sub:   { color: 'var(--text2)', fontSize: '0.9rem', marginBottom: '36px' },
  label: { display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text2)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' },
  field: { marginBottom: '20px' },
  btn: {
    width: '100%', padding: '13px',
    background: 'linear-gradient(135deg, var(--accent), #8b5cf6)',
    color: '#fff', border: 'none', borderRadius: 'var(--radius)',
    fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem',
    cursor: 'pointer', transition: 'opacity 0.2s', marginTop: '8px',
  },
  err: { color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '16px', padding: '10px 14px', background: 'rgba(255,71,87,0.08)', borderRadius: 'var(--radius-sm)' },
  link: { textAlign: 'center', marginTop: '24px', color: 'var(--text2)', fontSize: '0.88rem' },
}

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate  = useNavigate()

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      const res = await loginApi(form)
      const { token, id, username, email, role } = res.data
      login(token, { id, username, email, role })
      navigate('/')
    } catch {
      setError('Invalid username or password.')
    } finally { setLoading(false) }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>LeaveSync</div>
        <div style={styles.sub}>Sign in to your account</div>
        {error && <div style={styles.err}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Username</label>
            <input placeholder="Enter username" value={form.username} onChange={e => set('username', e.target.value)} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input type="password" placeholder="Enter password" value={form.password} onChange={e => set('password', e.target.value)} />
          </div>
          <button type="submit" style={styles.btn} disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
        </form>
        <div style={styles.link}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>Register</Link>
        </div>
      </div>
    </div>
  )
}
