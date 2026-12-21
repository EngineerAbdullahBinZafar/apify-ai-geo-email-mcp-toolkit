package main

import (
	"bytes"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	token := os.Getenv("APIFY_TOKEN")
	body := []byte(`{"domains":["apify.com"],"generateFixRecords":true,"compactMode":true}`)
	req, _ := http.NewRequest("POST", "https://api.apify.com/v2/acts/engineer_abz~email-deliverability-dns-auditor/run-sync-get-dataset-items", bytes.NewReader(body))
	req.Header.Set("Authorization", "Bearer "+token)
	req.Header.Set("Content-Type", "application/json")
	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()
	data, _ := io.ReadAll(resp.Body)
	fmt.Println(string(data))
}
