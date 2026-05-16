package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"time"
)

const PORT = 8080

type APIResponse struct {
	Message   string `json:"message"`
	Timestamp string `json:"timestamp"`
	Server    string `json:"server"`
	Hostname  string `json:"hostname"`
}

func apiTestHandler(w http.ResponseWriter, r *http.Request) {
	response := APIResponse{
		Message:   "Hey Papi",
		Timestamp: time.Now().Format(time.RFC3339),
		Server:    "Go/Cloudflare",
		Hostname:  r.Host,
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(response)
}

func loggingMiddleware(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		start := time.Now()
		next(w, r)
		log.Printf("%s %s %s %v", r.Method, r.URL.Path, r.RemoteAddr, time.Since(start))
	}
}

func main() {
	mux := http.NewServeMux()

	// Routes
	mux.HandleFunc("/api/test", loggingMiddleware(apiTestHandler))

	addr := fmt.Sprintf(":%d", PORT)

	log.Printf("✓ Go server starting on http://localhost%s", addr)
	log.Printf("✓ Ready for Cloudflare Tunnel connection")
	log.Println()
	log.Println("Available endpoints:")
	log.Println("  GET  /           - Homepage")
	log.Println("  GET  /api/test   - Test API endpoint")
	log.Println("  GET  /api/health - Health check")
	log.Println()
	log.Println("To use with Cloudflare Tunnel:")
	log.Println("  Update ~/.cloudflared/config.yml to use port 8080")
	log.Println("  Then run: cloudflared tunnel run jasongill-tunnel")
	log.Println()

	if err := http.ListenAndServe(addr, mux); err != nil {
		log.Fatalf("Server failed to start: %v", err)
	}
}
