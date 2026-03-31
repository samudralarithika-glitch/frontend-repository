import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const icons = {
  dashboard: '⬡',
  apply:     '✦',
  leaves:    '◈',
  students:  '◉',
  settings:  '◎',
}

const studentLinks = [
  { label: 'Dashboard', icon: icons.dashboard, path: '/student' },
  { label: 'Apply Leave', icon: icons.apply,   path: '/apply'   },
]
const facultyLinks = [
  { label: 'Dashboard', icon: icons.dashboard, path: '/faculty' },
  { label: 'Leaves',    icon: icons.leaves,    path: '/faculty' },
]
const adminLinks = [
  { label: 'Dashboard', icon: icons.dashboard, path: '/admin'   },
  { label: 'Students',  icon: icons.students,  path: '/admin'   },
  { label: 'All Leaves',icon: icons.leaves,    path: '/admin'   },
]

const styles = {
  sidebar: {
    width: '220px', minHeight: 'calc(100vh - 64px)',
    background: 'var(--surface)', borderRight: '1px solid var(--border)',
    padding: '24px 12px', display: 'flex', flexDirection: 'column', gap: '4px',
    flexShrink: 0,
  },
  link: (active) => ({
    display: 'flex', alignItems: 'center', gap: '12px',
    padding: '10px 14px', borderRadius: 'var(--radius-sm)',
    fontSize: '0.9rem', fontWeight: 500,
    background: active ? 'rgba(108,99,255,0.12)' : 'transparent',
    color: active ? 'var(--accent)' : 'var(--text2)',
    border: active ? '1px solid rgba(108,99,255,0.25)' : '1px solid transparent',
    cursor: 'pointer', transition: 'all 0.18s',
  }),
  icon: { fontSize: '1rem', width: '20px', textAlign: 'center' },
  section: {
    fontSize: '0.7rem', fontWeight: 700, color: 'var(--text3)',
    letterSpacing: '0.1em', textTransform: 'uppercase',
    padding: '16px 14px 8px',
  },
}

export default function Sidebar() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const links = user?.role === 'STUDENT' ? studentLinks
              : user?.role === 'TEACHER' ? facultyLinks
              : adminLinks

  return (
    <aside style={styles.sidebar}>
      <div style={styles.section}>Navigation</div>
      {links.map(link => (
        <button
          key={link.label}
          style={styles.link(location.pathname === link.path)}
          onClick={() => navigate(link.path)}
        >
          <span style={styles.icon}>{link.icon}</span>
          {link.label}
        </button>
      ))}
    </aside>
  )
}
