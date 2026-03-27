import { useState } from 'react'

const styles = {
  app: { maxWidth: 760, margin: '40px auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif' },
  h1: { marginBottom: 8 },
  tabs: { display: 'flex', gap: 8, marginBottom: 28 },
  tab: (active) => ({
    padding: '8px 20px',
    border: '1px solid #ccc',
    borderRadius: 6,
    background: active ? '#0f172a' : '#fff',
    color: active ? '#fff' : '#333',
    cursor: 'pointer',
    fontWeight: active ? 600 : 400,
  }),
  placeholder: { color: '#999', fontStyle: 'italic' },
}

function DoctorView() {
  return (
    <div>
      {/* TODO: form to create a referral (patientName, notes) */}
      {/* TODO: table listing all referrals (accessCode, patientName, status, createdAt) */}
      <p style={styles.placeholder}>Doctor view — not implemented yet</p>
    </div>
  )
}

function PatientView() {
  return (
    <div>
      {/* TODO: input for access code + submit button */}
      {/* TODO: show referral details on success, error message on failure */}
      <p style={styles.placeholder}>Patient view — not implemented yet</p>
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState('doctor')

  return (
    <div style={styles.app}>
      <h1 style={styles.h1}>Referral System</h1>

      <div style={styles.tabs}>
        <button style={styles.tab(tab === 'doctor')} onClick={() => setTab('doctor')}>Doctor</button>
        <button style={styles.tab(tab === 'patient')} onClick={() => setTab('patient')}>Patient</button>
      </div>

      {tab === 'doctor' && <DoctorView />}
      {tab === 'patient' && <PatientView />}
    </div>
  )
}
