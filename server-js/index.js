const express = require('express')
const Database = require('better-sqlite3')
const { randomUUID } = require('crypto')
const cors = require('cors')

const app = express()
app.use(express.json())
app.use(cors({ origin: 'http://localhost:5173' }))

const db = new Database('referrals.db')
db.exec(`
  CREATE TABLE IF NOT EXISTS referrals (
    id           TEXT PRIMARY KEY,
    access_code  TEXT UNIQUE NOT NULL,
    patient_name TEXT NOT NULL,
    notes        TEXT,
    status       TEXT NOT NULL DEFAULT 'pending',
    created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
    redeemed_at  DATETIME
  )
`)

// Register your routes here.
// Example:
//   app.post('/referrals', (req, res) => {
//     const { patientName, notes } = req.body
//     ...
//     res.status(201).json({ id, accessCode })
//   })

app.listen(3001, () => console.log('Server running on :3001'))
