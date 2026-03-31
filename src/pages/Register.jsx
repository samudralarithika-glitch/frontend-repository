import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { register as registerApi } from '../services/api.js'

const styles = {
  page: {
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'radial-gradient(ellipse at 40% 100%, rgba(255,101,132,0.1) 0%, transparent 60%), var(--bg)',
  },
  card: {
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: '20px', padding: '48px', width: '100%', maxWidth: '440px',
    boxShadow: 'var(--shadow)', animation: 'fadeIn 0.4s ease both',
  },
  title: { fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.8rem', marginBottom: '6px' },
  sub:   { color: 'var(--text2)', fontSize: '0.9rem', marginBottom: '36px' },
  label: { display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text2)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' },
  field: { marginBottom: '18px' },
  row:   { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' },
  btn: {
    width: '100%', padding: '13px',
    background: 'linear-gradient(135deg, var(--accent2), #f857a6)',
    color: '#fff', border: 'none', borderRadius: 'var(--radius)',
    fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem',
    cursor: 'pointer', marginTop: '8px',
  },
  err:  { color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '16px', padding: '10px 14px', background: 'rgba(255,71,87,0.08)', borderRadius: 'var(--radius-sm)' },
  succ: { color: 'var(--success)', fontSize: '0.85rem', marginBottom: '16px', padding: '10px 14px', background: 'rgba(46,213,115,0.08)', borderRadius: 'var(--radius-sm)' },
  link: { textAlign: 'center', marginTop: '24px', color: 'var(--text2)', fontSize: '0.88rem' },
}

export default function Register() {
  const [form, setForm] = useState({ username:'', email:'', password:'', role:'STUDENT' })
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setSuccess(''); setLoading(true)
    try {
      await registerApi(form)
      setSuccess('Registered! Redirecting to login...')
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.')
    } finally { setLoading(false) }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.title}>Create Account</div>
        <div style={styles.sub}>Join LeaveSync today</div>
        {error   && <div style={styles.err}>{error}</div>}
        {success && <div style={styles.succ}>{success}</div>}
        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Username</label>
            <input placeholder="Choose a username" value={form.username} onChange={e => set('username', e.target.value)} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input type="email" placeholder="Your email" value={form.email} onChange={e => set('email', e.target.value)} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input type="password" placeholder="Create password" value={form.password} onChange={e => set('password', e.target.value)} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Role</label>
            <select value={form.role} onChange={e => set('role', e.target.value)}>
              <option value="STUDENT">Student</option>
              <option value="TEACHER">Teacher / Faculty</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          <button type="submit" style={styles.btn} disabled={loading}>{loading ? 'Registering...' : 'Create Account'}</button>
        </form>
        <div style={styles.link}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign In</Link>
        </div>
      </div>
    </div>
  )
}
