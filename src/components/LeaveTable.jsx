import React from 'react'

const styles = {
  wrap: { overflowX: 'auto', borderRadius: 'var(--radius)', border: '1px solid var(--border)' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' },
  th: {
    padding: '12px 16px', background: 'var(--surface2)',
    color: 'var(--text2)', fontWeight: 600, textAlign: 'left',
    fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em',
    borderBottom: '1px solid var(--border)',
  },
  td: {
    padding: '13px 16px', borderBottom: '1px solid var(--border)',
    color: 'var(--text)', verticalAlign: 'middle',
  },
  trHover: { background: 'rgba(108,99,255,0.04)' },
  empty: {
    padding: '48px', textAlign: 'center',
    color: 'var(--text3)', fontSize: '0.9rem',
  },
  actionBtn: (color) => ({
    background: 'transparent', border: `1px solid ${color}`,
    color: color, borderRadius: 'var(--radius-sm)',
    padding: '4px 12px', fontSize: '0.78rem', fontWeight: 600,
    cursor: 'pointer', transition: 'all 0.15s', marginRight: '6px',
  }),
}

function Badge({ status }) {
  const cls = `badge badge-${status?.toLowerCase()}`
  return <span className={cls}>{status}</span>
}

export default function LeaveTable({ leaves = [], onAction, actionLabel, actionColor, showStudent }) {
  if (!leaves.length) return <div style={styles.empty}>No leave records found.</div>

  return (
    <div style={styles.wrap}>
      <table style={styles.table}>
        <thead>
          <tr>
            {showStudent && <th style={styles.th}>Student</th>}
            <th style={styles.th}>Type</th>
            <th style={styles.th}>From</th>
            <th style={styles.th}>To</th>
            <th style={styles.th}>Days</th>
            <th style={styles.th}>Reason</th>
            <th style={styles.th}>Status</th>
            {onAction && <th style={styles.th}>Action</th>}
          </tr>
        </thead>
        <tbody>
          {leaves.map(leave => (
            <tr key={leave.id}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(108,99,255,0.04)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {showStudent && <td style={styles.td}><strong>{leave.studentName}</strong><div style={{fontSize:'0.78rem',color:'var(--text2)'}}>{leave.rollNumber}</div></td>}
              <td style={styles.td}>{leave.leaveType}</td>
              <td style={styles.td}>{leave.startDate}</td>
              <td style={styles.td}>{leave.endDate}</td>
              <td style={styles.td}>{leave.durationDays}</td>
              <td style={{...styles.td, maxWidth:'200px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{leave.reason}</td>
              <td style={styles.td}><Badge status={leave.status} /></td>
              {onAction && (
                <td style={styles.td}>
                  <button
                    style={styles.actionBtn(actionColor || 'var(--accent)')}
                    onClick={() => onAction(leave)}
                  >{actionLabel || 'Action'}</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
