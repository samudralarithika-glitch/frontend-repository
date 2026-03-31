import React, { useState } from 'react'
import Navbar    from '../components/Navbar.jsx'
import Sidebar   from '../components/Sidebar.jsx'
import LeaveForm from '../components/LeaveForm.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { applyLeave, getStudents } from '../services/api.js'

const styles = {
  layout: { display: 'flex', minHeight: 'calc(100vh - 64px)' },
  main:   { flex: 1, padding: '36px 40px', overflowY: 'auto' },
  heading: { fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.8rem', marginBottom: '6px' },
  sub:     { color: 'var(--text2)', fontSize: '0.9rem', marginBottom: '32px' },
  card: {
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '32px', maxWidth: '640px',
    animation: 'fadeIn 0.4s ease both',
  },
}

export default function ApplyLeave() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (form) => {
    setLoading(true)
    try {
      // Get student record by user - try to find studentId from students list
      const res = await getStudents()
      const students = res.data
      const student = students.find(s => s.email === user.email)
      if (!student) throw new Error('Student profile not found. Please contact admin.')
      await applyLeave(student.id, form)
    } finally { setLoading(false) }
  }

  return (
    <>
      <Navbar />
      <div style={styles.layout}>
        <Sidebar />
        <main style={styles.main}>
          <div style={styles.heading}>Apply for Leave</div>
          <div style={styles.sub}>Submit a new leave application</div>
          <div style={styles.card}>
            <LeaveForm onSubmit={handleSubmit} loading={loading} />
          </div>
        </main>
      </div>
    </>
  )
}
