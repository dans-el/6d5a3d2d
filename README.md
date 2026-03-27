# Referral System — Coding Assignment (Angular)

Build a referral system used in a healthcare platform. Doctors create patient referrals and receive a short access code. Patients enter that code to view their referral.

You have **1 hour 20 minutes**. AI assistance is allowed and encouraged — focus on making things work and making good decisions. Don't worry about styling — working functionality matters more than polish.

---

## Setup

**Prerequisites:** Go 1.21+ (install at go.dev/dl), Node 18+, Angular CLI (`npm install -g @angular/cli`)

```bash
# Terminal 1 — backend
cd server
go run .          # starts on :3001, creates referrals.db automatically

# Terminal 2 — frontend
cd client
npm install
npm run dev       # starts on :5173
```

Open http://localhost:5173

---

## What to Build

### Doctor view
- A form to create a referral: **patient name** (required) + **notes** (optional)
- After submitting, show the generated **access code** prominently
- A table listing all past referrals with: patient name, access code, status, date created

### Patient view
- An input for an **access code** + a submit button
- On success: show the referral details (patient name, notes, date)
- On failure: show a clear error message

---

## API

Design the API yourself — the structure in `server/main.go` is a starting point. The Angular dev server proxies requests starting with `/referrals` to `http://localhost:3001`, so you can call those endpoints directly from the frontend. If you choose different route paths, update `client/src/proxy.conf.json` to match.

---

## Stretch Goals

Only attempt these once the core flow is working end-to-end:

- Prevent double-redemption: a redeemed code should return a conflict error
- Access code expiry: referrals expire after 7 days with an appropriate error response
- Simple validation: reject missing or empty `patientName`
- Search or filter the referral list by status or patient name
