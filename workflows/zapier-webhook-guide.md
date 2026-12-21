# Zapier Webhook Integration Guide (Zero-Code Automation)

Connect all 3 `@engineer_abz` Apify Actors to **Zapier** in 2 minutes using **Webhooks by Zapier (POST)** — no custom server required:

1. **Trigger:** Choose `Schedule by Zapier` (Every Day) or `Google Sheets — New Spreadsheet Row`.
2. **Action:** `Webhooks by Zapier` → `Custom Request` (`POST`):
   - **URL (GEO Auditor):** `https://api.apify.com/v2/acts/engineer_abz~ai-readiness-geo-auditor/run-sync-get-dataset-items`
   - **URL (Email Deliverability):** `https://api.apify.com/v2/acts/engineer_abz~email-deliverability-dns-auditor/run-sync-get-dataset-items`
   - **URL (MCP Security):** `https://api.apify.com/v2/acts/engineer_abz~mcp-agent-endpoint-auditor/run-sync-get-dataset-items`
   - **Headers:** `Authorization: Bearer YOUR_APIFY_TOKEN`, `Content-Type: application/json`
   - **Body (Email example):**
     ```json
     {"domains": ["{{domain}}"], "generateFixRecords": true, "detectChangesSinceLastRun": true}
     ```
3. **Alert Action:** Pass `changeDetection.slackPayload` or `changeDetection.discordPayload` directly to a Slack/Discord Incoming Webhook when `changeDetection.hasChanged` is `true`!
