import React, { useEffect, useState } from 'react'
import Navbar     from '../components/Navbar.jsx'
import Sidebar    from '../components/Sidebar.jsx'
import LeaveTable from '../components/LeaveTable.jsx'
import { getPendingLeaves, updateLeaveStatus } from '../services/api.js'

const styles = {
  layout:  { display: 'flex', minHeight: 'calc(100vh - 64px)' },
  main:    { flex: 1, padding: '36px 40px', overflowY: 'auto' },
  heading: { fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.8rem', marginBottom: '6px' },
  sub:     { color: 'var(--text2)', fontSize: '0.9rem', marginBottom: '32px' },
  tabs:    { display: 'flex', gap: '8px', marginBottom: '24px' },
  tab: (active) => ({
    padding: '8px 20px', borderRadius: 'var(--radius-sm)', fontWeight: 600,
    border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
    background: active ? 'rgba(108,99,255,0.12)' : 'transparent',
    color: active ? 'var(--accent)' : 'var(--text2)', cursor: 'pointer', fontSize: '0.88rem',
  }),
  modal: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200,
  },
  modalCard: {
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: '16px', padding: '32px', minWidth: '380px',
    boxShadow: 'var(--shadow)',
  },
  modalTitle: { fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.2rem', marginBottom: '20px' },
  btnRow: { display: 'flex', gap: '10px', marginTop: '20px' },
  approveBtn: { flex:1, padding:'11px', background:'linear-gradient(135deg,var(--success),#00b09b)', color:'#fff', border:'none', borderRadius:'var(--radius)', fontWeight:700, cursor:'pointer' },
  rejectBtn:  { flex:1, padding:'11px', background:'linear-gradient(135deg,var(--danger),#c0392b)',  color:'#fff', border:'none', borderRadius:'var(--radius)', fontWeight:700, cursor:'pointer' },
  cancelBtn:  { padding:'11px 20px', background:'transparent', border:'1px solid var(--border)', color:'var(--text2)', borderRadius:'var(--radius)', cursor:'pointer' },
}

export default function FacultyDashboard() {
  const [leaves, setLeaves]   = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [remarks, setRemarks]   = useState('')
  const [filter, setFilter]     = useState('PENDING')

  const load = async () => {
    setLoading(true)
    try {
      const res = await getPendingLeaves()
      setLeaves(res.data)
    } catch(e) { console.error(e) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const handleAction = async (status) => {
    try {
      await updateLeaveStatus(selected.id, { status, adminRemarks: remarks })
      setLeaves(prev => prev.filter(l => l.id !== selected.id))
      setSelected(null); setRemarks('')
    } catch(e) { alert(e.response?.data?.message || 'Action failed.') }
  }

  const filtered = leaves.filter(l => filter === 'ALL' || l.status === filter)

  return (
    <>
      <Navbar />
      <div style={styles.layout}>
        <Sidebar />
        <main style={styles.main}>
          <div style={styles.heading}>Faculty Dashboard</div>
          <div style={styles.sub}>Review and manage student leave requests</div>

          <div style={styles.tabs}>
            {['PENDING','ALL'].map(f => (
              <button key={f} style={styles.tab(filter===f)} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>

          {loading
            ? <div style={{color:'var(--text2)'}}>Loading...</div>
            : <LeaveTable
                leaves={filtered}
                showStudent
                onAction={setSelected}
                actionLabel="Review"
                actionColor="var(--accent)"
              />
          }
        </main>
      </div>

      {selected && (
        <div style={styles.modal} onClick={e => { if(e.target===e.currentTarget) setSelected(null) }}>
          <div style={styles.modalCard}>
            <div style={styles.modalTitle}>Review Leave — {selected.studentName}</div>
            <div style={{fontSize:'0.88rem',color:'var(--text2)',marginBottom:'8px'}}>
              {selected.leaveType} · {selected.startDate} → {selected.endDate} ({selected.durationDays}d)
            </div>
            <div style={{fontSize:'0.9rem',marginBottom:'16px'}}>{selected.reason}</div>
            <label style={{fontSize:'0.78rem',fontWeight:600,color:'var(--text2)',textTransform:'uppercase',letterSpacing:'0.05em'}}>Remarks (optional)</label>
            <textarea rows={3} value={remarks} onChange={e=>setRemarks(e.target.value)} placeholder="Add remarks..." style={{marginTop:'8px',resize:'vertical'}} />
            <div style={styles.btnRow}>
              <button style={styles.approveBtn} onClick={() => handleAction('APPROVED')}>✓ Approve</button>
              <button style={styles.rejectBtn}  onClick={() => handleAction('REJECTED')}>✕ Reject</button>
              <button style={styles.cancelBtn}  onClick={() => setSelected(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
