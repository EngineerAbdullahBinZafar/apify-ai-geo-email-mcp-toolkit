#!/usr/bin/env bash
set -euo pipefail
# Quick cURL test across all 3 Actors (requires APIFY_TOKEN env var)
curl -sS -X POST "https://api.apify.com/v2/acts/engineer_abz~ai-readiness-geo-auditor/run-sync-get-dataset-items" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{"urls":["https://apify.com"],"generateFixArtifacts":true,"compactMode":true}' | head -c 1000
echo ""
