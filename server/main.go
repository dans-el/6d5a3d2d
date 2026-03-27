package main

import (
	"encoding/json"
	"log"
	"net/http"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
)

func main() {
	db := OpenDB("referrals.db")
	defer db.Close()

	r := chi.NewRouter()
	r.Use(middleware.Logger)
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins: []string{"http://localhost:5173"},
		AllowedMethods: []string{"GET", "POST", "OPTIONS"},
		AllowedHeaders: []string{"Content-Type"},
	}))

	// Register your routes here.
	// Example:
	//   r.Post("/referrals", func(w http.ResponseWriter, r *http.Request) { ... })
	//
	// To read a JSON request body in Go, define a struct and decode into it:
	//   var req struct {
	//       PatientName string `json:"patientName"`
	//       Notes       string `json:"notes"`
	//   }
	//   json.NewDecoder(r.Body).Decode(&req)
	//
	// Then respond with writeJSON (helper below):
	//   writeJSON(w, http.StatusCreated, map[string]any{"id": id, "accessCode": code})

	log.Println("Server running on :3001")
	log.Fatal(http.ListenAndServe(":3001", r))
}

// writeJSON writes a JSON response with the given status code.
// Usage: writeJSON(w, http.StatusOK, yourDataHere)
func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(v)
}
