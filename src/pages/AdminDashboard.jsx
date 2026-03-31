import React, { useEffect, useState } from 'react'
import Navbar     from '../components/Navbar.jsx'
import Sidebar    from '../components/Sidebar.jsx'
import LeaveTable from '../components/LeaveTable.jsx'
import { getStudents, getAllLeaves, deleteLeave, updateLeaveStatus } from '../services/api.js'

const styles = {
  layout:  { display: 'flex', minHeight: 'calc(100vh - 64px)' },
  main:    { flex: 1, padding: '36px 40px', overflowY: 'auto' },
  heading: { fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.8rem', marginBottom: '6px' },
  sub:     { color: 'var(--text2)', fontSize: '0.9rem', marginBottom: '32px' },
  stats:   { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '36px' },
  statCard: (c) => ({ background:'var(--surface)', border:`1px solid ${c}30`, borderRadius:'var(--radius)', padding:'20px', animation:'fadeIn 0.4s ease both' }),
  statNum:   { fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', lineHeight: 1 },
  statLabel: { color: 'var(--text2)', fontSize: '0.78rem', marginTop: '5px', textTransform: 'uppercase', letterSpacing: '0.06em' },
  tabs:  { display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' },
  tab: (active) => ({
    padding: '7px 18px', borderRadius: 'var(--radius-sm)', fontWeight: 600,
    border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
    background: active ? 'rgba(108,99,255,0.12)' : 'transparent',
    color: active ? 'var(--accent)' : 'var(--text2)', cursor: 'pointer', fontSize: '0.85rem',
  }),
  section: { fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.1rem', margin: '32px 0 16px' },
  stTable: { width:'100%', borderCollapse:'collapse', fontSize:'0.88rem', border:'1px solid var(--border)', borderRadius:'var(--radius)', overflow:'hidden' },
  sth: { padding:'12px 16px', background:'var(--surface2)', color:'var(--text2)', fontWeight:600, fontSize:'0.75rem', textTransform:'uppercase', letterSpacing:'0.05em', borderBottom:'1px solid var(--border)', textAlign:'left' },
  std: { padding:'12px 16px', borderBottom:'1px solid var(--border)', color:'var(--text)' },
}

export default function AdminDashboard() {
  const [students, setStudents] = useState([])
  const [leaves,   setLeaves]   = useState([])
  const [loading,  setLoading]  = useState(true)
  const [filter,   setFilter]   = useState('ALL')
  const [tab,      setTab]      = useState('leaves')

  useEffect(() => {
    const load = async () => {
      try {
        const [sr, lr] = await Promise.all([getStudents(), getAllLeaves()])
        setStudents(sr.data)
        setLeaves(lr.data)
      } catch(e) { console.error(e) }
      finally { setLoading(false) }
    }
    load()
  }, [])

  const handleDelete = async (leave) => {
    if (!window.confirm('Delete this leave record permanently?')) return
    try {
      await deleteLeave(leave.id)
      setLeaves(prev => prev.filter(l => l.id !== leave.id))
    } catch(e) { alert('Failed to delete.') }
  }

  const filtered = leaves.filter(l => filter === 'ALL' || l.status === filter)
  const total    = leaves.length
  const pending  = leaves.filter(l => l.status === 'PENDING').length
  const approved = leaves.filter(l => l.status === 'APPROVED').length
  const rejected = leaves.filter(l => l.status === 'REJECTED').length

  return (
    <>
      <Navbar />
      <div style={styles.layout}>
        <Sidebar />
        <main style={styles.main}>
          <div style={styles.heading}>Admin Dashboard</div>
          <div style={styles.sub}>Full system overview and management</div>

          <div style={styles.stats}>
            <div style={styles.statCard('var(--accent)')}>
              <div style={{...styles.statNum, color:'var(--accent)'}}>{students.length}</div>
              <div style={styles.statLabel}>Students</div>
            </div>
            <div style={styles.statCard('var(--text2)')}>
              <div style={{...styles.statNum, color:'var(--text)'}}>{total}</div>
              <div style={styles.statLabel}>Total Leaves</div>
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

          <div style={styles.tabs}>
            <button style={styles.tab(tab==='leaves')}   onClick={() => setTab('leaves')}>Leave Records</button>
            <button style={styles.tab(tab==='students')} onClick={() => setTab('students')}>Students</button>
          </div>

          {tab === 'leaves' && (
            <>
              <div style={{ display:'flex', gap:'8px', marginBottom:'16px', flexWrap:'wrap' }}>
                {['ALL','PENDING','APPROVED','REJECTED','CANCELLED'].map(f => (
                  <button key={f} style={styles.tab(filter===f)} onClick={() => setFilter(f)}>{f}</button>
                ))}
              </div>
              {loading
                ? <div style={{color:'var(--text2)'}}>Loading...</div>
                : <LeaveTable leaves={filtered} showStudent onAction={handleDelete} actionLabel="Delete" actionColor="var(--danger)" />
              }
            </>
          )}

          {tab === 'students' && (
            <>
              <table style={styles.stTable}>
                <thead>
                  <tr>
                    <th style={styles.sth}>Name</th>
                    <th style={styles.sth}>Roll No</th>
                    <th style={styles.sth}>Department</th>
                    <th style={styles.sth}>Email</th>
                    <th style={styles.sth}>Leaves</th>
                    <th style={styles.sth}>Pending</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(s => (
                    <tr key={s.id}
                      onMouseEnter={e=>e.currentTarget.style.background='rgba(108,99,255,0.04)'}
                      onMouseLeave={e=>e.currentTarget.style.background='transparent'}
                    >
                      <td style={styles.std}><strong>{s.fullName}</strong></td>
                      <td style={styles.std}>{s.rollNumber}</td>
                      <td style={styles.std}>{s.department}</td>
                      <td style={styles.std}>{s.email}</td>
                      <td style={styles.std}>{s.totalLeaves}</td>
                      <td style={styles.std}><span className="badge badge-pending">{s.pendingLeaves}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </main>
      </div>
    </>
  )
}
