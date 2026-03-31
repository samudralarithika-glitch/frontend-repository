import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const styles = {
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 32px', height: '64px',
    background: 'rgba(19,19,26,0.85)', backdropFilter: 'blur(16px)',
    borderBottom: '1px solid var(--border)',
    position: 'sticky', top: 0, zIndex: 100,
  },
  logo: {
    fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.4rem',
    background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
    letterSpacing: '-0.02em',
  },
  right: { display: 'flex', alignItems: 'center', gap: '16px' },
  userChip: {
    display: 'flex', alignItems: 'center', gap: '10px',
    background: 'var(--surface2)', border: '1px solid var(--border)',
    borderRadius: '99px', padding: '6px 14px 6px 8px',
  },
  avatar: {
    width: '28px', height: '28px', borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.75rem', color: '#fff',
  },
  username: { fontSize: '0.88rem', fontWeight: 500, color: 'var(--text)' },
  role: { fontSize: '0.72rem', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em' },
  logoutBtn: {
    background: 'transparent', border: '1px solid var(--border)',
    color: 'var(--text2)', borderRadius: 'var(--radius-sm)',
    padding: '7px 16px', fontSize: '0.85rem', fontWeight: 500,
    transition: 'all 0.2s',
  },
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav style={styles.nav}>
      <span style={styles.logo}>LeaveSync</span>
      <div style={styles.right}>
        {user && (
          <div style={styles.userChip}>
            <div style={styles.avatar}>{user.username?.[0]?.toUpperCase()}</div>
            <div>
              <div style={styles.username}>{user.username}</div>
              <div style={styles.role}>{user.role}</div>
            </div>
          </div>
        )}
        <button
          style={styles.logoutBtn}
          onMouseEnter={e => { e.target.style.borderColor='var(--accent)'; e.target.style.color='var(--accent)' }}
          onMouseLeave={e => { e.target.style.borderColor='var(--border)'; e.target.style.color='var(--text2)' }}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  )
}
