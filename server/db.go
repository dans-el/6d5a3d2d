package main

import (
	"database/sql"
	"log"

	_ "modernc.org/sqlite"
)

func OpenDB(path string) *sql.DB {
	db, err := sql.Open("sqlite", path)
	if err != nil {
		log.Fatal(err)
	}

	_, err = db.Exec(`
		CREATE TABLE IF NOT EXISTS referrals (
			id          TEXT PRIMARY KEY,
			access_code TEXT UNIQUE NOT NULL,
			patient_name TEXT NOT NULL,
			notes       TEXT,
			status      TEXT NOT NULL DEFAULT 'pending',
			created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
			redeemed_at DATETIME
		)
	`)
	if err != nil {
		log.Fatal("migrate:", err)
	}

	return db
}
