import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar     from '../components/Navbar.jsx'
import Sidebar    from '../components/Sidebar.jsx'
import LeaveTable from '../components/LeaveTable.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { getStudents, getLeavesByStudent, cancelLeave } from '../services/api.js'

const styles = {
  layout:  { display: 'flex', minHeight: 'calc(100vh - 64px)' },
  main:    { flex: 1, padding: '36px 40px', overflowY: 'auto' },
  heading: { fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.8rem', marginBottom: '6px' },
  sub:     { color: 'var(--text2)', fontSize: '0.9rem', marginBottom: '32px' },
  stats:   { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '36px' },
  statCard: (color) => ({
    background: 'var(--surface)', border: `1px solid ${color}30`,
    borderRadius: 'var(--radius)', padding: '24px',
    boxShadow: `0 0 24px ${color}10`,
    animation: 'fadeIn 0.4s ease both',
  }),
  statNum:   { fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2.2rem', lineHeight: 1 },
  statLabel: { color: 'var(--text2)', fontSize: '0.82rem', marginTop: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' },
  applyBtn: {
    display: 'inline-flex', alignItems: 'center', gap: '8px',
    background: 'linear-gradient(135deg, var(--accent), #8b5cf6)',
    color: '#fff', border: 'none', borderRadius: 'var(--radius)',
    padding: '11px 24px', fontSize: '0.92rem', fontWeight: 600,
    cursor: 'pointer', marginBottom: '24px',
  },
  sectionTitle: { fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.1rem', marginBottom: '16px' },
}

export default function StudentDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [leaves, setLeaves]   = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getStudents()
        const found = res.data.find(s => s.email === user?.email)
        if (found) {
          setStudent(found)
          const lr = await getLeavesByStudent(found.id)
          setLeaves(lr.data)
        }
      } catch(e) { console.error(e) }
      finally { setLoading(false) }
    }
    load()
  }, [user])

  const handleCancel = async (leave) => {
    if (!window.confirm('Cancel this leave application?')) return
    try {
      await cancelLeave(leave.id, student.id)
      setLeaves(prev => prev.map(l => l.id === leave.id ? { ...l, status: 'CANCELLED' } : l))
    } catch(e) { alert(e.response?.data?.message || 'Failed to cancel.') }
  }

  const total    = student?.totalLeaves    || 0
  const pending  = student?.pendingLeaves  || 0
  const approved = student?.approvedLeaves || 0

  return (
    <>
      <Navbar />
      <div style={styles.layout}>
        <Sidebar />
        <main style={styles.main}>
          <div style={styles.heading}>Welcome back, {user?.username} 👋</div>
          <div style={styles.sub}>Here's your leave overview</div>

          <div style={styles.stats}>
            <div style={styles.statCard('var(--accent)')}>
              <div style={{...styles.statNum, color:'var(--accent)'}}>{total}</div>
              <div style={styles.statLabel}>Total Applied</div>
            </div>
            <div style={styles.statCard('var(--warning)')}>
              <div style={{...styles.statNum, color:'var(--warning)'}}>{pending}</div>
              <div style={styles.statLabel}>Pending</div>
            </div>
            <div style={styles.statCard('var(--success)')}>
              <div style={{...styles.statNum, color:'var(--success)'}}>{approved}</div>
              <div style={styles.statLabel}>Approved</div>
            </div>
          </div>

          <button style={styles.applyBtn} onClick={() => navigate('/apply')}>
            ✦ Apply New Leave
          </button>

          <div style={styles.sectionTitle}>My Leave Applications</div>
          {loading
            ? <div style={{color:'var(--text2)'}}>Loading...</div>
            : <LeaveTable
                leaves={leaves}
                onAction={l => l.status === 'PENDING' ? handleCancel(l) : null}
                actionLabel="Cancel"
                actionColor="var(--danger)"
              />
          }
        </main>
      </div>
    </>
  )
}
