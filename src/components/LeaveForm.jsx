import React, { useState } from 'react'

const leaveTypes = ['MEDICAL', 'PERSONAL', 'ACADEMIC', 'EMERGENCY', 'OTHER']

const styles = {
  form: { display: 'flex', flexDirection: 'column', gap: '18px' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
  label: { display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text2)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' },
  submitBtn: {
    background: 'linear-gradient(135deg, var(--accent), #8b5cf6)',
    color: '#fff', border: 'none', borderRadius: 'var(--radius)',
    padding: '12px 28px', fontSize: '0.95rem', fontWeight: 600,
    cursor: 'pointer', transition: 'opacity 0.2s', alignSelf: 'flex-start',
  },
  error: { color: 'var(--danger)', fontSize: '0.85rem', padding: '10px 14px', background: 'rgba(255,71,87,0.08)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255,71,87,0.2)' },
  success: { color: 'var(--success)', fontSize: '0.85rem', padding: '10px 14px', background: 'rgba(46,213,115,0.08)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(46,213,115,0.2)' },
}

export default function LeaveForm({ onSubmit, loading }) {
  const [form, setForm] = useState({ leaveType: '', startDate: '', endDate: '', reason: '' })
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setSuccess('')
    if (!form.leaveType || !form.startDate || !form.endDate || !form.reason) {
      setError('All fields are required.'); return
    }
    if (form.endDate < form.startDate) {
      setError('End date cannot be before start date.'); return
    }
    try {
      await onSubmit(form)
      setSuccess('Leave application submitted successfully!')
      setForm({ leaveType: '', startDate: '', endDate: '', reason: '' })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit leave.')
    }
  }

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      {error   && <div style={styles.error}>{error}</div>}
      {success && <div style={styles.success}>{success}</div>}

      <div>
        <label style={styles.label}>Leave Type</label>
        <select value={form.leaveType} onChange={e => set('leaveType', e.target.value)}>
          <option value="">Select type</option>
          {leaveTypes.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div style={styles.row}>
        <div>
          <label style={styles.label}>Start Date</label>
          <input type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} />
        </div>
        <div>
          <label style={styles.label}>End Date</label>
          <input type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)} />
        </div>
      </div>

      <div>
        <label style={styles.label}>Reason</label>
        <textarea rows={4} value={form.reason} onChange={e => set('reason', e.target.value)} placeholder="Describe the reason for your leave..." style={{resize:'vertical'}} />
      </div>

      <button type="submit" style={styles.submitBtn} disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Application'}
      </button>
    </form>
  )
}
